// No client-supplied issuer/JWKS URL is ever fetched. Trust roots match official
// discovery documents, checked 2026-10-08; Microsoft is consumers-only.
export const MICROSOFT_TENANT='9188040d-6c67-4c5b-b112-36a304b66dad';
export const PROVIDERS={
  google:{label:'Google',issuer:'https://accounts.google.com',authorize:'https://accounts.google.com/o/oauth2/v2/auth',token:'https://oauth2.googleapis.com/token',jwks:'https://www.googleapis.com/oauth2/v3/certs',scope:'openid email'},
  microsoft:{label:'Microsoft',issuer:'https://login.microsoftonline.com/'+MICROSOFT_TENANT+'/v2.0',authorize:'https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize',token:'https://login.microsoftonline.com/consumers/oauth2/v2.0/token',jwks:'https://login.microsoftonline.com/consumers/discovery/v2.0/keys',scope:'openid email'}
};
export function credentials(env,provider) {
  const prefix=provider==='google'?'GOOGLE':provider==='microsoft'?'MICROSOFT':'';
  return {id:env[prefix+'_CLIENT_ID'],secret:env[prefix+'_CLIENT_SECRET']};
}
export function authBaseConfigured(env) {
  try { const url=new URL(env.PARTNER_BASE_URL);return Boolean(env.SESSION_SECRET&&env.DB&&url.protocol==='https:'&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password); } catch {return false;}
}
export function providerConfigured(env,provider) {const c=credentials(env,provider);return Boolean(PROVIDERS[provider]&&authBaseConfigured(env)&&c.id&&c.secret);}
export function loginProviders(env) {return Object.fromEntries(Object.keys(PROVIDERS).map(p=>[p,providerConfigured(env,p)]));}
export function base64url(bytes) {return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');}
function decode(value) {
  if(!/^[A-Za-z0-9_-]+$/.test(value))throw new Error('Invalid JWT encoding');
  return Uint8Array.from(atob(value.replaceAll('-','+').replaceAll('_','/')+'='.repeat((4-value.length%4)%4)),c=>c.charCodeAt(0));
}
export async function providerJson(url,options={}) {
  const response=await fetch(url,{...options,redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw new Error('Provider unavailable');
  const raw=await response.text();if(raw.length>100000)throw new Error('Provider response too large');
  return JSON.parse(raw);
}
export async function verifyIdToken(token,provider,clientId,nonce,startedAt) {
  if(typeof token!=='string'||token.length>20000)throw new Error('Invalid ID token');
  const parts=token.split('.');if(parts.length!==3)throw new Error('Invalid ID token');
  const header=JSON.parse(new TextDecoder().decode(decode(parts[0]))),claims=JSON.parse(new TextDecoder().decode(decode(parts[1])));
  if(header.alg!=='RS256'||typeof header.kid!=='string'||header.kid.length>200||header.crit!==undefined||header.jku!==undefined||header.x5u!==undefined)throw new Error('Invalid signing algorithm');
  const spec=PROVIDERS[provider],now=Math.floor(Date.now()/1000),start=Math.floor(Date.parse(startedAt)/1000);
  const issuer=provider==='google'&&claims.iss==='accounts.google.com'?spec.issuer:claims.iss;
  if(issuer!==spec.issuer||claims.aud!==clientId||(claims.azp!==undefined&&claims.azp!==clientId)||claims.nonce!==nonce||typeof claims.sub!=='string'||!claims.sub||claims.sub.length>255||/[\u0000-\u0020]/.test(claims.sub))throw new Error('Invalid identity claims');
  if(!Number.isInteger(claims.exp)||claims.exp<=now||!Number.isInteger(claims.iat)||claims.iat>now+60||claims.iat<start-60||claims.iat>=claims.exp||
    (claims.nbf!==undefined&&(!Number.isInteger(claims.nbf)||claims.nbf>now+60))||
    (provider==='microsoft'&&(claims.tid!==MICROSOFT_TENANT||claims.ver!=='2.0')))throw new Error('Invalid token lifetime or tenant');
  const keys=await providerJson(spec.jwks);
  if(!Array.isArray(keys.keys)||keys.keys.length>64)throw new Error('Invalid signing keys');
  const matches=keys.keys.filter(k=>k.kid===header.kid&&k.kty==='RSA'&&(!k.use||k.use==='sig')&&(!k.alg||k.alg==='RS256'));
  if(matches.length!==1)throw new Error('Unknown signing key');
  const jwk=matches[0];
  if(provider==='microsoft'&&jwk.issuer&&jwk.issuer.replace('{tenantid}',MICROSOFT_TENANT)!==spec.issuer)throw new Error('Invalid key issuer');
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(parts[2]),new TextEncoder().encode(parts[0]+'.'+parts[1])))throw new Error('Invalid signature');
  return {...claims,iss:issuer};
}
export async function exchangeIdentity(env,provider,code,flow,redirectUri) {
  const spec=PROVIDERS[provider],client=credentials(env,provider);
  const tokens=await providerJson(spec.token,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code,client_id:client.id,client_secret:client.secret,redirect_uri:redirectUri,grant_type:'authorization_code',code_verifier:flow.verifier})});
  const claims=await verifyIdToken(tokens.id_token,provider,client.id,flow.nonce,flow.created_at);
  let email='';
  if(provider==='google') {
    // Preserve the existing verified Google UserInfo boundary, and require it to
    // agree with the nonce-bound, signed ID token.
    if(typeof tokens.access_token!=='string'||!tokens.access_token)throw new Error('Missing Google access token');
    const info=await providerJson('https://openidconnect.googleapis.com/v1/userinfo',{headers:{authorization:'Bearer '+tokens.access_token}});
    if(info.sub!==claims.sub||info.email_verified!==true||typeof info.email!=='string'||info.email.length>254||!info.email.includes('@'))throw new Error('Google email verification failed');
    email=info.email;
  } else if(typeof claims.email==='string'&&claims.email.length<=254&&claims.email.includes('@')&&!/[\u0000-\u001f]/.test(claims.email))email=claims.email;
  // Tokens remain function-local; no Graph call, refresh token or token storage.
  return {provider,issuer:claims.iss,subject:claims.sub,email};
}
