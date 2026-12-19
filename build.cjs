// Run from a checkout. All frame ranges are half-open.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
process.chdir(__dirname)
const R=path.resolve('renderer'),P=path.resolve('production'),smoke=process.argv.includes('--smoke'),synthetic=process.argv.includes('--synthetic'),out=path.resolve(smoke?'build/smoke':'build')
const argv=process.argv.slice(2),option=n=>{let i=argv.indexOf(n);return i<0?null:argv[i+1]},openingChunk=option('--opening-chunk'),onlyStage=option('--stage'),assemble=argv.includes('--assemble')
const ranges=[[0,6224],[6224,7539],[7539,8882],[8882,10654],[10654,12150],[12150,12350],[12350,12718]]
const shots=[...fs.readFileSync('PROMPTS.md','utf8').matchAll(/^\*\*镜 (\d+) · (\d+):([\d.]+)-/gm)].map(m=>({shot:+m[1],start:Math.round((+m[2]*60+ +m[3])*60)}))
if(shots.length!==86||shots.some((s,i)=>s.shot!==i+1||i&&s.start<=shots[i-1].start))throw Error('Check PROMPTS.md')
const picks=[]
for(const [a,b,n] of [[25,64,18],[251,314,19],[393,439,19],[546,602,19],[613,696,18]])
 for(let i=0;i<n;i++){const x=(b-a)*i/(n-1);picks.push(a+(x%1===.5?2*Math.round((x-.5)/2):Math.round(x)))}
