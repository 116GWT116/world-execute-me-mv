// Time-indexed engraving tools for the 1080p Galgame plates.
import {kit,K,W,R,G,L,T,mono,serif,jp,polar,C,mix,ease as e,out} from '../components/engrave.js';
import {portrait,lock,spray} from './meeting-plates.js';
export {K,W,R,G,L,T,mono,serif,jp,polar,C,mix,e,out,portrait,lock,spray};
export const U='#ffebce',J='"Yu Gothic","MS Gothic",sans-serif',D='#241b17';
export const span=(x,y,t)=>Math.max(x,Math.min(t,y));
export const arc=(a,b,x)=>Math.sin(Math.PI*e(x,a,b));
export const seed=n=>{let r=Math.sin(n*903.323+5.11)*16213.132;return r-Math.floor(r)};
const plates={};
if(typeof document!=='undefined'){
  const files=['C02','C06_0','C06_1','C06_2','C09','C10','C11','C12','C13','C14','city1','city2','city3','city4','tower','pyramid','f_bust','f_profile'];
  await Promise.all(files.map(async key=>{
    const im=new Image();
    im.src=new URL('../../assets/'+(key.startsWith('f_')?'character/':'folio/')+key+'.png',import.meta.url).href;
    await im.decode();plates[key]=im
  }))
}
export const source=k=>plates[k];
export function section(env,defs){
 const {features:F,lyrics,art}=env;
 return defs.map(([id,frame,i,j,layout,paint])=>({
   id,at:frame/60,lines:[i-1,j-1],layout,moment:layout,palette:'off',state:'ink / orange',hud:0,enter:{type:'cut'},
   render(ctx,t,f,u){
     Object.assign(ctx.fx,{glow:0,aberration:0,zoom:1,hud:0,bright:1,vignette:0,scan:0,grain:0});
     const g=ctx.g,k=kit(g),{group,txt,box,line,star,ring,dot,poly,pointer}=k;
     g.save();g.fillStyle=W;g.fillRect(0,0,1920,1080);g.lineJoin='round';
     const clip=(x,y,w,h,fn)=>group(()=>{g.beginPath();g.rect(x,y,w,h);g.clip();fn()});
     const crop=(x,y,r,fn)=>group(()=>{g.beginPath();g.arc(x,y,r,0,T);g.clip();fn()});
     function pic(key,x,y,h,rot=0,anchor=.5){
       const im=plates[key],w=h*im.width/im.height;
       group(()=>{g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,-w/2,-anchor*h,w,h)},x,y,rot)
     }
     function type(s,x,y,size,maxW,face=serif,c=K,weight=800,it=false,sp=0,align='center'){
       if(!s)return;
       g.font=(it?'italic ':'')+weight+' '+size+'px '+face;g.letterSpacing=sp+'px';
       const w=g.measureText(s).width;
       group(()=>{g.scale(Math.min(1,maxW/Math.max(1,w)),1);txt(s,0,0,size,face,c,align,weight,sp,it)},x,y)
     }
     const lit=i=>lyrics.lines[i-1].text.trim();
     function voice(i,x=960,y=148,size=92,w=1480,align='center'){
       const enter=out(t,lyrics.start(i-1)-.035,lyrics.start(i-1)+.13);
       group(()=>type(lit(i),x,y,size,w,serif,K,600,true,-1,align),0,9*(1-enter),0,1,.24+.76*enter)
     }
     function title(n,label){
       txt(String(n).padStart(2,'0'),85,92,35,serif,K,'left',900);
       line(145,79,228,79,1.6);star(233,79,6,R);
       txt(label,251,86,18,mono,K,'left',600,2);
     }
     function trim(spread=0){
       for(let d of [-1,1])for(let h of [-1,1]){
         const x=960+d*907,y=540+h*494;
         line(x,y,x-d*(81+spread),y,1.7);line(x,y,x,y-h*52,1.7);
         star(x,y,9,K);dot(x-13*d,y-13*h,2.5,R)
       }
     }
     function click(x,y,at,z=1,rot=-.11){
       const u=out(t,at,at+.31);
       if(u>0&&u<1)group(()=>{ring(x,y,z*(13+65*u),2.3,R);k.ticks(x,y,z*(18+67*u),36,17,.2,K)},0,0,0,1,1-u);
       pointer(x,y,z*(1-.19*arc(at-.075,at+.095,t)),rot)
     }
     function ellipse(x,y,rx,ry,ang=0,lw=2,c=K,fill=null,start=0,end=T){
       const p=new Path2D();p.ellipse(x,y,Math.max(.001,rx),Math.max(.001,ry),ang,start,end);k.paint(p,fill,c,lw)
     }
     function lozenge(x,y,w,h,c=W,border=K,notch=10){
       const a=w/2,b=h/2,d=notch;
       return poly([[x-a+d,y-b],[x+a-d,y-b],[x+a,y-b+d],[x+a,y+b-d],[x+a-d,y+b],[x-a+d,y+b],[x-a,y+b-d],[x-a,y-b+d]],c,border,2.3)
     }
     const q={...k,ctx,g,t,f,u,art,P:F.period,H:i=>lyrics.start(i-1),B:i=>F.beatTime(i),b:u.since/F.period,
       lit,voice,pic,click,trim,clip,crop,type,title,ellipse,lozenge};
     try{paint(q)}finally{g.restore()}
   }
 }))
}
// Latitude hatching and a sharply lit brass rim. No global paper overlay.
export function orb(q,x,y,r,phase=0,fill=W){
 const {dot,ring,line,group,crop,ellipse,g}=q;
 dot(x,y,r,fill);
 crop(x,y,r,()=>{
   for(let j=-18;j<=18;j++){
     const v=j*r/18,h=Math.sqrt(Math.max(0,r*r-v*v));
     line(x-h,y+v,x-h+(.56-.24*Math.cos(j*.11+phase))*h,y+v,Math.max(1.2,r*.027),K)
   }
   for(let j=-3;j<=3;j++)ellipse(x,y,Math.max(.01,Math.abs(Math.sin(phase+j*.44)))*r,r,-.39,1.1,G);
 });
 ring(x,y,r,2.6,K)
}
export function meters(q,x,y,values,w=301){
 const {line,txt,box}=q;
 ['AFFECTION','TRUST','DEPENDENCY'].forEach((s,i)=>{
   const yy=y+58*i,p=values[i];
   txt(s,x,yy,18,mono,K,'left',600,1);
   txt(Math.round(p)+'%',x+w,yy,20,mono,K,'right',700);
   line(x,yy+12,x+w,yy+12,1.2,G);
   box(x,yy+9,w*p/100,6,R);
   for(let j=1;j<10;j++)line(x+w*j/10,yy+8,x+w*j/10,yy+16,1.4,W)
 })
}
