// LOCAL TEST ONLY. Deterministic trust boundary, real RSA signatures, no credentials.
import {PROVIDERS,MICROSOFT_TENANT,base64url} from './partner-oidc.mjs';
const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
export const testJwk={...await crypto.subtle.exportKey('jwk',pair.publicKey),kid:'fixture-key',use:'sig',alg:'RS256'};
export async function signedToken(provider,env,flow,info,overrides={},headerOverrides={}) {
  const now=Math.floor(Date.now()/1000),prefix=provider==='google'?'GOOGLE':'MICROSOFT';
  const claims={iss:PROVIDERS[provider].issuer,aud:env[prefix+'_CLIENT_ID'],sub:info.sub,nonce:flow.nonce,iat:now,exp:now+3600,...(provider==='microsoft'?{tid:MICROSOFT_TENANT,ver:'2.0'}:{}),...(info.email?{email:info.email}:{}),...overrides};
  const encode=value=>base64url(new TextEncoder().encode(JSON.stringify(value)));
  const content=encode({alg:'RS256',kid:testJwk.kid,typ:'JWT',...headerOverrides})+'.'+encode(claims);
  return content+'.'+base64url(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,new TextEncoder().encode(content))));
}
