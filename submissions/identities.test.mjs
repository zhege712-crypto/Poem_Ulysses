import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,mkdtempSync,writeFileSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fixture,origin} from './partners-fixture.mjs';
import {digest} from './partner-auth.mjs';
import {PROVIDERS,verifyIdToken} from './partner-oidc.mjs';
import {signedToken} from './oidc-fixture.mjs';
import {simulate,snapshot,verifyPreserved,openExport} from './identity-migrate.mjs';

function microsoft(f){Object.assign(f.env,{MICROSOFT_CLIENT_ID:'local-microsoft-client',MICROSOFT_CLIENT_SECRET:'local-only-placeholder'});}
async function json(res,status=200){assert.equal(res.status,status,await res.clone().text());return res.json();}
async function start(f,provider='google') {
  const res=await f.call(provider==='google'?'/partner-auth/login':'/partner-auth/microsoft/login');assert.equal(res.status,303,await res.clone().text());return new URL(res.headers.get('location'));
}
async function callback(f,url,{token='a'.repeat(64),state=url.searchParams.get('state'),provider=url.hostname==='accounts.google.com'?'google':'microsoft',extra='',cookies=true}={}) {
  return f.call((provider==='google'?'/partner-auth/callback':'/partner-auth/microsoft/callback')+'?state='+state+'&code=test-code'+extra,'GET',undefined,{token,headers:{Cookie:cookies?'__Host-poem_partner='+token+'; __Host-poem_partner_state='+state:''}});
}
async function intent(f,data,options) {return new URL((await json(await f.call('/api/partners/security/identities/start','POST',data,options))).url);}
function addMicrosoft(f,owner='u1',id='identity-ms',subject='microsoft-person') {f.sql.prepare('INSERT INTO partner_identities VALUES (?,?,?,?,?,?,?)').run(id,owner,'microsoft',PROVIDERS.microsoft.issuer,subject,'same@example.com',new Date().toISOString());}
const original={sub:'sub-u1',email:'u1@example.com',email_verified:true};

test('offline D1 export loader handles child data emitted before a rebuilt parent and reenables FK checks',()=>{
  const dir=mkdtempSync(join(tmpdir(),'poem-identity-export-'));let db;
  try {const path=join(dir,'synthetic.sql');writeFileSync(path,"PRAGMA defer_foreign_keys=TRUE; CREATE TABLE child(partner_id TEXT REFERENCES partners(id)); INSERT INTO child VALUES ('synthetic'); CREATE TABLE partners(id TEXT PRIMARY KEY); INSERT INTO partners VALUES ('synthetic');");db=openExport(path);assert.equal(db.prepare('PRAGMA foreign_keys').get().foreign_keys,1);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);assert.equal(db.prepare('SELECT count(*) n FROM child').get().n,1);}finally{db?.close();rmSync(join(dir,'synthetic.sql'));rmdirSync(dir);}
});

