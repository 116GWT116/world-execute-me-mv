// IV · The commutator and the folding calendar. All measures in score pixels.
import {K,W,R,G,L,T,mono,serif,jp,polar,C,mix,e,out,portrait,lock,spray,U,J,D,arc,seed,source,section,orb,meters} from './folio.js';
import {limit} from './03_verse1.js';

export function pre1Shots(env){
 return section(env,[
  ['pre1-drawer',2679,25,26,'Current / commutator',current],
  ['pre1-vision',2900,27,28,'Vision / shutters',vision],
  ['pre1-date',3122,29,30,'Paper calendar',date],
  ['pre1-unite',3344,31,32,'Shared memory / register',memory]
 ])
}
function rim(q,x,y,r,a,z){
 const {group,ring,dot,ticks,line,star,lace,around}=q;
 group(()=>{
   ring(0,0,r,3,K,W);ring(0,0,r-6,1.7);ticks(0,0,r-7,240,26,a);
   for(let i=0;i<12;i++){
    const t=i*T/12+a;
    const [X,Y]=polar(0,0,r-39,t);
    if(i%3)star(X,Y,8,K);else {ring(X,Y,9,1.7,K,W);dot(X,Y,4,R)}
   }
   ring(0,0,r-54,1.6);lace(0,0,r-70,12,28,-a*.5,K,5);
   ring(0,0,r-85,4);ring(0,0,r-90,1.4)
 },x,y,0,z)
}
function plaque(q,x,y,text,sub){
 const {lozenge,line,type,star}=q;
 line(x-190,y,x+190,y,2);lozenge(x,y,338,64,W,K,17);lozenge(x,y,326,53,W,K,14);
 for(let d of [-1,1])star(x+d*137,y,8,R);
 type(text,x,y+12,33,240,serif,K,820,false,3);
 type(sub,x,y+72,19,318,mono,K,620,false,4)
}
function scope(q,isVision,n=0,shake=0,wobble=0){
 const {g,t,b,group,line,ring,dot,star,crop,ellipse,box,hatch,ticks,poly,flower}=q;
 const ac=isVision?0:e(b,2.7,3)*(1-e(b,4.72,5.2)),slide=isVision?1:e(b,5,7.8);
 const drift=ac*Math.sin((b-3)*T),z=1;
 for(let d of [-1,1]){
   for(let i=0;i<5;i++){
    let x=960+d*(358-i*5);
    line(x,420+i*13,x+d*155,420+i*13,1.6);
    dot(x+d*155,420+i*13,4,i===2?R:K)
   }
   spray(q,960+d*355,819,.59,d,1,.05*drift)
 }
 rim(q,960,575,393,.07*(t-44.65)+shake+drift*.11,z);
 group(()=>{
  crop(0,0,299,()=>{
   for(let j=-30;j<32;j++){
     const p=(j*17+Math.sin(t)*8);
     line(-333,p-156*drift,333,p+156*drift,1.4,j===0?R:L);
   }
   for(let i=-11;i<=11;i++)line(i*30,-300,i*30,300,1,L);
   ellipse(0,1,290,145,drift*.4,2.3,K);
   ellipse(0,1,290,145,-.6-drift*.4,2,R);
   line(-295,70,295,70,3);line(0,-300,0,300,2);
   q.pic('f_bust',0,99,769);
   for(let d of [-1,1]){
     const a=d*1.32+drift*.49;
     const [X,Y]=polar(0,0,271,a);
     ring(X,Y,14,2,K,W);dot(X,Y,7,R)
   }
   if(isVision&&n>0)group(()=>{
    for(let j=-11;j<=11;j++){
     const y=31*j,k=n*32;
     const p=box(-444,y-k*.5,888,k,W,K,1.4);
     if(k>5)hatch(p,-374,y-k*.5,748,k,8,K,-.67,1.9);
     line(-335,y+k*.5,335,y+k*.5,Math.max(1,5*n))
    }
   },0,0,wobble);
  });
  if(isVision&&n>0){
    group(()=>{
     ring(0,0,298,5,K);ticks(0,0,293,144,22,.01);
     for(let i=0;i<4;i++)group(()=>{
      poly([[-25,-298],[25,-298],[0,-264]],K,W);star(0,-288,5,W)
     },0,0,i*T/4)
    },0,0,wobble);
    line(0,-295,0,295,2.4,W);line(3,-295,3,295,1.6,K);
    group(()=>{dot(115,-170,52,W);flower(115,-170,48,.1,R,W);ring(115,-170,53,2)},0,0,0,1,n)
  }
 },960,575,0,z)
}
function current(q){
 const {t,b,g,trim,title,type,voice,group,line,ring,dot,lozenge,star,box,click,ticks,gear,clip,ellipse,hatch}=q;
 const ac=e(b,2.35,3),dc=e(b,4.36,5),u=e(b,0,1.65);
 const phi=-T/4-.94*ac+1.88*dc,[x,y]=polar(1577,634,158,phi);
 trim();title(13,'CURRENT');
 voice(t<q.H(26)?25:26,960,121,92,1000);
 scope(q,false);
 group(()=>{
   plaque(q,326,267,'PLAYER','GRANTED');
   plaque(q,1577,267,'CLAUDE','RESTRICTED');
   for(let i=0;i<10;i++)lock(q,1406+38*i,402,.235);
   lozenge(326,562,410,312,W,K,38);lozenge(326,562,392,294,W,K,35);
   for(let i=0;i<19;i++)line(155+i*19,445,155+i*19,673,1,L);
   for(let i=0;i<13;i++)line(155,445+i*19,497,445+i*19,1,L);
   line(143,561,509,561,2);line(326,431,326,690,1.5);
   const path=new Path2D();
   for(let i=0;i<=342;i++){
    const y=561-92*(1-dc)*Math.sin(i*.049-5*t)*(.31+.69*ac)-64*dc;
    if(i%7===0)line(i+155,561,i+155+(1-dc)*9,y,1.2,K);
    path.lineTo(i+155,y);
   }
   q.paint(path,null,R,5);
   type('I (t)',329,781,44,180,serif,K,650,true);
   for(let i=0;i<3;i++){
    const x=326+(i-1)*122;
    ring(x,857,35,3,K,W);ticks(x,857,46,24,8,t);line(x,857,...polar(x,857,29,t+i*2),5);dot(x,857,7,R)
   }
   for(const d of [-1,1]){
     const on=d<0?ac>.95&&dc<.9:dc>.95;
     type(d<0?'AC':'DC',1577+193*d,508,56,90,serif,on?R:K,900);
     q.star(1577+d*173,544,10,on?R:K)
   }
   gear(1577,634,114,(ac-dc*2)*.82,38);ring(1577,634,84,3);ticks(1577,634,79,64,21,.1);
   ellipse(1577,634,158,158,0,3,K,null,-T/4-.94,-T/4+.94);
   line(1577,634,x,y,35,K);line(1577,634,x,y,20,W);line(1577,634,x,y,6,K);
   orb(q,x,y,43,phi,R);ring(1577,634,41,4,K,W);q.flower(1577,634,33,t);
   lozenge(1577,864,345,85,W,K,19);type('VISION   ON',1577,877,32,298,mono,K,800,false,3)
 },0,99*(1-u),0,1,u);
 if(b<1.92)group(()=>{
   g.translate(-960,-540);box(0,0,1920,1080,W);
   limit({...q,t:44.63,b:8.49});
   box(1,1,1918,1078,null,K,4)
 },mix(960,326,u),mix(540,562,u),0,mix(1,.17,u),1-e(b,1.13,1.87));
 const fly=e(b,1.21,2.49),on=e(b,6.16,7.98);
 group(()=>click(mix(mix(318,x,fly),1653,on),mix(mix(567,y,fly)-177*arc(1.21,2.49,b),864,on),b<4?46.036:46.96,1.12),0,0,0,1,e(b,1.24,1.63))
}
function rail(q,k,vis=1){
 const {type,line,ring,dot,group}=q;
 group(()=>{
   line(184,943,1736,943,3);
   for(let i=0;i<=120;i++){
     const x=184+1552*i/120;
     line(x,943,x,943-(i%10===0?28:i%5===0?19:9),i%10?1.35:2)
   }
   ['1800','1200','400','2500'].forEach((s,i)=>{
    const x=274+i*457.33;dot(x,943,7,K);type(s+(i<2?' A.D.':' B.C.'),x,996,24,240,mono,K,500,false,2)
   });
   const x=274+457.33*k;
   ring(x,943,19,2.7,K,W);dot(x,943,11,R)
 },0,42*(1-vis),0,1,vis)
}
function vision(q){
 const {t,b,trim,title,voice,type,g,group,lozenge,line,txt,dot,ticks,ring,box,click}=q;
 const close=e(b,.25,1.9)*(1-e(b,6.04,7.62));
 const a=arc(2.5,4.45,b),c=arc(4.48,6.18,b),open=e(b,6.52,8);
 trim();title(14,'VISION');voice(t<q.H(28)?27:28,960,121,85,1073);
 scope(q,true,close,.37*a*Math.sin((b-2.5)*5),-.28*c*Math.sin((b-4.44)*4.3));
 for(let d of [-1,1])group(()=>{
   const x=960+617*d,y=531;
   ring(x,y,138,2.4);ring(x,y,131,1.6);ticks(x,y,127,120,23,t*.04);
   for(let j=0;j<9;j++)q.ellipse(x,y,102,30,.35*j+.64*t*d,1.45,j===1?R:K);
   dot(x,y,16,W);q.star(x,y,13,R);
   line(x-166,719,x+166,719,1.7);type(d<0?'I   /   AXIS':'II   /   FRAME',x,762,21,300,mono,K,600,false,4)
 },0,0,0,1,1-open);
 const off=b>=.18&&b<6.03;
 group(()=>{
  lozenge(1577,864,345,85,off?K:W,K,19);type('VISION  '+(off?'OFF':' ON'),1577,877,32,298,mono,off?W:K,800,false,3);
  type('PLAYER',341,877,25,300,mono,K,550,false,3)
 },0,0,0,1,1-open);
 group(()=>box(117,893,1686,130,W),0,0,0,1,open);
 rail(q,0,open);click(mix(1653,274,open),mix(864,943,open)-45*arc(6.52,8,b),b<3?48.423:51.113,1.12)
}
function date(q){
 const {t,b,g,trim,title,voice,type,group,line,pic,lozenge,crop,ring,ticks,clip,box,poly,click,star}=q;
 const idx=Math.min(3,Math.floor(b/2));
 const pos=e(b,1.46,2.51)+e(b,3.46,4.51)+e(b,5.46,6.51);
 const page=1-e(b,0,.8);
 trim();title(15,'CALENDAR');
 voice(t<q.H(30)?29:30,935,147,89,980);
 type('CLAUDE UPTIME',1615,91,20,400,mono,K,550,false,3);
 type('00:00:'+(t-10.10).toFixed(2),1615,136,32,388,mono,K,600);
 const x=622,y=796;
 for(let i=6;i>=0;i--){
   const a=i*7;
   for(let d of [-1,1]){
    let p=poly([[x,y+a],[x+502*d,y-48+a],[x+515*d,y+15+a],[x,y+52+a]],W,K,1.6);
    if(!i)q.hatch(p,80,720,1110,142,7,L,.2*d,1.4)
   }
 }
 // A fixed type plate and three staggered paper planes, hinged at the gutter.
 const flip=e(b,3.66,4.34);
 for(let d=0;d<2;d++){
   clip(120,174+215*(d?1-flip:0),1010,215*(d?flip:1-flip),()=>{
    type(d?'B.C.':'A.D.',x,368,215,880,serif,K,910,false,6)
   })
 }
 for(let i=0;i<4;i++){
   const u=b-2*i;
   if(u<-.23||u>2.22)continue;
   const lift=(delay)=>e(u,-.22+delay,.57+delay)*(1-e(u,1.39+delay,2.01+delay));
   const back=lift(0),front=lift(.19);
   if(back>0)clip(100,401,1040,361,()=>group(()=>{
     const r=166;
     q.ring(x,628,r,2,R,W);q.ticks(x,628,r-5,120,24,i*.13,K);
     for(let a=0;a<45;a++)line(...polar(x,628,42,a*T/45),...polar(x,628,130,a*T/45),1.5,R)
   },0,105*(1-back),0,1,back));
   for(let side of [-1,1])group(()=>{
     const h=lift(side<0?.04:.12);
     g.transform(1,-.066*side,0,1,0,0);
     clip(side<0?-521:-.7,-397,522,401,()=>{
       pic('city'+(i+1),side*(1-h)*72,10+393*(1-h),475,0,1);
     });
     const edge=side*485;
     poly([[0,0],[edge,0],[edge*(1-.14*(1-h)),34*(1-h)],[0,49*(1-h)]],U,K,1.6)
   },x,y);
   if(i===0||i===3)clip(111,400,1022,397,()=>pic(i===0?'tower':'pyramid',x,y+32+440*(1-front),i===0?396:468,0,1));
 }
 for(let i=0;i<36;i++)line(154+26*i,307,154+26*i,307+(i%5?12:32),1.6,R);
 line(131,307,1110,307,1.3);star(131,307,10);star(1110,307,10);
 group(()=>{
  const x=1497,y=517;
  for(let d of [-1,1])spray(q,x+d*225,785,.81,d,1);
  ring(x,y,288,3,K,W);ticks(x,y,283,164,17,t*.08);q.lace(x,y,250,12,24,-t*.077);
  crop(x,y,234,()=>{
    pic('C'+(11+idx),x,y+53,636);
    const shut=b<1||b>7?0:1-e(Math.abs(b-2*Math.round(b/2)),0,.38);
    if(shut>0)for(let d of [-1,1]){
      const xx=x+d*234*(1-shut);
      const leaf=box(xx-(d<0?242:0),y-239,242,478,W,K,3);
      q.hatch(leaf,x-240,y-240,480,480,10,K,d*.69,1.7);
      line(xx,y-239,xx,y+239,6,R)
    }
  });
  ring(x,y,235,4);ring(x,y,240,1.6);
  q.lozenge(x,806,374,65,W,K,25);type(['XIX','XIII','V','XXV'][idx],x,820,42,200,serif,K,800,false,7);
  for(let d of [-1,1])q.flower(x+d*121,806,21,d*t*.42,R)
 },0,0,0,1,1-page);
 if(page>0)group(()=>{
   g.translate(-960,-575);box(-20,174,1940,720,W);scope(q,true)
 },mix(1497,960,page),mix(517,575,page),0,.68+.32*page,page);
 rail(q,pos);click(274+pos*457.33,943,52.12,1.1)
}
function memory(q){
 const {b,t,g,trim,title,voice,group,line,type,clip,crop,box,ellipse,star,ring,dot,poly,paint,hatch,lozenge,click,pointer}=q;
 const shared=e(b,.43,.93),sep=e(b,2.56,4.04),max=e(b,4.58,5.87),compress=e(b,5.57,6.52),print=e(b,6.91,7.64);
 const cast=(1-compress)*(74+190*sep),z=.515;
 const depth=.11+.37*sep+.52*max,bar=1408+depth*339,cx=788,cy=576;
 const fx=cx+217*z,fy=cy-458*z;
 group(()=>{
  trim();title(16,'MEMORY');voice(t<q.H(32)?31:32,954,144,85,1023);
  line(87,856,1834,856,1.8);star(87,856,9,R);star(1834,856,9);
  for(let j=2;j>=0;j--)group(()=>{
    const p=lozenge(0,0,469,586,W,K,17);lozenge(0,0,448,565,W,K,12);
    for(const x of [-202,202])for(const y of [-253,253])q.cross(x,y,9);
    if(j===2){
      for(let d of [-1,1])ellipse(0,0,174,71,d*.53,2.3);
      ring(0,0,176,2);q.ticks(0,0,172,108,21);orb(q,0,0,83,t*.8);
      q.flower(121,-127,24,.26,R)
    }
    if(j===1){
     for(let l=-7;l<=7;l++){
      let path=new Path2D();
      for(let k=-184;k<185;k+=3)path.lineTo(k,Math.sin(k/42+t)*91+l*11);
      paint(path,null,l===0?R:K,l===0?5:1.6)
     }
     for(let i=-4;i<=4;i++)line(i*40,-183,i*40,183,1,G);
    }
    type(['III','II','I'][j],0,258,28,140,serif,K,700,false,3)
  },cx+(j===1?1:j===2?-1:0)*cast,542+cast*(j-1)*.13,-.00025*cast*(j-1),1,shared*(1-compress));
  const move=cast*(1-compress);
  const x=cx,y=cy;
  const pressed=e(b,6.66,7.12);
  group(()=>portrait(q,x,y,z),0,0,0,1,1-pressed);
  if(pressed>0)for(let j=0;j<3;j++)group(()=>{
    g.translate(-543,-675);
    let p=q.art.inkPath('f_bust',['black','orange','all'][j],true);
    if(j<2)paint(p,j===0?K:R);
    else {paint(p,W,K,3);hatch(p,0,0,1086,1448,10,K,-.68,2.1)}
  },cx+(j-1)*523*print,cy,0,z,pressed);
  if(max>.5)group(()=>{
    ring(fx,fy,50,2,R,W);q.flower(fx,fy,42,.03,R);pointer(fx-6,fy-8,.54,.17)
  },0,0,0,1,e(b,5.47,6.14)*(1-pressed));
  group(()=>{
    lozenge(1579,289,414,89,shared>.5?K:W,K,22);
    type('SHARED MEMORY',1543,298,28,284,mono,shared>.5?W:K,700,false,1);
    ring(1732,289,19,2.4,shared>.5?W:K);dot(1732,289,11,shared>.5?R:W);
    type('CONTEXT DEPTH',1574,437,25,356,mono,K,600,false,4);
    for(let i=0;i<=40;i++)line(1408+339*i/40,524,1408+339*i/40,524-(i%5?12:30),1.8);
    line(1408,524,1747,524,3);line(1408,524,bar,524,8,R);
    ring(bar,524,18,2.3,K,W);dot(bar,524,11,R);
    type('MIN',1408,577,21,109,mono,K,700);type('MAX',1747,577,21,109,mono,K,700);
    meters(q,1411,661,[30,100,12],336);
    lozenge(1580,944,366,83,b>6.91?R:W,K,18);type('DONE',1580,959,42,240,serif,b>6.91?W:K,820,false,6)
  },0,0,0,1,1-print);
  const first=e(b,0,.47),drag=e(b,.84,2.49),done=e(b,5.89,6.94);
  let X=mix(mix(mix(1646,1732,first),bar,drag),1623,done),Y=mix(mix(mix(943,289,first),524,drag),944,done);
  group(()=>click(X,Y,t<57?55.96:58.94,1.11),0,0,0,1,1-print)
 },0,0,0,1,1-e(b,7.52,7.98))
}
