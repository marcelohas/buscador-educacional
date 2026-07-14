const http=require('http');
const fs=require('fs');
const path=require('path');
const root=__dirname;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.md':'text/markdown; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((request,response)=>{
  try{
    const pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    const relative=pathname==='/'?'index.html':pathname.replace(/^\/+/, '');
    const file=path.resolve(root,relative);
    if(!file.startsWith(root+path.sep)){response.writeHead(403);response.end('Acesso negado');return}
    fs.readFile(file,(error,data)=>{
      if(error){response.writeHead(error.code==='ENOENT'?404:500,{'Content-Type':'text/plain; charset=utf-8'});response.end('Arquivo não encontrado');return}
      response.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});response.end(data);
    });
  }catch(error){response.writeHead(400,{'Content-Type':'text/plain; charset=utf-8'});response.end('Requisição inválida')}
});
server.listen(8000,'127.0.0.1',()=>console.log('EvidênciaEdu disponível em http://127.0.0.1:8000'));
