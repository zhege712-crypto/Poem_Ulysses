// Offline-only checks of private D1 exports. Never connects to a live database.
// Node 24+: node submissions/identity-migrate.mjs check <before.sql>
//          node submissions/identity-migrate.mjs verify <before.sql> <after.sql>
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

const quote=name=>'"'+name.replaceAll('"','""')+'"';
export function openExport(path) {
  const db=new DatabaseSync(':memory:');
  // Rebuilt parents may appear after children in a D1 export. Disable FK
  // enforcement only for this isolated import, then audit it in preflight.
  try {db.exec('PRAGMA foreign_keys=OFF');db.exec(readFileSync(path,'utf8'));db.exec('PRAGMA foreign_keys=ON');return db;}catch{db.close();throw new Error('无法在隔离数据库载入导出文件；请检查完整性。');}
}
export function snapshot(db) {
  const result={};
  for(const {name} of db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT GLOB 'sqlite_*' AND name NOT GLOB '_cf_*' ORDER BY name").all()) {
    const columns=db.prepare('PRAGMA table_info('+quote(name)+')').all().map(c=>c.name).filter(c=>name!=='partner_sessions'||c!=='identity_id');
    const rows=db.prepare('SELECT '+columns.map(quote).join(',')+' FROM '+quote(name)).all().map(row=>JSON.stringify(columns.map(c=>row[c]),(_,v)=>typeof v==='bigint'?v.toString():v)).sort();
    result[name]={columns,count:rows.length,hash:createHash('sha256').update(JSON.stringify(rows)).digest('hex')};
  }
  return result;
}
export function preflight(db) {
  const tables=snapshot(db);
  for(const table of ['partners','partner_sessions','partner_poems','partner_works','partner_revisions','security_audit','poem_writing']) {
    if(!tables[table])throw new Error('缺少已部署基础表：'+table+'。不要运行旧迁移补齐正式数据库。');
  }
  if(tables.partner_identity_migrations||tables.partner_identities)throw new Error('身份迁移已执行或有部分状态；禁止重复执行。');
  const google=db.prepare('PRAGMA table_info(partners)').all().find(c=>c.name==='google_sub');
  if(!google?.notnull)throw new Error('旧账号结构与预期不一致，请核对迁移历史。');
  const custom=db.prepare("SELECT name FROM sqlite_master WHERE tbl_name='partners' AND ((type='trigger') OR (type='index' AND sql IS NOT NULL AND name NOT IN ('partners_author','partners_status')))").all();
  if(custom.length)throw new Error('partners 存在未纳入迁移的索引或触发器，请先核对扩展结构。');
  for(const name of Object.keys(tables)) {
    if(db.prepare('PRAGMA foreign_key_list('+quote(name)+')').all().some(f=>f.table==='partners'&&!['NO ACTION','RESTRICT'].includes(f.on_delete)))throw new Error('存在可能删除或改写旧归属的外键动作，请停止迁移。');
  }
  if(db.prepare('PRAGMA foreign_key_check').all().length||db.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw new Error('数据库完整性或外键检查未通过。');
  if(db.prepare("SELECT count(*) AS n FROM partners WHERE google_sub IS NULL OR google_sub=''").get().n)throw new Error('旧 Google 身份数据不完整。');
  return tables;
}
export function verifyPreserved(before,db) {
  const after=snapshot(db);
  for(const [name,record] of Object.entries(before)) {
    if(JSON.stringify(record)!==JSON.stringify(after[name]))throw new Error('旧数据保留检查未通过：'+name+'。停止发布并保留备份。');
  }
  const people=db.prepare('SELECT count(*) AS n FROM partners').get().n;
  const identities=db.prepare("SELECT count(*) AS n FROM partner_identities i JOIN partners p ON p.id=i.partner_id WHERE i.provider='google' AND i.issuer='https://accounts.google.com' AND i.subject=p.google_sub AND i.email=p.email").get().n;
  if(people!==identities||db.prepare('PRAGMA foreign_key_check').all().length||db.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw new Error('身份回填、外键保留或完整性检查失败。');
  if(db.prepare('SELECT version FROM partner_identity_migrations').get()?.version!=='2026-10-identities')throw new Error('身份迁移标记无效。');
  if(db.prepare('PRAGMA table_info(partners)').all().find(c=>c.name==='google_sub').notnull)throw new Error('旧 Google 约束尚未放宽。');
  if(db.prepare('SELECT count(*) AS n FROM partner_sessions WHERE identity_id IS NULL OR identity_id!=\'legacy-google-\'||partner_id').get().n)throw new Error('旧会话身份关联未保留。');
  return {tables:Object.keys(before).length,partners:people,identities};
}
export function simulate(db) {
  const before=preflight(db);
  db.exec('BEGIN');
  try {db.exec(readFileSync(new URL('identity-schema.sql',import.meta.url),'utf8'));const result=verifyPreserved(before,db);db.exec('COMMIT');return result;}
  catch(error){db.exec('ROLLBACK');throw error;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
  let db,after;
  try {
    const [mode,input,output]=process.argv.slice(2);
    if(!['check','verify'].includes(mode)||!input||(mode==='verify'&&!output))throw new Error('用法：identity-migrate.mjs check <迁移前.sql> 或 verify <迁移前.sql> <迁移后.sql>');
    db=openExport(input);
    const result=mode==='check'?simulate(db):(after=openExport(output),verifyPreserved(preflight(db),after));
    console.log(JSON.stringify({ok:true,mode,...result,message:mode==='check'?'仅完成离线迁移演练，正式数据库未变更。':'旧表逐行摘要、Google 身份与会话关联检查通过。'}));
  } catch(error) {console.error(error.message);process.exitCode=1;}
  finally {after?.close();db?.close();}
}
