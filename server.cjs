const fs=require('node:fs'),http=require('node:http'),path=require('node:path')
const types={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',ttf:'font/ttf'}
http.createServer(async(req,res)=>{

 const item=req.url==='/'?'index.html':req.url.slice(1)
 if(req.method!=='GET'||! /^(index\.html|[a-z]+\.(js|css)|(?:oswald|serif|serifbold)\.ttf|img\/jerseys\/\d+\.(?:jpg|png|webp)|img\/[\w-]+\.(jpg|png|svg))$/.test(item))return done(404,{})
 fs.readFile(path.join(__dirname,item),(err,data)=>{
  if(err)return done(404,{})
  res.writeHead(200,{'Content-Type':types[item.split('.').pop()]})
  res.end(data)
 })
}).listen(8174,'127.0.0.1',()=>console.log('http://127.0.0.1:8174/'))


