// Probe gerbang 13Des02:38: audit kamera sampling 0,1dtk + still dialog. Jalan di GitHub Actions.
// usage: node probe.cjs <engineDir> <outJson> <stillTimesCsv> <stillDir>
const http=require('http'),fs=require('fs'),path=require('path');
const puppeteer=require(path.join(process.argv[2],'node_modules','puppeteer-core'));
const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3],stills=(process.argv[4]||'').split(',').filter(Boolean),SDIR=process.argv[5];
const TYPES={'.html':'text/html','.js':'text/javascript','.json':'application/json','.ttf':'font/ttf','.glb':'model/gltf-binary'};
(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0);
 const port=srv.address().port;
 const CHROME=process.env.CHROME||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>fs.existsSync(f));
 const browser=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage();page.on('pageerror',e=>console.log('PAGE ERROR',e.message));
 await page.goto(`http://127.0.0.1:${port}/index.html?w=540&h=960`);
 await page.waitForFunction('window.ready',{timeout:180000});
 const dur=await page.evaluate(()=>window.DUR);
 const samples=await page.evaluate((dur)=>{
   window.__auditOnly=true;const out=[];
   for(let t=0;t<=dur;t+=0.1){window.frame(Math.min(t,dur-0.01));out.push(window.__lastAudit)}
   window.__auditOnly=false;return out;
 },dur);
 fs.mkdirSync(path.dirname(OUT),{recursive:true});
 fs.writeFileSync(OUT,JSON.stringify({dur,samples},null,1));
 console.log('samples',samples.length,'dur',dur);
 if(stills.length&&SDIR){fs.mkdirSync(SDIR,{recursive:true});
   for(const s of stills){const d=await page.evaluate(t=>window.frame(t),+s);fs.writeFileSync(path.join(SDIR,`still-${s}.jpg`),Buffer.from(d.split(',')[1],'base64'));console.log('still',s)}}
 await browser.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
