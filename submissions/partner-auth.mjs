import { securityRate, tokenHash, browserLabel, audited, privateRate, rateReply } from './security.mjs';
import {PROVIDERS,authBaseConfigured,providerConfigured,credentials,base64url,exchangeIdentity} from './partner-oidc.mjs';
import {loginAccount,identityList,mutationIntent,flowPerson,bindIdentity,unlinkIdentity,identityAudit} from './partner-identities.mjs';
const SESSION = '__Host-poem_partner';
const STATE = '__Host-poem_partner_state';
const SESSION_MS = 7 * 86400000;
const headers = { 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY' };
export function partnerJson(data, status = 200) { return Response.json(data, { status, headers }); }
export function randomToken() { return Array.from(crypto.getRandomValues(new Uint8Array(32)), x => x.toString(16).padStart(2,'0')).join(''); }
export async function digest(value) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))), x => x.toString(16).padStart(2,'0')).join(''); }
function cookie(request, name) { return (request.headers.get('cookie') || '').split(';').map(x => x.trim()).find(x => x.startsWith(name + '='))?.slice(name.length + 1) || ''; }
function cookieValue(name, value, seconds) { return name + '=' + value + '; Path=/; Max-Age=' + seconds + '; HttpOnly; Secure; SameSite=Lax'; }
function redirect(url, cookies = []) { const result = new Headers({ ...headers, location: url }); for (const value of cookies) result.append('set-cookie',value); return new Response(null, { status:303, headers: result }); }
export function partnerConfigured(env) {return authBaseConfigured(env);}
export function samePartnerOrigin(request, env) { return request.headers.get('Origin') === new URL(env.PARTNER_BASE_URL).origin && new URL(request.url).origin === new URL(env.PARTNER_BASE_URL).origin && request.headers.get('X-Requested-With') === 'poem-partner'; }
export async function partnerRate(request, env, kind, limit = 60) {
  if (!env.SESSION_SECRET) return false;
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return false;
  return securityRate(env,'partner:'+kind+':'+ip,limit);
}
export async function partnerIdentity(request, env) {
  const value = cookie(request, SESSION);
  if (!/^[a-f0-9]{64}$/.test(value)) return null;
  const hash=await digest(value);
  const person=await env.DB.prepare('SELECT p.*,s.created_at AS authenticated_at FROM partner_sessions s JOIN partners p ON p.id=s.partner_id WHERE s.session_hash=? AND s.expires_at>?').bind(hash,new Date().toISOString()).first();
  return person&&person.status!=='suspended'?{...person,session_hash:hash}:null;
}
function callbackUri(env,provider) {return new URL(provider==='google'?'partner-auth/callback':'partner-auth/microsoft/callback',env.PARTNER_BASE_URL).href;}
function authError(message,status=403) {
  const safe=message.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const nonce=crypto.randomUUID();
  return new Response('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>登录提示 · 诗歌漂流</title><style nonce="'+nonce+'">:root{--paper:#f7f5f0;--ink:#2c2a28;--clay:#9c4d32;--gold:#b79b76}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,sans-serif}main{max-width:660px;margin:8vh auto;padding:24px}h1{font:normal clamp(34px,5vw,50px)/1.2 Georgia,serif}p{overflow-wrap:anywhere}a{display:inline-flex;align-items:center;min-height:44px;color:var(--clay);text-underline-offset:4px}:focus-visible{outline:3px solid var(--gold);outline-offset:3px}</style></head><body><main><h1>登录未完成</h1><p role="alert">'+safe+'</p><p><a href="/partners">返回合作伙伴登录</a> · <a href="/partner-security">返回账号安全</a></p></main></body></html>',{status,headers:{...headers,'content-type':'text/html; charset=utf-8','content-security-policy':"default-src 'none'; style-src 'nonce-"+nonce+"'; base-uri 'none'; frame-ancestors 'none'",'set-cookie':cookieValue(STATE,'',0)}});
}
export async function startPartnerFlow(env,fields) {
  const state=randomToken(),nonce=randomToken(),verifier=randomToken(),now=new Date().toISOString();
  const flow={purpose:'login',partner_id:'',session_hash:'',source_identity:'',action:'',target_provider:'',target_identity:'',...fields};
  await env.DB.prepare('INSERT INTO partner_identity_oauth(state_hash,provider,nonce,verifier,purpose,partner_id,session_hash,source_identity,action,target_provider,target_identity,created_at,expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(await digest(state),flow.provider,nonce,verifier,flow.purpose,flow.partner_id,flow.session_hash,flow.source_identity,flow.action,flow.target_provider,flow.target_identity,now,new Date(Date.now()+600000).toISOString()).run();
  const spec=PROVIDERS[flow.provider],destination=new URL(spec.authorize);
  const challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
  for(const [key,value] of Object.entries({client_id:credentials(env,flow.provider).id,redirect_uri:callbackUri(env,flow.provider),response_type:'code',response_mode:'query',scope:spec.scope,state,nonce,code_challenge:challenge,code_challenge_method:'S256',prompt:flow.provider==='microsoft'&&flow.purpose!=='login'?'login':'select_account'}))destination.searchParams.set(key,value);
  return {url:destination.href,cookie:cookieValue(STATE,state,600)};
}
export async function partnerIdentityRoutes(request,env,person) {
  const path=new URL(request.url).pathname;
  if(path==='/api/partners/security/identities'&&request.method==='GET')return partnerJson(await identityList(env,person));
  if(path!=='/api/partners/security/identities/start'||request.method!=='POST')return null;
  try {
    const intent=await mutationIntent(request,env,person),flow=await startPartnerFlow(env,intent);
    const response=partnerJson({url:flow.url});response.headers.set('set-cookie',flow.cookie);return response;
  } catch(error) {return partnerJson({error:error.status?error.message:'身份验证暂时不可用，请稍后重试'},error.status||503);}
}
async function loginSession(request,env,person,identity) {
  const session=randomToken(),hash=await tokenHash(session),now=new Date().toISOString();
  const results=await env.DB.batch([
    env.DB.prepare('DELETE FROM partner_sessions WHERE partner_id=? AND (expires_at<? OR session_hash IN (SELECT session_hash FROM partner_sessions WHERE partner_id=? ORDER BY created_at DESC LIMIT -1 OFFSET 19))').bind(person.id,now,person.id),
    env.DB.prepare("INSERT INTO partner_sessions(session_hash,partner_id,expires_at,created_at,identity_id) SELECT ?,?,?,?,? WHERE EXISTS (SELECT 1 FROM partners p JOIN partner_identities i ON i.partner_id=p.id WHERE p.id=? AND p.status!='suspended' AND i.id=?)").bind(hash,person.id,new Date(Date.now()+SESSION_MS).toISOString(),now,identity.id,person.id,identity.id),
    env.DB.prepare('INSERT INTO session_labels(session_hash,browser) SELECT ?,? WHERE EXISTS (SELECT 1 FROM partner_sessions WHERE session_hash=?)').bind(hash,browserLabel(request),hash),
    env.DB.prepare('INSERT INTO security_audit(id,actor,action,target,result,created_at) SELECT ?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM partner_sessions WHERE session_hash=?)').bind(crypto.randomUUID(),'partner:'+person.id,'LOGIN','partner-session-'+identity.provider,201,now,hash)
  ]);
  if(!results[1].meta?.changes)return authError('合作权限或登录身份已变化，请联系维护者',403);
  return redirect('/partners',[cookieValue(STATE,'',0),cookieValue(SESSION,session,SESSION_MS/1000)]);
}
export async function partnerAuthRoute(request, env) {
  const url=new URL(request.url);
  if(!url.pathname.startsWith('/partner-auth/'))return null;
  if(!partnerConfigured(env)||url.origin!==new URL(env.PARTNER_BASE_URL).origin)return authError('合作登录尚未配置；普通投稿仍可使用。',503);
  if(url.pathname==='/partner-auth/logout'&&request.method==='POST') {
    if(!samePartnerOrigin(request,env))return partnerJson({error:'请求来源无效'},403);
    const person=await partnerIdentity(request,env);if(!person)return partnerJson({error:'请先登录合作账号'},401);
    if(!await privateRate(request,env,'partner:'+person.id))return rateReply();
    return audited(request,env,'partner:'+person.id,async()=>{
      await env.DB.prepare('DELETE FROM partner_sessions WHERE session_hash=?').bind(person.session_hash).run();
      return new Response(JSON.stringify({ok:true}),{headers:{...headers,'content-type':'application/json','set-cookie':cookieValue(SESSION,'',0)}});
    });
  }
  const match=url.pathname.match(/^\/partner-auth\/(?:(google|microsoft)\/)?(login|callback)$/);
  if(!match||request.method!=='GET')return partnerJson({error:'未找到'},404);
  const provider=match[1]||'google',label=PROVIDERS[provider].label;
  if(!providerConfigured(env,provider))return authError(label+' 登录尚未配置；可以选择其他可用登录方式或普通投稿。',503);
  if(!await partnerRate(request,env,match[2],match[2]==='login'?30:60))return authError('登录尝试过于频繁，请稍后再试',429);
  if(match[2]==='login') {const flow=await startPartnerFlow(env,{provider});return redirect(flow.url,[flow.cookie]);}
  const state=url.searchParams.get('state')||'',code=url.searchParams.get('code')||'';
  if(url.searchParams.getAll('state').length!==1||url.searchParams.getAll('code').length>1||!/^[a-f0-9]{64}$/.test(state)||state!==cookie(request,STATE))return authError('登录验证已失效，请从合作伙伴页面重新登录');
  const flow=await env.DB.prepare('DELETE FROM partner_identity_oauth WHERE state_hash=? AND provider=? AND expires_at>? RETURNING *').bind(await digest(state),provider,new Date().toISOString()).first();
  if(!flow)return authError('登录验证已使用或过期，请重新登录');
  if(url.searchParams.has('error')||!code||code.length>4096)return authError('授权未完成或已取消，请返回页面重新选择登录方式');
  let owner=flow.partner_id;
  try {
    let person;
    if(flow.purpose!=='login') {
      person=await flowPerson(env,flow,await digest(cookie(request,SESSION)));
      if(!person)return authError('原会话已失效或账号已变化，请重新登录后操作');
    }
    const info=await exchangeIdentity(env,provider,code,flow,callbackUri(env,provider));
    if(flow.purpose==='login') {
      const account=await loginAccount(env,info);owner=account.person.id;
      if(account.person.status==='suspended')return authError('合作权限已暂停，请联系维护者');
      return await loginSession(request,env,account.person,account.identity);
    }
    // Check the same session again after the provider round trip.
    if(!await flowPerson(env,flow,await digest(cookie(request,SESSION))))return authError('原会话已撤销，请重新登录');
    if(flow.purpose==='reauth') {
      const source=await env.DB.prepare('SELECT * FROM partner_identities WHERE id=? AND partner_id=?').bind(flow.source_identity,owner).first();
      if(!source||source.provider!==info.provider||source.issuer!==info.issuer||source.subject!==info.subject) {
        await identityAudit(env,owner,'IDENTITY_REAUTH',403);return authError('选择的身份与原绑定身份不一致，请返回账号安全页重新验证');
      }
      await identityAudit(env,owner,'IDENTITY_REAUTH');
      if(flow.action==='bind') {
        if(!providerConfigured(env,flow.target_provider))return authError('待绑定的登录方式当前不可用，请稍后重试',503);
        const next=await startPartnerFlow(env,{...flow,provider:flow.target_provider,purpose:'bind'});
        return redirect(next.url,[next.cookie]);
      }
      await identityAudit(env,owner,'IDENTITY_UNLINK_ATTEMPT',0);
      await unlinkIdentity(env,flow);
      return redirect('/partners?identity=unlinked',[cookieValue(STATE,'',0),cookieValue(SESSION,'',0)]);
    }
    await identityAudit(env,owner,'IDENTITY_BIND_ATTEMPT',0);
    await bindIdentity(env,flow,info);
    return redirect('/partners?identity=bound',[cookieValue(STATE,'',0),cookieValue(SESSION,'',0)]);
  } catch(error) {
    await identityAudit(env,owner,'IDENTITY_AUTH_FAILED',error.status||502);
    return authError(error.status?error.message:label+' 登录验证暂时不可用，请返回页面重试或选择其他登录方式。普通投稿仍可使用。',error.status||502);
  }
}
export async function cleanupPartnerData(env) {
  const now=new Date().toISOString(),cutoff=new Date(Date.now()-30*86400000).toISOString();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM partner_sessions WHERE expires_at<?').bind(now),
    env.DB.prepare('DELETE FROM partner_oauth_states WHERE expires_at<?').bind(now),
    env.DB.prepare('DELETE FROM partner_identity_oauth WHERE expires_at<?').bind(now),
    env.DB.prepare('DELETE FROM partner_rate WHERE expires_at<?').bind(now),
    env.DB.prepare("DELETE FROM partner_revision_history WHERE revision_id IN (SELECT id FROM partner_revisions WHERE status IN ('published','declined','withdrawn') AND decided_at<?)").bind(cutoff),
    env.DB.prepare("UPDATE partner_revisions SET data='',base_data='' WHERE status IN ('published','declined','withdrawn') AND decided_at<?").bind(cutoff),
    env.DB.prepare("DELETE FROM partner_work_history WHERE work_id IN (SELECT w.id FROM partner_works w JOIN submissions s ON s.id=w.submission_id WHERE s.status IN ('published','declined','withdrawn') AND s.decided_at<?)").bind(cutoff),
    env.DB.prepare("UPDATE partner_works SET content='',writing='{}' WHERE submission_id IN (SELECT id FROM submissions WHERE status IN ('published','declined','withdrawn') AND decided_at<?)").bind(cutoff),
    env.DB.prepare('DELETE FROM partner_work_history WHERE work_id IN (SELECT id FROM partner_works WHERE submission_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM submissions WHERE submissions.id=partner_works.submission_id))'),
    env.DB.prepare("UPDATE partner_works SET content='',writing='{}' WHERE submission_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM submissions WHERE submissions.id=partner_works.submission_id)")
  ]);
}
