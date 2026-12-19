// Optional local driver for computers where Playwright cannot start Edge.
// Serve a temporary entry point. The repository's original main.js, frame socket,
// WebGL2 engine, backpressure and FFmpeg output are used unchanged.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn} from 'node:child_process';
export async function edgeBatch(server,url,{W,H,FPS,firstFrame,lastFrame,times,getCount}){
  const exe=process.env.MV_EDGE || path.join(process.env['ProgramFiles(x86)'],'Microsoft/Edge/Application/msedge.exe');
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'WorldMV-'));
  const [serve]=server.listeners('request');
  const boot = `<!doctype html><html lang="ja"><body><canvas id="view"></canvas><img src="/__hold">
  <script type="module">
  let error='';
  console.error=(...args)=>{error=args.join(' ').slice(0,300)};
  try {
    await import('/src/main.js');
    if(error) throw new Error(error);
    await fetch('/__log',{method:'POST',body:__mv.renderer});
    const samples=${JSON.stringify(times)};
    if(samples) await __mv.exportTimes(samples);
    else await __mv.exportRange(${firstFrame},${lastFrame},${FPS});
    if(error) throw new Error(error);
    await fetch('/__complete',{method:'POST',body:'ok'});
  } catch(e){ await fetch('/__complete',{method:'POST',body:'ERROR '+e.stack}); }
  </script></body></html>`;
  let hold,result='',proc,timer;
  server.removeListener('request',serve);
  server.on('request',(req,res)=>{
    if(req.url.startsWith('/__batch?'))return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(boot);
    if(req.url==='/__hold'){hold=res;return}
    if(req.url==='/__complete'||req.url==='/__log'){
      let msg='';req.on('data',d=>{if(msg.length<2000)msg+=d});
      req.on('end',()=>{console.log('[batch]',msg);res.end();
        if(req.url==='/__complete'){result=msg;hold?.writeHead(204).end();}
      });return;
    }
    serve(req,res);
  });
  try{
    const target=url.replace('localhost','127.0.0.1')+'/__batch?mode=export&w='+W+'&h='+H;
    let last=0,since=Date.now();
    await new Promise((ok,fail)=>{
      proc=spawn(exe,['--headless=new','--no-first-run','--disable-background-networking','--user-data-dir='+profile,'--dump-dom',target],{windowsHide:true,stdio:['pipe','pipe','pipe']});
      proc.stdin.end();proc.stdout.resume();proc.stderr.resume();
      proc.once('error',fail);proc.once('exit',ok);
      timer=setInterval(()=>{
        const n=getCount();
        if(n!==last){last=n;since=Date.now();console.log(n,'/',times?.length??(lastFrame-firstFrame))}
        if(Date.now()-since>45000){proc.kill();fail(Error('Edge stopped at '+n))}
      },5000)
    });
    if(result!=='ok'||getCount()!==(times?.length??(lastFrame-firstFrame)))throw Error('Incomplete Edge export: '+result);
  }finally{
    clearInterval(timer);
    if(path.dirname(profile)===path.resolve(os.tmpdir()) && path.basename(profile).startsWith('WorldMV-')){
      try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3})}catch{console.warn('Temporary profile busy:',profile)}
    }
  }
}
