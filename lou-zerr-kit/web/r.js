const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const V='../voice/',meta=JSON.parse(fs.readFileSync(V+'meta.json'));
const html=`<body style="margin:0"><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script><script type="module" src="/scene.js"></script>`;
const srv=http.createServer((q,r)=>{if(q.url=='/')return r.setHeader('content-type','text/html'),r.end(html);const f=q.url=='/meta.json'?V+'meta.json':'.'+q.url;try{const d=fs.readFileSync(f);r.setHeader('content-type',f.endsWith('js')?'text/javascript':'application/json');r.end(d)}catch{r.statusCode=404;r.end()}});
(async()=>{await new Promise(r=>srv.listen(0,r));const a=process.argv.slice(2);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:720,height:1280}});
p.on('console',m=>{if(m.type()=='error')console.log(m.text())});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForFunction('window.ready',null,{timeout:60000});
const get=async f=>Buffer.from((await p.evaluate(f=>window.draw(f),f)).split(',')[1],'base64');
if(a[0]=='still'){fs.mkdirSync(process.env.D||'st',{recursive:true});const t0=Date.now();for(const s of a[1].split(',')){const f=Math.round(s*24);fs.writeFileSync(`${process.env.D||'st'}/${String(f).padStart(5,'0')}.jpg`,await get(f))}console.log('ms/frame',(Date.now()-t0)/a[1].split(',').length)}
else{const [,s,e,o]=a;const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1',o]);ff.stderr.pipe(process.stdout);for(let f=+s;f<+e;f++){if(!ff.stdin.write(await get(f)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',o)}
await b.close();srv.close()})()