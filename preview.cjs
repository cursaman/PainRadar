const fs=require('node:fs'),path=require('node:path');
const base=path.join(__dirname,'out');
const files=new Set(fs.readdirSync(base,{recursive:true}).map(f=>f.split(path.sep).join('/')));
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain'};
require('node:http').createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html';
 const type=types[path.extname(name)];
 if(req.headers.host!=='127.0.0.1:4173'||!files.has(name)||!type)return res.writeHead(404).end();
 res.setHeader('Content-Type',type+'; charset=utf-8');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('X-Frame-Options','DENY');
 fs.createReadStream(path.join(base,name)).on('error',()=>res.destroy()).pipe(res);
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
