const fs=require('node:fs');
const path=require('node:path');
const {once}=require('node:events');
const {spawn}=require('node:child_process');
const src=__dirname;
const base=path.resolve(src,'..','..');
const {chromium}=require(path.join(base,'renderer','node_modules','playwright-core'));
const files=fs.readdirSync(src).filter(n=>/^v[01]_\d+\.js$/.test(n)).sort();
const assets=['front.png','reach.png','title.png','prev.png'].map(n=>'data:image/png;base64,'+fs.readFileSync(path.join(src,n)).toString('base64'));
const old=fs.readFileSync(path.join(src,'film.js'),'utf8').replace(/\r/g,'').split('\n').slice(2).join('\n')
 .replace("const sans='DejaVu Sans',ser='DejaVu Serif',jp='Noto Serif CJK JP',mono='DejaVu Sans Mono',cond='Barlow Condensed';","const sans='Arial',ser='Georgia',jp='Yu Gothic',mono='Consolas',cond='Arial Narrow';");
const lines=require('../../renderer/data/lyrics.json').lines;
const code='const createCanvas=(w,h)=>Object.assign(document.createElement("canvas"),{width:w,height:h}); const over=createCanvas(1920,1080); let prev;\n'+old+'\n'+files.map(n=>fs.readFileSync(path.join(src,n),'utf8')).join('\n')+
 '\nglobalThis.initV2=async a=>{[front,reach,title,prev]=await Promise.all(a.map(s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s})));c=canvas.getContext("2d");c.scale(S,S);};';
async function run(){
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true,args:['--disable-background-networking','--disable-gpu']});
 try{
 const page=await browser.newPage();
 await page.evaluate(l=>{globalThis.worldLines=l},lines);
 await page.addScriptTag({content:code});
 await page.evaluate(a=>initV2(a),assets);
 const args=process.argv.slice(2);
 if(args[0]==='check'){
   for(const n of args.slice(1).map(Number))fs.writeFileSync(path.join(src,'key_'+n+'.jpg'),Buffer.from(await page.evaluate(f=>frameV2(f),n),'base64'));
   return;
 }
 const audio=process.env.WORLDMV_AUDIO||path.join(src,'audio-from-6224.wav');
 const out=path.join(src,'..','WorldMV_第08-09幕_动感重设计V2_验收版_1080p60.mp4');
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-xerror','-n','-f','image2pipe','-framerate','60','-vcodec','mjpeg','-i','pipe:0','-i',audio,'-map','0:v','-map','1:a','-af','atrim=end_sample=966525,asetpts=PTS-STARTPTS','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
 const done=once(ff,'close');
 for(let start=6224;start<7539;start+=10){
   const a=await page.evaluate(([start,end])=>Array.from({length:end-start},(_,i)=>frameV2(start+i)),[start,Math.min(start+10,7539)]);
   for(const jpg of a){if(!ff.stdin.write(Buffer.from(jpg,'base64')))await once(ff.stdin,'drain');}
   if((start-6224)%200===0)console.log('frames',start-6224,'/ 1315');
 }
 ff.stdin.end();const [exitCode]=await done;if(exitCode)throw Error('ffmpeg exit '+exitCode);console.log(out);
 }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1});



