// LOCAL ONLY, synthetic accounts in memory. Never import from a Worker.
// node submissions/identity-preview.mjs [port] [optional dry-run bundle]
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import {fixture} from './partners-fixture.mjs';
const impl=process.argv[3]?(await import(pathToFileURL(process.argv[3]).href)).default:undefined;
const f=fixture(impl);await f.person();let signedOut=false,failIdentities=false;
createServer(async(req,res)=>{
  try {
    const chunks=[];for await(const chunk of req)chunks.push(chunk);const raw=Buffer.concat(chunks).toString();
    const url=new URL(req.url,'http://127.0.0.1');let response;
    if(url.pathname==='/fixture/state'&&req.method==='POST') {
      const state=JSON.parse(raw);signedOut=Boolean(state.signedOut);failIdentities=Boolean(state.failIdentities);
      if(state.microsoft)Object.assign(f.env,{MICROSOFT_CLIENT_ID:'local-preview',MICROSOFT_CLIENT_SECRET:'synthetic-placeholder'});else{delete f.env.MICROSOFT_CLIENT_ID;delete f.env.MICROSOFT_CLIENT_SECRET;}
      response=Response.json({ok:true});
    } else if(url.pathname==='/api/partners/security/identities'&&failIdentities)response=Response.json({error:'本地模拟：身份服务暂时不可用，请重试。'},{status:503});
    else response=await f.call(req.url,req.method,raw?JSON.parse(raw):undefined,{token:signedOut?'':'a'.repeat(64)});
    res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
  }catch{res.writeHead(500);res.end('Local fixture error');}
}).listen(Number(process.argv[2]||8777),'127.0.0.1',()=>console.log('Synthetic identity preview: http://127.0.0.1:'+(process.argv[2]||8777)+'/partners'));
