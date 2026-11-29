import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve('dist'), types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
http.createServer(async(req,res)=>{try{const pathname=new URL(req.url,'http://localhost').pathname;const name=pathname==='/'?'index.html':pathname.slice(1);if(!['index.html','app.js','style.css','smc-save-bridge-offline.html'].includes(name)){res.writeHead(404);res.end('Not found');return;}const body=await readFile(resolve(root,name));res.writeHead(200,{'Content-Type':types[name.slice(name.lastIndexOf('.'))],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(body);}catch{res.writeHead(500);res.end('Preview error');}}).listen(4173,'127.0.0.1',()=>console.log('SMC preview http://127.0.0.1:4173'));
