import {PROVIDERS,providerConfigured,loginProviders} from './partner-oidc.mjs';

export async function identityFor(env,info) {
  return env.DB.prepare('SELECT * FROM partner_identities WHERE provider=? AND issuer=? AND subject=?').bind(info.provider,info.issuer,info.subject).first();
}
export async function loginAccount(env,info) {
  const now=new Date().toISOString(),id=crypto.randomUUID();
  // D1 batch is transactional: concurrent first logins cannot create orphans.
  await env.DB.batch([
    env.DB.prepare('INSERT INTO partners(id,email,created_at,updated_at) SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM partner_identities WHERE provider=? AND issuer=? AND subject=?)').bind(id,info.email,now,now,info.provider,info.issuer,info.subject),
    env.DB.prepare('INSERT INTO partner_identities(id,partner_id,provider,issuer,subject,email,created_at) SELECT ?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM partners WHERE id=?)').bind(crypto.randomUUID(),id,info.provider,info.issuer,info.subject,info.email,now,id),
    env.DB.prepare('UPDATE partner_identities SET email=? WHERE provider=? AND issuer=? AND subject=?').bind(info.email,info.provider,info.issuer,info.subject),
    // Preserve a Google account's current private label. Microsoft email is only
    // a display hint; it never matches, merges or authorizes any account.
    env.DB.prepare("UPDATE partners SET email=? WHERE id=(SELECT partner_id FROM partner_identities WHERE provider=? AND issuer=? AND subject=?) AND (?='google' OR email='')").bind(info.email,info.provider,info.issuer,info.subject,info.provider)
  ]);
  const identity=await identityFor(env,info),person=await env.DB.prepare('SELECT * FROM partners WHERE id=?').bind(identity.partner_id).first();
  return {identity,person};
}
export async function identityList(env,person) {
  const rows=(await env.DB.prepare('SELECT id,provider,email,created_at FROM partner_identities WHERE partner_id=? ORDER BY created_at,id').bind(person.id).all()).results;
  return {identities:rows.map(row=>({id:row.id,provider:row.provider,label:PROVIDERS[row.provider].label,email:row.email,createdAt:row.created_at,available:providerConfigured(env,row.provider)})),providers:loginProviders(env)};
}
export async function mutationIntent(request,env,person) {
  if(!request.headers.get('content-type')?.startsWith('application/json'))throw Object.assign(new Error('请求格式错误'),{status:400});
  const raw=await request.text();if(raw.length>2048)throw Object.assign(new Error('请求过长'),{status:400});
  let data;try{data=JSON.parse(raw)}catch{throw Object.assign(new Error('请求格式错误'),{status:400})}
  if(!data||!['bind','unlink'].includes(data.action)||typeof data.sourceIdentity!=='string')throw Object.assign(new Error('请选择要操作的登录方式与原身份'),{status:400});
  const source=await env.DB.prepare('SELECT * FROM partner_identities WHERE id=? AND partner_id=?').bind(data.sourceIdentity,person.id).first();
  if(!source||!providerConfigured(env,source.provider))throw Object.assign(new Error('原登录方式不可用，请选择已绑定且可用的身份重新验证'),{status:409});
  if(data.action==='bind') {
    if(!providerConfigured(env,data.provider))throw Object.assign(new Error('该登录方式尚未配置，请稍后再试'),{status:503});
    const count=await env.DB.prepare('SELECT count(*) AS n FROM partner_identities WHERE partner_id=?').bind(person.id).first();
    if(count.n>=8)throw Object.assign(new Error('最多绑定 8 个身份，请先解绑不再使用的身份'),{status:409});
    return {provider:source.provider,purpose:'reauth',partner_id:person.id,session_hash:person.session_hash,source_identity:source.id,action:'bind',target_provider:data.provider,target_identity:''};
  }
  const target=await env.DB.prepare('SELECT * FROM partner_identities WHERE id=? AND partner_id=?').bind(data.identityId||'',person.id).first();
  if(!target)throw Object.assign(new Error('该身份不属于你的账号或已解绑'),{status:404});
  const list=await identityList(env,person);
  if(!list.identities.some(i=>i.id!==target.id&&i.available))throw Object.assign(new Error('请保留至少一个已配置且可用的登录方式'),{status:409});
  return {provider:source.provider,purpose:'reauth',partner_id:person.id,session_hash:person.session_hash,source_identity:source.id,action:'unlink',target_provider:target.provider,target_identity:target.id};
}
export async function flowPerson(env,flow,sessionHash) {
  if(sessionHash!==flow.session_hash)return null;
  return env.DB.prepare("SELECT p.* FROM partners p JOIN partner_sessions s ON s.partner_id=p.id JOIN partner_identities i ON i.partner_id=p.id WHERE p.id=? AND p.status!='suspended' AND s.session_hash=? AND s.expires_at>? AND i.id=?").bind(flow.partner_id,sessionHash,new Date().toISOString(),flow.source_identity).first();
}
const guard="EXISTS (SELECT 1 FROM partner_sessions s JOIN partners p ON p.id=s.partner_id JOIN partner_identities i ON i.partner_id=p.id WHERE s.session_hash=? AND s.partner_id=? AND s.expires_at>? AND p.status!='suspended' AND i.id=?)";
export async function bindIdentity(env,flow,info) {
  const existing=await identityFor(env,info);
  if(existing&&existing.partner_id!==flow.partner_id)throw Object.assign(new Error('该身份已属于另一个合作账号，不能自动合并；请联系维护者核实恢复方式'),{status:409});
  const now=new Date().toISOString(),id=existing?.id||crypto.randomUUID();
  const results=await env.DB.batch([
    env.DB.prepare('INSERT INTO partner_identities(id,partner_id,provider,issuer,subject,email,created_at) SELECT ?,?,?,?,?,?,? WHERE '+guard+' AND (SELECT count(*) FROM partner_identities WHERE partner_id=?)<8 ON CONFLICT(provider,issuer,subject) DO NOTHING').bind(id,flow.partner_id,info.provider,info.issuer,info.subject,info.email,now,flow.session_hash,flow.partner_id,now,flow.source_identity,flow.partner_id),
    env.DB.prepare('DELETE FROM partner_sessions WHERE partner_id=? AND '+guard+' AND EXISTS (SELECT 1 FROM partner_identities WHERE id=? AND partner_id=?)').bind(flow.partner_id,flow.session_hash,flow.partner_id,now,flow.source_identity,id,flow.partner_id),
    env.DB.prepare('DELETE FROM partner_identity_oauth WHERE partner_id=? AND NOT EXISTS (SELECT 1 FROM partner_sessions WHERE session_hash=?)').bind(flow.partner_id,flow.session_hash),
    env.DB.prepare('INSERT INTO security_audit(id,actor,action,target,result,created_at) SELECT ?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM partner_identities WHERE id=? AND partner_id=?) AND NOT EXISTS (SELECT 1 FROM partner_sessions WHERE session_hash=?)').bind(crypto.randomUUID(),'partner:'+flow.partner_id,'IDENTITY_BOUND','partner-identities',200,now,id,flow.partner_id,flow.session_hash)
  ]);
  const identity=await identityFor(env,info);
  if(!identity||identity.partner_id!==flow.partner_id)throw Object.assign(new Error('身份绑定未完成，请重新验证后重试'),{status:409});
  if(!results[1].meta?.changes)throw Object.assign(new Error('账号或登录状态已变化，请重新登录'),{status:409});
  return identity;
}
export async function unlinkIdentity(env,flow) {
  const available=Object.keys(PROVIDERS).filter(p=>providerConfigured(env,p));
  const now=new Date().toISOString();
  const results=await env.DB.batch([
    env.DB.prepare('DELETE FROM partner_identities WHERE id=? AND partner_id=? AND '+guard+' AND EXISTS (SELECT 1 FROM partner_identities other WHERE other.partner_id=? AND other.id!=? AND other.provider IN ('+available.map(()=>'?').join(',')+'))').bind(flow.target_identity,flow.partner_id,flow.session_hash,flow.partner_id,now,flow.source_identity,flow.partner_id,flow.target_identity,...available),
    env.DB.prepare('DELETE FROM partner_sessions WHERE partner_id=? AND NOT EXISTS (SELECT 1 FROM partner_identities WHERE id=?)').bind(flow.partner_id,flow.target_identity),
    env.DB.prepare('DELETE FROM partner_identity_oauth WHERE partner_id=? AND NOT EXISTS (SELECT 1 FROM partner_identities WHERE id=?)').bind(flow.partner_id,flow.target_identity),
    // Legacy column is never consulted to restore an unlinked Google identity.
    env.DB.prepare("UPDATE partners SET google_sub=NULL WHERE id=? AND ?='google' AND NOT EXISTS (SELECT 1 FROM partner_identities WHERE id=?) AND google_sub NOT IN (SELECT subject FROM partner_identities WHERE partner_id=? AND provider='google')").bind(flow.partner_id,flow.target_provider,flow.target_identity,flow.partner_id),
    env.DB.prepare('INSERT INTO security_audit(id,actor,action,target,result,created_at) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM partner_identities WHERE id=?)').bind(crypto.randomUUID(),'partner:'+flow.partner_id,'IDENTITY_UNLINKED','partner-identities',200,now,flow.target_identity)
  ]);
  if(!results[0].meta?.changes)throw Object.assign(new Error('解绑未完成：身份或会话已变化，或将失去最后一个可用登录方式'),{status:409});
}
export async function identityAudit(env,owner,action,result=200) {
  await env.DB.prepare('INSERT INTO security_audit(id,actor,action,target,result,created_at) VALUES (?,?,?,?,?,?)').bind(crypto.randomUUID(),owner?'partner:'+owner:'anonymous',action,'partner-identities',result,new Date().toISOString()).run();
}
