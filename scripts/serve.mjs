import http from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.woff':'font/woff','.woff2':'font/woff2','.svg':'image/svg+xml'};
const port=Number(process.env.PORT||4173);
http.createServer((req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const path=decodeURIComponent(url.pathname);
    const file=resolve(root,'.'+(path.endsWith('/')?path+'index.html':path));
    if(!file.startsWith(root+sep)||!statSync(file).isFile())throw Error('not found');
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});
    createReadStream(file).pipe(res);
  }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