for(let i=723;i<=829;i++)picks.push(i)
if(new Set(picks).size!==200||ranges.some(([a,b],i)=>a!==(i?ranges[i-1][1]:0)||b<=a))throw Error('timeline')
console.log('86 shots / 12718 frames / 9347730 audio samples')
if(process.argv.includes('--plan'))process.exit(0)
function run(bin,args,cwd=__dirname,read=false){
 const r=spawnSync(bin,args.map(String),{cwd,stdio:read?'pipe':'inherit',encoding:'utf8'})
 if(r.error||r.status!==0)throw r.error||Error(bin+' '+(r.stderr||r.status))
 return r.stdout
}
const node=(args,cwd)=>run(process.execPath,args,cwd)
const ff=(...args)=>run('ffmpeg',['-hide_banner','-loglevel','error','-y',...args])
const cfg=require('./renderer/config.json'),audio=path.resolve(R,cfg.paths.audio)
const probe=file=>JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',file],__dirname,true)).streams
function verify(file,count){
 const v=probe(file).find(s=>s.codec_type==='video')
 if(!v||+v.nb_frames!==count||v.width!==1920||v.height!==1080||v.r_frame_rate!=='60/1')throw Error('Invalid frames or format: '+file)
}
const enc=['-an','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','60000']
fs.mkdirSync(out,{recursive:true})
const file=i=>path.join(out,i+'.mp4')
const final=path.join(out,'WorldMV.mp4')
function finish(){
 ranges.forEach(([a,b],i)=>verify(file(i),b-a))
 fs.writeFileSync(path.join(out,'list.txt'),ranges.map((_,i)=>'file '+i+'.mp4').join('\n'))
 const tmp=path.join(out,'candidate.mp4')
 ff('-f','concat','-safe',0,'-i',path.join(out,'list.txt'),'-i',audio,'-map','0:v','-map','1:a','-c:v','copy','-af','aresample=44100,apad=whole_len=9347730,atrim=end_sample=9347730,asetpts=PTS-STARTPTS','-c:a','aac','-b:a','256k','-movflags','+faststart',tmp)
 verify(tmp,12718)
 const a=probe(tmp).find(s=>s.codec_type==='audio')
 if(!a||Math.abs(+a.duration-12718/60)>.025)throw Error('Audio duration')
 fs.renameSync(tmp,final)
 console.log(final)
}
function ending(){
 ff('-i',file(0),'-vf','select='+picks.slice(0,93).map(n=>'eq(n\\,'+n+')').join('+')+'+between(n\\,723\\,829),setpts=N/(60*TB)',...enc,file(5))
 ff('-f','lavfi','-i','color=black:s=1920x1080:r=60','-frames:v',368,...enc,file(6))
}
if(process.argv.includes('--finish')){ending();finish();process.exit(0)}
require.resolve('@napi-rs/canvas')
if(!fs.existsSync(audio)||!fs.existsSync(path.resolve(R,synthetic?cfg.paths.lyrics:cfg.paths.lrc)))throw Error('Supply WAV and LRC per renderer/config.json')
if(!synthetic)node(['tools/fill_lyrics.mjs'],R)
function opening(a=0,b=smoke?2:6224,target=file(0)){
node(['export/export.mjs','--start',a/60,'--end',b/60,'--width',1920,'--height',1080,'--fps',60,...(smoke?['--codec','libx264']:[]),'--out',path.join(out,'opening.mp4'),...(process.argv.includes('--edge-batch')?['--edge-batch']:[])],R)
ff('-i',path.join(out,'opening.mp4'),...enc,target)
verify(target,b-a)
}
if(openingChunk!==null){let n=+openingChunk;if(!Number.isInteger(n)||n<0||n>=16)throw Error('Opening chunk must be 0–15');opening(n*389,(n+1)*389,path.join(out,'open-'+n+'.mp4'));process.exit(0)}
if(!assemble&&onlyStage===null)opening()
if(smoke){const times=shots.filter(s=>s.start<6224).map((s,i)=>((s.start+Math.min(shots[i+1]?.start??6224,6224))/2/60).toFixed(3));node(['export/export.mjs','--sheet',path.join(out,'opening.jpg.png'),'--times',times.join(','),'--cols',5,'--width',480,'--height',270],R)}
function raw(idx,dir,source,span=ranges[idx],target=file(idx)){
 const [a,b]=span,samples=shots.filter(s=>s.start>=a&&s.start<b).map(s=>Math.floor((s.start+Math.min(b,shots[s.shot]?.start??b))/2)),script=path.join(dir,'.worldmv-render.cjs')
 if(smoke){
 if(idx===1)source=source.replace('for(let j=6224;j<7539;j++)','for(let j of '+JSON.stringify(samples)+')')
 if(idx===2||idx===3)source=source.replace('test=frames.length>2','test=false').replace('if(!test)frames=','if(false)frames=')
 if(idx===4)source=source.replace("if(tests.length)fs.writeFileSync","if(false)fs.writeFileSync")
 }
 fs.writeFileSync(script,source,{flag:'wx'})
 try{
 const {spawn}=require('node:child_process')
 return new Promise((resolve,reject)=>{
 const src=spawn(process.execPath,[script,...(smoke?samples.map(String):idx===4?[]:[String(a),String(b)])],{cwd:dir,env:{...process.env,RANGE:a+'-'+b,WORLDMV_STILLS:out},stdio:['ignore','pipe','inherit']})
 const dst=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','60','-i','pipe:0',...enc,target],{stdio:['pipe','inherit','inherit']})
 src.stdout.pipe(dst.stdin)
 dst.stdin.on('error',reject)
 for(const p of [src,dst])p.on('error',reject)
 Promise.all([src,dst].map(p=>new Promise(done=>p.on('close',done)))).then(codes=>codes.every(c=>c===0)?resolve(smoke?samples.length:b-a):reject(Error('stage '+idx+' '+codes)))
 }).finally(()=>fs.unlinkSync(script))
 }catch(e){fs.unlinkSync(script);throw e}
}
async function render(){
 if(assemble){const names=Array.from({length:16},(_,i)=>'open-'+i+'.mp4');for(const n of names)verify(path.join(out,n),389);fs.writeFileSync(path.join(out,'opening-list.txt'),names.map(n=>'file '+n).join('\n'));ff('-f','concat','-safe',0,'-i',path.join(out,'opening-list.txt'),'-c:v','copy','-an',file(0));verify(file(0),6224);for(let i=1;i<=3;i++)verify(file(i),ranges[i][1]-ranges[i][0]);}
 if(!assemble)for(const [i,name] of [[1,'rework08-09'],[2,'acts08-10'],[3,'acts11-13']]){
 if(onlyStage!==null&&i!==+onlyStage)continue
 const dir=path.join(P,name),read=n=>fs.readFileSync(path.join(dir,n),'utf8')
 let s=read('film.js')+'\n'
 if(i===1){
 s+='let prev;globalThis.worldLines=require("../../renderer/data/lyrics.json").lines;\n'+read('v0_0.js')+'\n'+read('v1_0.js').replace(/return canvas\.toDataURL[^;]+;/,'return canvas.data();')+`
 ;(async()=>{
 [front,reach,title,prev]=await Promise.all(['front.png','reach.png','title.png','prev.png'].map(x=>loadImage(x)))
 c=canvas.getContext('2d');c.scale(S,S)
 for(let j=6224;j<7539;j++){let buf=frameV2(j),o=0;while(o<buf.length)o+=fs.writeSync(1,buf,o,buf.length-o)}
 })()`
 }else s+=read('run.js')
 if(i===3){
 const a=path.join(out,'3a.mp4'),b=path.join(out,'3b.mp4')
 const n1=await raw(i,dir,s,[8882,9547],a);verify(a,n1)
 const faceless=path.join(P,'final-faceless')
 const corrected=fs.readFileSync(path.join(faceless,'film.js'),'utf8')+'\n'+fs.readFileSync(path.join(faceless,'run.js'),'utf8')
 const n2=await raw(i,faceless,corrected,[9547,10654],b);verify(b,n2)
 fs.writeFileSync(path.join(out,'3-list.txt'),'file 3a.mp4\nfile 3b.mp4\n')
 ff('-f','concat','-safe',0,'-i',path.join(out,'3-list.txt'),'-c:v','copy','-an',file(i));verify(file(i),n1+n2)
 console.log('Corrected stage 3 verified',n1+n2,'frames')
 }else{const count=await raw(i,dir,s);verify(file(i),count);console.log('Stage',i,'verified',count,'frames')}
 }
 if(onlyStage!==null&&+onlyStage!==4){if(![1,2,3].includes(+onlyStage))throw Error('Stage must be 1–4');return}
 // The archive includes the original ten memory stills. Keep their exact bytes.
 if(assemble&&fs.existsSync(file(4)))verify(file(4),1496)
 else{const count=await raw(4,P,fs.readFileSync(path.join(P,'film.js'),'utf8'));verify(file(4),count);console.log('Stage 4 verified',count,'frames')}
 if(smoke||onlyStage!==null){console.log('Selected-stage validation complete');return}
 ending();finish()
}
render().catch(e=>{console.error(e);process.exitCode=1})
