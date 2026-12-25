import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml; charset=utf-8','.png':'image/png','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);return res.end('Bad request')}
  let requested=path.resolve(root,'.'+pathname);
  if(!requested.startsWith(root+path.sep)&&requested!==root){res.writeHead(403);return res.end('Forbidden')}
  try{if(fs.statSync(requested).isDirectory())requested=path.join(requested,'index.html')}catch{}
  if(!fs.existsSync(requested)||!fs.statSync(requested).isFile())requested=path.join(root,'404.html');
  res.writeHead(requested.endsWith('404.html')?404:200,{'Content-Type':types[path.extname(requested)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
  fs.createReadStream(requested).pipe(res);
});
const port=Number(process.env.PORT)||4173;
server.listen(port,'127.0.0.1',()=>console.log(`Static preview: http://localhost:${port}`));