test('migration preserves every legacy row, fixed IDs, foreign keys and sessions; repeat is rejected',()=>{
  const db=new DatabaseSync(':memory:');try {
    db.exec('PRAGMA foreign_keys=ON');for(const name of ['schema.sql','partners-schema.sql','security-schema.sql','writing-schema.sql'])db.exec(readFileSync(new URL(name,import.meta.url),'utf8'));
    const now=new Date().toISOString();
    db.prepare('INSERT INTO partners(id,google_sub,email,status,author_id,created_at,updated_at) VALUES (?,?,?,?,?,?,?)').run('old-id','old-sub','old@example.com','active','a',now,now);
    db.prepare('INSERT INTO partner_sessions VALUES (?,?,?,?)').run('hash','old-id',now,now);
    db.prepare('INSERT INTO partner_works(id,partner_id,title,content,created_at,updated_at) VALUES (?,?,?,?,?,?)').run('work','old-id','合成诗题','合成私密正文',now,now);
    db.prepare('INSERT INTO partner_work_history VALUES (?,?,?,?)').run('work',1,'合成历史',now);
    db.prepare('UPDATE partner_works SET writing=? WHERE id=?').run('{"place":"合成私密地点","public":false}','work');
    db.prepare('INSERT INTO poem_writing VALUES (?,?,?,?)').run('writing-revision','poem','{"start":"2025","place":"合成私密地点","public":false}',now);
    db.prepare('INSERT INTO partner_poems VALUES (?,?,?,?)').run('poem','old-id','a',now);
    db.prepare('INSERT INTO partner_revisions(id,partner_id,poem_id,data,base_data,base_hash,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)').run('revision','old-id','poem','合成修订','合成旧版','base',now,now);
    db.prepare('INSERT INTO partner_revision_history VALUES (?,?,?,?)').run('revision',1,'合成修订历史',now);
    db.prepare('INSERT INTO security_audit VALUES (?,?,?,?,?,?)').run('audit','partner:old-id','LOGIN','partner-session',201,now);
    const before=snapshot(db),result=simulate(db);assert.equal(result.partners,1);verifyPreserved(before,db);
    assert.equal(db.prepare('SELECT partner_id FROM partner_sessions').get().partner_id,'old-id');assert.equal(db.prepare('SELECT identity_id FROM partner_sessions').get().identity_id,'legacy-google-old-id');
    assert.throws(()=>simulate(db),/禁止重复执行/);
    db.exec('BEGIN');assert.throws(()=>db.exec(readFileSync(new URL('identity-schema.sql',import.meta.url),'utf8')),/already exists/);db.exec('ROLLBACK');verifyPreserved(before,db);
    db.exec('BEGIN');db.exec(readFileSync(new URL('identity-rollback.sql',import.meta.url),'utf8'));db.exec('COMMIT');assert.deepEqual(snapshot(db),before);assert.equal(db.prepare('PRAGMA table_info(partners)').all().find(c=>c.name==='google_sub').notnull,1);
    simulate(db);db.prepare('INSERT INTO partner_identities VALUES (?,?,?,?,?,?,?)').run('new-ms','old-id','microsoft',PROVIDERS.microsoft.issuer,'new-sub','',now);
    db.exec('BEGIN');assert.throws(()=>db.exec(readFileSync(new URL('identity-rollback.sql',import.meta.url),'utf8')),/CHECK constraint/);db.exec('ROLLBACK');assert.equal(db.prepare('SELECT count(*) n FROM partner_identities').get().n,2);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);
  } finally {db.close();}
});
test('migration assertion failure rolls back instead of accepting incompatible data',()=>{
  const db=new DatabaseSync(':memory:');try {for(const name of ['schema.sql','partners-schema.sql','security-schema.sql','writing-schema.sql'])db.exec(readFileSync(new URL(name,import.meta.url),'utf8'));db.prepare('INSERT INTO partners(id,google_sub,email,created_at,updated_at) VALUES (?,?,?,?,?)').run('bad','','x','x','x');assert.throws(()=>simulate(db),/不完整/);assert.equal(db.prepare('PRAGMA table_info(partners)').all().find(c=>c.name==='google_sub').notnull,1);}finally{db.close();}
});
test('migrated Google identity logs into the same approved account without changing ownership',async()=>{
  const f=fixture();try {await f.person();f.sql.prepare("UPDATE partner_sessions SET identity_id=NULL").run();f.sql.prepare("UPDATE partner_identities SET id='legacy-google-u1' WHERE id='identity-u1'").run();f.sql.prepare("UPDATE partner_sessions SET identity_id='legacy-google-u1'").run();f.google=original;
    const old=f.sql.prepare('SELECT * FROM partners').get();const res=await callback(f,await start(f));assert.equal(res.status,303);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,1);assert.deepEqual(f.sql.prepare('SELECT * FROM partners').get(),old);assert.equal(f.sql.prepare('SELECT partner_id FROM partner_sessions ORDER BY created_at DESC').get().partner_id,'u1');
  }finally{f.close();}
});
test('Microsoft creates a pending-capability account without email or a fake Google subject; personal authority and minimal scopes',async()=>{
  const f=fixture();try {microsoft(f);const url=await start(f,'microsoft');assert.match(url.href,/\/consumers\/oauth2\/v2.0\/authorize/);assert.equal(url.searchParams.get('scope'),'openid email');assert.equal(url.searchParams.get('code_challenge_method'),'S256');assert.ok(url.searchParams.get('nonce'));assert.equal(url.searchParams.get('redirect_uri'),origin+'/partner-auth/microsoft/callback');
    const flow=f.sql.prepare('SELECT * FROM partner_identity_oauth').get();assert.equal(url.searchParams.get('code_challenge'),Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(flow.verifier))).toString('base64url'));
    const res=await callback(f,url);assert.equal(res.status,303,await res.clone().text());const p=f.sql.prepare('SELECT * FROM partners').get();assert.equal(p.google_sub,null);assert.equal(p.email,'');assert.equal(p.status,'new');assert.equal(p.author_id,'');assert.equal(f.sql.prepare('SELECT provider FROM partner_identities').get().provider,'microsoft');assert.ok(!res.headers.get('set-cookie').includes('local-only-placeholder'));
  }finally{f.close();}
});
test('explicit two-stage binding preserves internal account and permission; both login methods work and all old sessions are revoked',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.google=original;const old=f.sql.prepare('SELECT * FROM partners').get();
    f.sql.prepare('INSERT INTO partner_sessions(session_hash,partner_id,expires_at,created_at,identity_id) VALUES (?,?,?,?,?)').run(await digest('c'.repeat(64)),'u1',new Date(Date.now()+3600000).toISOString(),new Date().toISOString(),'identity-u1');
    let url=await intent(f,{action:'bind',provider:'microsoft',sourceIdentity:'identity-u1'});assert.equal(url.hostname,'accounts.google.com');let res=await callback(f,url);assert.equal(res.status,303,await res.clone().text());url=new URL(res.headers.get('location'));assert.equal(url.searchParams.get('prompt'),'login');res=await callback(f,url);assert.equal(res.status,303,await res.clone().text());assert.equal(res.headers.get('location'),'/partners?identity=bound');
    assert.deepEqual(f.sql.prepare('SELECT * FROM partners').get(),old);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_identities').get().n,2);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_sessions').get().n,0);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_identity_oauth').get().n,0);
    for(const provider of ['google','microsoft']){res=await callback(f,await start(f,provider));assert.equal(res.status,303);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,1);assert.equal(f.sql.prepare('SELECT partner_id FROM partner_sessions ORDER BY created_at DESC').get().partner_id,'u1');}
  }finally{f.close();}
});
test('same email across identities never merges accounts or grants old author rights',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.microsoft={sub:'new-person',email:'u1@example.com'};assert.equal((await callback(f,await start(f,'microsoft'))).status,303);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,2);const newPerson=f.sql.prepare("SELECT * FROM partners WHERE id!='u1'").get();assert.equal(newPerson.status,'new');assert.equal(newPerson.author_id,'');assert.equal(f.sql.prepare("SELECT count(*) n FROM partner_poems WHERE partner_id=?").get(newPerson.id).n,0);}finally{f.close();}
});
test('wrong source identity, cross-account target and switched or revoked browser session are rejected',async()=>{
  for(const scenario of ['wrong-source','other-target','switched-session','revoked-session']) {
    const f=fixture();try {microsoft(f);await f.person();await f.person('u2','active','b');f.google=original;
      let url=await intent(f,{action:'bind',provider:'microsoft',sourceIdentity:'identity-u1'});
      if(scenario==='wrong-source')f.google={sub:'sub-u2',email:'u2@example.com',email_verified:true};
      let res=await callback(f,url);if(scenario==='wrong-source'){assert.equal(res.status,403);continue;}
      url=new URL(res.headers.get('location'));
      if(scenario==='other-target')addMicrosoft(f,'u2');
      if(scenario==='revoked-session')f.sql.prepare('DELETE FROM partner_sessions WHERE partner_id=?').run('u1');
      res=await callback(f,url,{token:scenario==='switched-session'?'b'.repeat(64):'a'.repeat(64)});assert.equal(res.status,scenario==='other-target'?409:403,scenario);assert.equal(f.sql.prepare("SELECT count(*) n FROM partner_identities WHERE partner_id='u1'").get().n,1);
    }finally{f.close();}
  }
});
test('Origin checks, ownership and available last-login checks block unauthorized identity changes',async()=>{
  const f=fixture();try {microsoft(f);await f.person();await f.person('u2','active','b');const data={action:'bind',provider:'microsoft',sourceIdentity:'identity-u1'};
    await json(await f.call('/api/partners/security/identities/start','POST',data,{headers:{Origin:'https://evil.example'}}),403);
    await json(await f.call('/api/partners/security/identities/start','POST',data,{headers:{'X-Requested-With':''}}),403);
    await json(await f.call('/api/partners/security/identities/start','POST',{...data,sourceIdentity:'identity-u2'}),409);
    await json(await f.call('/api/partners/security/identities/start','POST',{action:'unlink',identityId:'identity-u1',sourceIdentity:'identity-u1'}),409);
    addMicrosoft(f);delete f.env.MICROSOFT_CLIENT_SECRET;
    await json(await f.call('/api/partners/security/identities/start','POST',{action:'unlink',identityId:'identity-u1',sourceIdentity:'identity-u1'}),409);
    await json(await f.call('/api/partners/security/identities/start','POST',{action:'unlink',identityId:'identity-u2',sourceIdentity:'identity-u1'}),404);
  }finally{f.close();}
});
test('unlink reauth revokes all sessions, removes only the chosen identity and prevents legacy-sub fallback',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.google=original;addMicrosoft(f);const url=await intent(f,{action:'unlink',identityId:'identity-u1',sourceIdentity:'identity-u1'});const res=await callback(f,url);assert.equal(res.status,303,await res.clone().text());assert.equal(res.headers.get('location'),'/partners?identity=unlinked');assert.equal(f.sql.prepare('SELECT provider FROM partner_identities').get().provider,'microsoft');assert.equal(f.sql.prepare('SELECT google_sub FROM partners').get().google_sub,null);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_sessions').get().n,0);
    assert.equal((await callback(f,await start(f,'microsoft'))).status,303);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,1);
    assert.equal((await callback(f,await start(f,'google'))).status,303);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,2);assert.equal(f.sql.prepare("SELECT count(*) n FROM partners WHERE status='active'").get().n,1);
  }finally{f.close();}
});
test('concurrent unlink intent cannot remove the last available method',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.google=original;addMicrosoft(f);let url=await intent(f,{action:'unlink',identityId:'identity-u1',sourceIdentity:'identity-u1'});f.sql.prepare('DELETE FROM partner_identities WHERE id=?').run('identity-ms');const res=await callback(f,url);assert.equal(res.status,409);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_identities').get().n,1);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_sessions').get().n,1);}finally{f.close();}
});
test('callback state, provider, expiry, cancellation and replay fail closed without creating accounts',async()=>{
  for(const scenario of ['cookie','state','provider','expiry','cancel','duplicate']) {
    const f=fixture();try {microsoft(f);const url=await start(f,'microsoft');let opts={};if(scenario==='cookie')opts.cookies=false;if(scenario==='state')opts.state='f'.repeat(64);if(scenario==='provider')opts.provider='google';if(scenario==='expiry')f.sql.prepare('UPDATE partner_identity_oauth SET expires_at=?').run('2000-01-01');if(scenario==='cancel')opts.extra='&error=access_denied';if(scenario==='duplicate')opts.extra='&state='+url.searchParams.get('state');const res=await callback(f,url,opts);assert.equal(res.status,403,scenario);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,0);}finally{f.close();}
  }
  const f=fixture();try {microsoft(f);const url=await start(f,'microsoft');assert.equal((await callback(f,url)).status,303);assert.equal((await callback(f,url)).status,403);}finally{f.close();}
});
test('signed but invalid nonce, issuer, audience, expiry, tenant, time or algorithm cannot authenticate',async()=>{
  const now=Math.floor(Date.now()/1000);
  for(const overrides of [{nonce:'forged'},{iss:'https://attacker.example'},{aud:'another-client'},{exp:now-1},{iat:now-1000},{nbf:now+1000},{tid:'work-tenant'},{ver:'1.0'},{sub:''},{azp:'other'}]) {
    const f=fixture();try {microsoft(f);f.tokenOverrides=overrides;const res=await callback(f,await start(f,'microsoft'));assert.equal(res.status,502,JSON.stringify(overrides));assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,0);}finally{f.close();}
  }
  for(const header of [{alg:'none'},{alg:'HS256'},{kid:'unknown'},{jku:'https://attacker.example/keys'},{crit:['unsafe']}]) {
    const f=fixture();try {microsoft(f);f.headerOverrides=header;assert.equal((await callback(f,await start(f,'microsoft'))).status,502);}finally{f.close();}
  }
  const f=fixture();try {microsoft(f);const flow={nonce:'n'},token=await signedToken('microsoft',f.env,flow,{sub:'person'}),parts=token.split('.');parts[1]=Buffer.from(JSON.stringify({...JSON.parse(Buffer.from(parts[1],'base64url')),sub:'forged'})).toString('base64url');await assert.rejects(verifyIdToken(parts.join('.'),'microsoft',f.env.MICROSOFT_CLIENT_ID,'n',new Date().toISOString()),/signature/);}finally{f.close();}
});
test('suspension is consistent across identities, including a stale sensitive flow',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.google=original;addMicrosoft(f);const url=await intent(f,{action:'bind',provider:'google',sourceIdentity:'identity-u1'});f.sql.prepare("UPDATE partners SET status='suspended' WHERE id='u1'").run();assert.equal((await callback(f,url)).status,403);assert.equal((await f.call('/api/partners/me')).status,401);for(const p of ['google','microsoft'])assert.equal((await callback(f,await start(f,p))).status,403);assert.equal(f.sql.prepare('SELECT count(*) n FROM partners').get().n,1);}finally{f.close();}
});
test('Microsoft absence or outage leaves Google, sessions, GitHub login and anonymous submission routes available',async()=>{
  const f=fixture();try {await f.person();f.google=original;assert.equal((await f.call('/partner-auth/microsoft/login')).status,503);assert.equal((await callback(f,await start(f))).status,303);await json(await f.call('/api/partners/me'));await json(await f.call('/api/partners/security/identities'));microsoft(f);f.providerDown='microsoft';assert.equal((await callback(f,await start(f,'microsoft'))).status,502);assert.equal((await callback(f,await start(f))).status,303);f.env.REVIEW_AUTH='github';Object.assign(f.env,{GITHUB_OAUTH_CLIENT_ID:'local-github-id',GITHUB_OAUTH_SECRET:'local-only-github'});assert.equal((await f.call('/auth/login')).status,302);assert.equal((await f.call('/api/partners/me')).status,200);}finally{f.close();}
});
test('identity attempts require audit storage and atomic mutation failure leaves sessions and identities intact',async()=>{
  const f=fixture();try {microsoft(f);await f.person();f.google=original;let url=await intent(f,{action:'bind',provider:'microsoft',sourceIdentity:'identity-u1'});let res=await callback(f,url);url=new URL(res.headers.get('location'));const batch=f.DB.batch;f.DB.batch=async statements=>{const result=await batch([...statements,f.DB.prepare("INSERT INTO security_audit(id,actor,action,target,created_at) VALUES (NULL,NULL,NULL,NULL,NULL)")]);return result};res=await callback(f,url);assert.equal(res.status,502);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_identities').get().n,1);assert.equal(f.sql.prepare('SELECT count(*) n FROM partner_sessions').get().n,1);}finally{f.close();}
});
