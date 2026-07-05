// ECHOBOUND static server for Railway. Serves dist/ with correct MIME + SPA fallback.
const http=require('http'), fs=require('fs'), path=require('path');
const DIST=path.join(__dirname,'dist'); const PORT=process.env.PORT||3000;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{ let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const fp=path.join(DIST,path.normalize(p).replace(/^(\.\.[/\\])+/,''));
  fs.readFile(fp,(e,buf)=>{ if(e){ fs.readFile(path.join(DIST,'index.html'),(e2,idx)=>{ if(e2){res.writeHead(404);res.end('Not found');} else {res.writeHead(200,{'content-type':MIME['.html']});res.end(idx);} }); return; }
    res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream','cache-control':'public,max-age=3600'}); res.end(buf); });
}).listen(PORT,()=>console.log('ECHOBOUND on :'+PORT));
