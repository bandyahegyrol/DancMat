const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'Lejatszo.html'));
const host='127.0.0.1',port=18763;
http.createServer((req,res)=>{
 if(req.headers.host!=='127.0.0.1:18763'||req.method!=='GET'||req.url!=='/'){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin'});res.end(html)
}).listen(port,host);
