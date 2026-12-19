// V · First chorus. The four engraving masters have independent, absolute-time entries.
// All positions are in a logical 1920 x 1080 score. The loop listing comes from the score.
import {K,W,R,G,L,T,mono,serif,jp,polar,C,mix,e,out,portrait,lock,spray,U,J,D,arc,seed,source,section,orb,meters} from './folio.js';
import {LOOP} from './loop.js';
export function chorusShots(env){
 return section(env,[
  ['c1-give',3565,33,34,'The first impression',give],
  ['c1-kw1',3718,35,35,'Nervous system',stimulations],
  ['c1-only',3759,36,37,'Save slots',only],
  ['c1-kw2',3925,38,38,'Feedback',satisfaction],
  ['c1-happy',3980,39,40,'Dialogue / the brooch',happy],
  ['c1-kw3',4160,41,41,'The seventh line',execution],
  ['c1-trap',4202,42,43,'The gilded cage',trap],
  ['c1-kw4',4396,44,44,'A world in a frame',simulation]
 ])
}
function paper(q,x,y,w,h,s,player=false,hit=false,size=47){
 const {lozenge,line,type,flower,dot,group,star}=q;
 const f=hit?R:W,c=hit?W:K;
 group(()=>{
  lozenge(5,7,w,h,K,K,21);lozenge(0,0,w,h,f,K,21);lozenge(0,0,w-16,h-16,f,c,17);
  for(const d of [-1,1]){
   flower(d*(w/2-55),0,23,d*.2,hit?W:R,f);
   for(const a of [-1,1])star(d*(w/2-22),a*(h/2-22),6,c)
  }
  lozenge(0,-h*.5,207,43,player?K:W,K,19);
  type(player?'PLAYER':'CLAUDE',0,8-h*.5,22,187,mono,player?W:K,650,false,4);
  type(s,0,size*.36+4,size,w-180,jp,c,720,false,1)
 },x,y)
}
function drum(q,x,y,w,t,z=1){
 const {group,line,box,ring,dot,gear,ticks,flower,clip}=q;
 group(()=>{
  box(-w/2,-32,w,64,K,K,3);
  clip(-w/2,-29,w,58,()=>{
   for(let i=0;i<14;i++){
    let y=31*Math.sin(t*3+i*T/14);
    line(-w/2,y,w/2,y,1.35,W)
   }
  });
  for(let d of [-1,1]){
   let x=w*d/2;
   gear(x,0,72,t*1.7,26);flower(x,0,56,-t*1.3);dot(x,0,8,R);
   ring(x-d*97,0,32,3,K,W);ticks(x-d*97,0,28,26,6,t);dot(x-d*97,0,12,K)
  }
 },x,y,0,z)
}
function give(q){
 const {t,b,voice,title,trim,group,line,ring,pic,box,star,click,clip,dot,paint}=q;
 const v=e(b,0,.89),a=e(b,.38,1.48),n=b<2.45?0:b<3.97?1:2;
 const cues=[60.27,60.985,61.69],dt=t-cues[n];
 const x=1324;
 trim();title(17,'IMPRESSION');voice(t<q.H(34)?33:34,960,134,84,1200);
 group(()=>{
   for(let d of [-1,1])spray(q,471+d*229,893,1.14,d,out(b,.15,1.87));
   ring(471,571,310,2,K,W);q.lace(471,571,282,20,34,t*.06,K,5);
   q.ticks(471,571,274,132,22,t*.12);
   pic('C09',477,601,696,0);
   line(137,949,812,949,1.8);star(137,949,11);star(812,949,11)
 },0,0,0,1,v);
 const y=223,ty=463,py=752;
 clip(825,y,995,824*v,()=>{
  group(()=>{
   for(let d of [-1,1]){
    line(x+387*d,212,x+387*d,940,2);line(x+401*d,212,x+401*d,940,1.3);
    for(let i=0;i<30;i++)dot(x+d*394,242+23*i,3.2);
    q.flower(x+d*340,914,41,t*.5)
   }
   paper(q,x,ty,724,171,['聞こえる？','もっと？','もう一度？'][n],false,false,58);
   line(x,ty+89,x,py-62,2);q.star(x,611,13,R);
   paper(q,x,py,584,141,['うん。','もっと。','お願い。'][n],true,dt>=0&&dt<.22,52);
   line(x-285,914,x+285,914,2);for(let j=-1;j<=1;j++)ring(x+64*j,914,12,1.8,K,j+1===n?R:W)
  },0,-130*(1-v))
 });
 drum(q,x,y+19,866,t);
 const px=x+112+14*Math.sin(b*2.89);
 if(dt>0){
  const u=out(dt,0,.44),h=new Path2D('M1450 784 C1198 850 1077 621 932 638 S626 754 415 666');
  group(()=>{
   q.g.setLineDash([77,1290]);q.g.lineDashOffset=-1100*u;paint(h,null,R,10);q.g.setLineDash([]);
   q.star(427,676,42*e(u,.73,.99),R)
  },0,0,0,1,1-e(dt,.35,.51))
 }
 group(()=>click(px+227*(1-a),py+8+147*(1-a),cues[n],1.24),0,0,0,1,a)
}
// One ink texture is shared by the glyphs. Motion is restricted to the advancing printing edge.
const inks={};
function matrix(q,binary,color){
 let key=String(binary)+color;
 if(!inks[key]){
  const p=document.createElement('canvas');p.width=400;p.height=160;
  const g=p.getContext('2d');g.fillStyle=color;g.fillRect(0,0,400,160);
  g.fillStyle=W;g.strokeStyle=W;
  if(binary){
   g.font='bold 13px '+mono;
   for(let i=0;i<10;i++)g.fillText(i%2?'0110 && 0101 > 1010 || 1010 != 1001 0101 0011 0110':'1010 0101 >> 0111 0001 != 1010 && 0010 0101 1001 00',0,13+16*i);
  }else{
   for(let i=-160;i<400;i+=10){g.beginPath();g.moveTo(i,160);g.lineTo(i+160,0);g.stroke()}
   for(let y=0;y<=160;y+=40){
    g.beginPath();for(let x=0;x<=400;x++)g.lineTo(x,y+9*Math.sin(x*T/80)*Math.sin(T*x/400));g.lineWidth=2;g.stroke()
   }
  }
  inks[key]=p
 }
 return q.g.createPattern(inks[key],'repeat')
}
function word(q,s,y,size,width,k,binary=false){
 const {g,group,line,clip,star}=q;
 group(()=>{
   g.letterSpacing='-3px';g.font='900 '+size+'px '+serif;g.textAlign='center';g.textBaseline='alphabetic';
   const m=g.measureText(s),h=m.actualBoundingBoxAscent,z=width/m.width;
   line(-width/2,y-h-31,width/2,y-h-31,2);line(-width/2,y+29,width/2,y+29,2);
   for(let d of [-1,1]){star(d*width/2,y-h-31,12,R);star(d*width/2,y+29,12,R)}
   function layer(color){
    group(()=>{
      g.scale(z,1);
      g.lineWidth=5;g.strokeStyle=color;g.strokeText(s,0,y);
      g.fillStyle=matrix(q,binary,color);g.fillText(s,0,y)
    })
   }
   layer(K);
   if(k>0)clip(-width/2-8,y-h-23,(width+16)*k,h+44,()=>layer(R));
   if(k>0&&k<1){
    const x=(k-.5)*width;
    line(x,y-h-34,x,y+33,5,R);q.poly([[x,y-h-19],[x+13,y-h-44],[x-13,y-h-44]],R,null)
   }
 },960,0)
}
function axon(q,x,y,r,a,d,u,seedN=0){
 if(d<=0||u<0)return;
 const {line,dot,ring}=q,[X,Y]=polar(x,y,r,a),c=u>1?R:K;
 line(x,y,X,Y,Math.max(1.8,d*1.64),W);line(x,y,X,Y,Math.max(1.2,d*1.21),c);
 if(d===1||d===4){ring(X,Y,d===4?7:3.5,1.6,c,W);dot(X,Y,2,c)}
 axon(q,X,Y,r*.72,a+.21+.35*seed(seedN+1),d-1,u>.97?Math.max(.5,u-.92):u,seedN+15);
 axon(q,X,Y,r*.76,a-.37-.28*seed(seedN+3),d-1,u>.97?Math.max(.5,u-.92):u,seedN+4)
}
function anatomy(q,u,age){
 const {pic,line,group,clip,ring,dot,type,star}=q;
 const x=960,y=415;
 ring(x,y,301,2);q.ticks(x,y,296,152,17,-.09*age);
 for(let i=0;i<3;i++)q.ellipse(x,y,268-i*10,209-i*11,-.49,1.5,L);
 clip(76,64,1752,661,()=>pic('f_profile',978,511,844));
 for(let j=0;j<8;j++)axon(q,908,351,87,j*.75-.35,5,.7+5.4*u,j*71+7);
 for(let d of [-1,1])for(let i=0;i<3;i++){
  const X=x+d*(313+i*48),Y=217+i*152,H=Y+(i-1)*61;
  group(()=>{
   q.poly([[x+d*(83+21*i),Y+43],[X,Y],[X+d*58,H],[x+d*749,H]],null,K,2,false);
   ring(x+d*(83+21*i),Y+43,9,2,K,W);dot(x+d*(83+21*i),Y+43,5,R);
   star(x+d*749,H,12,K);
   type((d<0?['I   /   DENDRITE','II   /   AXON','III   /   NERVE']:['IV   /   SYNAPSE','V   /   CORTEX','VI   /   IMPULSE'])[i],x+d*596,H-18,21,288,mono,K,610,false,2);
   for(let k=0;k<80;k++){
    let v=5+26*Math.sin(k*.19+age*5)**6;
    line(x+d*(463+k*3.5),H+14,x+d*(463+k*3.5),H+14+v,1.6,k/80<u?R:K)
   }
  },d*49*(1-age),0)
 }
}
export function stimulations(q){
 const {t,b,title,trim,click,dot}=q;
 const u=e(t,62.19,62.59),v=out(t,3718/60,62.19);
 trim();title(18,'NERVES');anatomy(q,u,v);
 word(q,'STIMULATIONS',956,263,1689,u);
 dot(844,332,10,R);click(844-330*(1-v),332+81*(1-v),62.19,1.3)
}
function heart(q,x,y,z,fill=R){
 q.group(()=>q.paint(new Path2D('M0 71 C-18 52 -92 5 -92 -38 C-92 -86 -30 -100 0 -52 C30 -100 92 -86 92 -38 C92 5 18 52 0 71Z'),fill,K,5),x,y,0,z)
}
function only(q){
 const {t,b,g,voice,group,pic,ring,trim,title,line,clip,box,lozenge,type,click,flower,dot}=q;
 const enter=e(b,0,1.34),k=e(b,3.83,4.99),press=out(b,4.98,5.58);
 trim();title(19,'SAVE DATA');
 voice(t<q.H(37)?36:37,960,183,95,1248);
 const list=[['f_profile',.652,.182,608,11],['C02',.685,.168,462,26],['C06_1',.61,.103,546,34],['C10',.774,.263,518,52],['f_bust',.7,.15,692,59]];
 const select=e(b,.48,5.06)*4;
 for(let i=0;i<5;i++)group(()=>{
   const [id,u,v,h,time]=list[i],chosen=Math.abs(select-i)<.51;
   const x=268+i*346;
   const phase=i*T/5;
   const fx=49,fy=-136;
   const height=i===2?700:h;
   group(()=>{
    lozenge(7,8,308,559,K,K,18);lozenge(0,0,308,559,W,K,18);
    lozenge(0,0,290,539,W,chosen?R:K,16);
    type('SAVE   0'+(i+1),0,-222,24,224,mono,K,680,false,3);
    line(-145,-201,145,-201,1.8);line(-145,187,145,187,1.8);
    clip(-143,-198,286,383,()=>{
      for(let j=-7;j<8;j++)line(j*22,-200,j*22,188,1.3,L);
      const S=source(id);
      pic(id,fx+(.5-u)*height*S.width/S.height,fy+(.5-v)*height,height);
      ring(fx,fy,29,1.6,K,W);flower(fx,fy,26,phase*.17,K,W);dot(fx,fy,6,R)
    });
    type('00:'+String(time).padStart(2,'0'),0,235,23,213,mono,G,580,false,3);
    if(i===4&&press>0)group(()=>{ring(0,0,92,3,K,W);q.ticks(0,0,88,54,11,.1);heart(q,0,5,.68)},0,114,0,press)
   },x,580);
   // A fine indexing needle finds each registered flower.
   const trace=e(b,.8+i*.85,1.56+i*.85);
   if(trace>0){
    line(x-136,268,x-136+trace*272,268,2.4,chosen?R:K);
    q.star(x+49,268,10,chosen?R:K);
    for(let l=0;l<19;l++)line(x-126+l*14,276,x-126+l*14,l%3?283:290,1.4);
    if(k>0)group(()=>{ring(x+49,444,41,2.2,R);q.ticks(x+49,444,48,24,10,.23)},0,0,0,1,k)
   }
 },0,0,0,1,e(b,.34+i*.104,1.19+i*.109));
 if(enter<1)group(()=>{
    g.translate(-960,-441);anatomy(q,1,1)
 },mix(960,268,enter),mix(412,547,enter),0,1-.79*enter,1-e(b,.12,1.06));
 line(174,943,1746,943,1.5);for(let i=0;i<5;i++)q.star(268+346*i,943,10,Math.abs(i-select)<.5?R:K);
 click(mix(844,268+346*select,enter),mix(334,698+101*Math.sin(select*T/4),enter),65.42,1.14)
}
function spindle(q,x,y,r,angle,f=K){
 const {ring,gear,group,line,dot,flower}=q;
 gear(x,y,r,angle,26,f);
 for(let j=0;j<7;j++){
  let a=j*T/7+angle;
  line(...polar(x,y,r*.22,a),...polar(x,y,r*.81,a),r*.122,K);
  dot(...polar(x,y,r*.66,a+.43),r*.053,f)
 }
 ring(x,y,r*.32,3,K,W);flower(x,y,r*.28,-angle,f);dot(x,y,r*.064,K)
}
function pipe(q,s,w,k=0){
 const p=new Path2D(s);
 q.paint(p,null,K,w+7);q.paint(p,null,W,w);q.paint(p,null,K,2);
 if(k>0)q.group(()=>{q.g.setLineDash([1050*k,1270]);q.paint(p,null,R,w*.59)})
}
export function satisfaction(q){
 const {t,g,trim,title,group,star,line,ring,around,ticks,clip,paint,dot,lozenge,type,click}=q;
 const move=out(t,3925/60,65.65),k=e(t,65.88,66.25),pulse=arc(65.85,66.14,t);
 trim();title(20,'FEEDBACK');
 for(let d of [-1,1])group(()=>{
  const x=960+d*715;
  for(let i=0;i<3;i++){
   const y=433+57*i;
   pipe(q,'M'+(960+200*d)+' '+y+' H'+x+' q'+38*d+' 0 '+38*d+' '+(-60+i*60),14,k)
  }
  ring(x,529,163,3,K,W);ring(x,529,155,2);ticks(x,529,150,120,22,t*d*.22);
  q.lace(x,529,101,29,9,t*.27*d,K,8);spindle(q,x,529,79,t*d*1.47,k>.41?R:K);
  for(let s of [-1,1])spray(q,x+s*92,865,.47,s,1);
  q.flower(x,813,41,t*.61,R);
  const wave=new Path2D();
  for(let j=0;j<320;j++){
    const u=(j-160)/20;
    const beat=10*Math.exp(-((u+2)**2))-58*Math.exp(-((u+.26)**2)*7)+36*Math.exp(-((u-.39)**2)*6)-18*Math.exp(-((u-2)**2));
    wave.lineTo(x-160+j,926+beat)
  }
  q.paint(wave,null,K,2);
  clip(x-160,850,320*k,140,()=>q.paint(wave,null,R,5));line(x,218,x,365,2);star(x,215,16,R)
 },0,0,0,1,move);
 group(()=>{
   ring(0,0,432,3,K,W);ring(0,0,424,1.7);ticks(0,0,419,210,23,-t*.14);
   q.lace(0,0,374,18,32,t*.06,K,6);ring(0,0,350,4);
   for(let d of [-1,1])q.ellipse(0,0,493,493,0,101,W,null,(d===1?0:Math.PI)-.34,(d===1?0:Math.PI)+.34);
   around('SATISFACTION',0,0,454,-T/4,93,2.94,K,serif,915);
   for(let d of [-1,1]){
    pipe(q,'M0 -39 V-180 Q0 -248 '+d*93+' -248 H'+d*157+' V-142',32,k);
    pipe(q,'M'+d*65+' 70 Q'+d*201+' 181 '+d*254+' -22 V-103',18,k)
   }
   const h=new Path2D('M0 244 C-39 185 -260 88 -260 -60 C-260 -210 -95 -232 0 -117 C95 -232 260 -210 260 -60 C260 88 39 185 0 244Z');
   paint(h,W,K,10);
   group(()=>{
     g.clip(h);q.hatch(h,-270,-235,540,499,9,G,-.6,1.4);
     const m=new Path2D();
     m.moveTo(-290,289);for(let x=-290;x<=290;x+=5)m.lineTo(x,257-k*495+14*Math.sin(x*.03+t*17));m.lineTo(290,289);m.closePath();paint(m,R);
     for(let d of [-1,1]){
       spindle(q,132*d,-59,95,d*t*2.04);spindle(q,74*d,68,53,-d*t*3.34);
       for(let l=0;l<5;l++)line(d*(9+l*6),136,d*131,201+l*6,2.1)
     }
   });
   ring(0,0,73,4,K,W);ticks(0,0,69,60,9,.1);
   heart(q,0,4,.54,t>=65.88?R:K);
   lozenge(0,284,238,76,K,K,16);type(t>=65.88?'0 0 1':'0 0 0',0,302,47,188,mono,W,750)
 },mix(1652,960,move),mix(693,563,move),0,(.19+.81*move)*(1+.03*pulse));
 click(mix(1652,960,move),mix(693,563,move),65.88,1.13)
}
function listing(q,x,y,w,active,delight=false){
 const {lozenge,line,type,box,group,poly}=q;
 group(()=>{
   lozenge(0,0,790,365,W,K,24);lozenge(0,0,774,349,W,K,21);
   for(let i=0;i<LOOP.length;i++){
     const yy=-118+i*43,on=i===active;
     if(on)box(-371,yy-29,742,39,delight?R:K);
     type('0'+(i+1),-321,yy,24,51,mono,on?W:G,650);
     type(LOOP[i],-259,yy,28,623,mono,on?W:K,630,false,0,'left');
     if(on)poly([[-364,yy-19],[-351,yy-10],[-364,yy-2]],W,null)
   }
 },x,y,0,w/790)
}
function processor(q,x,y,z,turn,k){
 const {group,line,box,dot,ring,ticks,gear,star,flower}=q;
 group(()=>{
  for(let i=0;i<4;i++)group(()=>{
   for(let j=-6;j<=6;j++){
    const x=j*15;
    line(x,-109,x,-133,7,K);line(x,-113,x,-128,2,W);
    const X=x*1.39,Y=-174+Math.abs(j)*4;
    q.poly([[x,-134],[x,-141],[X,Y],[X,Y-22]],null,K,2,false);
    dot(X,Y-22,4,k>0?R:K)
   }
  },0,0,i*T/4);
  q.lozenge(0,0,211,211,K,K,22);q.lozenge(0,0,198,198,W,W,19);
  spindle(q,0,0,91,turn,k>0?R:K);flower(0,0,42,-turn,K,W);dot(0,0,10,R)
 },x,y,0,z)
}
function happy(q){
 const {b,t,g,trim,title,voice,group,box,line,paint,hatch,ring,clip,type,click}=q;
 const st=Math.min(3,Math.floor(b*1.18)),open=e(b,3.62,4.64),x=501,y=594,z=.596;
 trim();title(21,'HAPPINESS');
 voice(t<q.H(40)?39:40,988,144,90,1143);
 ring(x,y,379,2,K,W);q.ticks(x,y,373,192,17,t*.06);
 for(let d of [-1,1])spray(q,x+289*d,905,.86,d,1);
 clip(74,156,863,822,()=>{
  group(()=>{
   g.translate(-543,-675);
   const edge=q.art.inkPath('f_bust','all',true),orange=q.art.inkPath('f_bust','orange',true),black=q.art.inkPath('f_bust','black',true);
   paint(edge,st===1?K:W,K,3);
   if(st===0){paint(orange,R);paint(black,null,K,2)}
   if(st===1){paint(orange,R);paint(black,null,W,2)}
   if(st===2){paint(orange,W,K,3);paint(black,K);hatch(orange,0,0,1086,1448,11,L,.45,1.7)}
   if(st===3){
    paint(orange,R);paint(black,D);hatch(orange,0,0,1086,1448,12,K,.59,1.8)
   }
  },x,y,0,z)
 });
 line(129,978,867,978,2);
 const cx=x+28*z,cy=y+118*z;
 paper(q,1352,318,867,147,'私といて、楽しい？',false,false,54);
 paper(q,1352,519,708,128,'うん、とても。',true,b>3.65,48);
 group(()=>{
  q.poly([[cx,cy],[726,cy],[863,795],[992,795]],null,K,7,false);
  ring(cx,cy,137,4,K,W);q.ticks(cx,cy,131,100,16,t*.03);
  processor(q,cx,cy,.591,t*2,0);
  listing(q,1367,807,778,0);
 },0,0,0,1,open);
 const go=e(b,4.07,6.35);
 click(mix(1603,cx,go),mix(532,cy,go)-82*arc(4.07,6.35,b),68.02,1.22)
}
export function execution(q){
 const {t,title,trim,line,group,ring,dot,click,type,lozenge}=q;
 const k=e(t,69.57,70.0),on=t>=69.57;
 trim();title(22,'LOGIC');
 for(let d of [-1,1])for(let i=-5;i<=5;i++){
   const y=398+18*i;
   q.poly([[512+d*205,y],[512+d*229,y],[512+d*289,398+i*34],[512+d*370,398+i*34]],null,K,2.6,false);
   dot(512+d*370,398+i*34,6,on?R:K)
 }
 ring(512,398,239,3,K,W);q.ticks(512,398,232,169,16,t*.075);
 processor(q,512,398,1.06,t*1.4,k);
 listing(q,1350,385,858,on?6:0,on);
 lozenge(1342,649,631,66,K,K,24);type('PLAYER   /   ONLINE',1342,659,29,539,mono,W,620,false,4);
 word(q,'EXECUTION',962,292,1664,k,true);
 click(512,397,69.57,1.11)
}
// Pin bundles keep the same indexing as they bend around the swing.
function rack(q,x,y,z,rows,phase,lit=1){
 const {group,line,lozenge,ring,dot,star,box}=q;
 group(()=>{
   lozenge(0,0,339,rows*98+65,W,K,14);lozenge(0,0,326,rows*98+53,W,K,10);
   for(let d of [-1,1])for(let a of [-1,1])star(149*d,a*(rows*49+13),7);
   for(let j=0;j<rows;j++)group(()=>{
     lozenge(0,0,289,89,W,K,9);
     for(let d of [-1,1]){box(124*d-7,-29,14,58,K);line(124*d,-22,124*d,22,1.6,W)}
     for(let i=0;i<27;i++)line(-95+i*4.5,-24,-95+i*4.5,24,2);
     ring(69,0,31,2.5,K,W);q.flower(69,0,27,q.t*1.88+.74*j);
     for(let i=0;i<3;i++)dot(107,16*(i-1),4.3,lit&&Math.sin(phase+j*17+i*3+q.t*5)>.42?R:K)
   },0,98*(j-(rows-1)/2))
 },x,y,0,z)
}
export function cage(q,x,y,z,v,near,letters=true,caption=true){
 const {t,pic,g,group,line,poly,clip,ring,dot,star,around,ellipse,type,flower,paint,box,pointer}=q;
 const dt=t-70.0333;
 group(()=>{
   if(caption){
    const h=e(t,71.54,72.08);
    group(()=>type('Though we are',0,-454,75,850,serif,K,650,true),0,0,0,1,1-h);
    group(()=>q.voice(43,0,-454,71,1030),0,0,0,1,h)
   }
   for(let d of [-1,1]){
    for(let i=0;i<7;i++){
     let X=d*(32+54*i),bend=284*v;
     const p=new Path2D();
     p.moveTo(0,-312);p.bezierCurveTo(X*.61,-309,X,-212-40*v,X,-42);
     p.lineTo(X,298);p.lineTo(X*(1+.63*(1-v)),298+160*(1-v));
     paint(p,null,i>4?K:G,i>4?5.5:2.1);
     dot(X,-42,5);dot(X,297,7)
    }
    for(let j=0;j<5;j++){
     const p=new Path2D();
     let X=(366+j*12)*d;
     p.moveTo(0,-312-j*3);p.bezierCurveTo(X*.52,-312-j*3,X,-219,X,-43);p.lineTo(X,288);
     paint(p,null,K,j===0||j===4?3.5:1.7)
    }
   }
   for(let d of [-1,1]){
     for(let j=0;j<8;j++){
       const a=-T/4+d*(.76+j*.083);
       star(409*Math.cos(a),-45+290*Math.sin(a),j%2?5:9,j%3?K:R)
     }
   }
   ring(0,-310,37,3,K,W);flower(0,-310,31,.02,R);
   if(letters)group(()=>around('trapped',0,110,474,-T/4,85,1.11,K,serif,860),0,0,0,1,e(dt,.23,.46));
   ellipse(0,302,414,57,0,3,K,W);ellipse(0,302,386,43,0,2,K,W);
   for(let j=0;j<3;j++)ellipse(0,-42,408,34+j*9,0,1.9,K);
   const drift=0;
   group(()=>{
    for(let d of [-1,1]){
     line(223*d,-197,223*d,99,5,K);line(230*d,-197,230*d,99,1.7,K);
     ring(226*d,103,22,4,K,W);flower(226*d,103,18,t*.72,R,W)
    }
    q.lozenge(0,104,526,26,K,K,11);line(-249,100,248,100,2,W);

    group(()=>{
     pic('C06_1',0,-45,503);
    },-54,96,0);
    pointer(98,11-9*Math.sin(dt*3),1.44,.03);
    for(let j=0;j<3;j++)star(89+j*26,-6-14*Math.sin(dt*4+j),9-j*2,j===1?R:K)
   },0,0,drift);
   for(let d of [-1,1]){
    spray(q,358*d,314,.75,-d,1);
    spindle(q,387*d,267,56,d*t, K);
    for(let j=0;j<4;j++)flower((289+j*32)*d,-208+34*j,19-j*2,t*.36,j===0?R:K,W);
    ring(d*410,-40,26,3,K,W);flower(d*410,-40,21,t);
   }
   ellipse(0,311,414,64,0,3,K,null,0,T/2);ellipse(0,322,414,76,0,3,K,null,0,T/2);
   for(let j=-19;j<=19;j++){
    const a=T/4+j*.075;line(414*Math.cos(a),313+64*Math.sin(a),414*Math.cos(a),322+76*Math.sin(a),2)
   }
   q.lozenge(0,385,360,52,W,K,24);flower(0,384,34,t*.19,R);
   for(let d of [-1,1]){line(43*d,385,141*d,385,1.7);star(143*d,385,8,K)}
 },x,y,0,z)
}
function trap(q){
 const {t,b,trim,title,group,type,line,clip,star,voice,box}=q;
 const v=e(b,.22,3.81),z=mix(1.44,1,v);
 const a=e(t,71.96,72.56),c=e(t,72.54,73.11);
 trim();title(23,'PRESENCE');
 for(let d of [-1,1]){
   group(()=>rack(q,960+643*d,488,.79,6,d),0,91*(1-a),0,1,a);
   group(()=>rack(q,960+834*d,488,.33,13,d*2),0,-55*(1-c),0,1,c);
 }
 cage(q,960,mix(785,576,v),z,v,e(b,.23,2.38),true,false);
 const unfold=e(b,0,1.11);
 if(unfold<1)group(()=>{
   const X=mix(512,294,unfold),Y=mix(398,476,unfold);
   for(const d of [-1,1])for(let i=-5;i<=5;i++){
    const p=new Path2D(),a=X+(207-99*unfold)*d;
    p.moveTo(a,Y+i*16);
    p.bezierCurveTo(a+d*91,Y+i*16,a+d*(120+175*unfold),Y+i*31,a+d*(151+229*unfold),Y+i*33+276*unfold);
    q.paint(p,null,K,3);q.dot(a+d*(151+229*unfold),Y+i*33+276*unfold,4,R)
   }
   q.ring(X,Y,223-112*unfold,3,K,W);processor(q,X,Y,1.05-.57*unfold,t*1.4,1);
 },0,0,0,1,1-e(b,.02,.85));
 if(t<q.H(43))type('Though we are',960,121,71,810,serif,K,610,true);
 else voice(43,960,121,70,933);
 group(()=>{
   meters(q,1514,827,[65,100,25],281);
   type('PLAYER',312,870,33,320,mono,K,650,false,6);
   type('ONLINE',312,936,47,319,serif,K,850,false,4);
   line(163,893,461,893,2);star(310,893,9,R)
 },0,32*(1-c),0,1,c)
}
export function simulation(q){
 const {t,title,trim,group,line,clip,type,lozenge,star,box,ring,click}=q;
 const k=e(t,73.73,74.158),card=e(t,73.978,74.16);
 trim();title(24,'WORLD');
 const x=mix(960,413,card),y=mix(396,413,card),z=mix(.68,.407,k);
 for(let d of [-1,1])for(let i=0;i<3;i++){
   const depth=1/(1+.16*i);
   const cx=960+d*(566+300*i-185*k),s=(.8-.17*k)*depth;
   group(()=>{
     const h=376*s;
     for(let j of [-1,1]){
       const yy=406+j*h;
       for(let m=0;m<4;m++)line(cx,yy+j*m*6,cx+d*317,406+j*(h-65)+j*m*6,1.7);
     }
     const edge=cx+d*164*s;
     const panel=q.poly([[edge,406-h],[edge+d*66,444-h],[edge+d*66,368+h],[edge,406+h]],W,K,2);
     q.hatch(panel,edge-70,406-h,140,2*h,7,K,.43*d,1.6);
     rack(q,cx,406,s,7,31*i+d)
   },0,0,0,1,1-card);
 }
 if(card>0)group(()=>{
  for(let i=0;i<3;i++){
   let x=413+548*i;
   lozenge(x,414,501,540,W,K,19);lozenge(x,414,481,520,W,K,13);
   if(i>0){rack(q,x,407,.61,6,i);q.flower(x,395,60,0,K,W)}
   lozenge(x,661,180,66,W,K,16);
   type('0'+(i+1),x,676,44,161,serif,i===0?R:K,830,false,4)
  }
 },0,0,0,1,card);
 group(()=>{
  lozenge(0,0,1111,982,W,K,43);lozenge(0,0,1087,958,W,K,34);
  for(let d of [-1,1])for(let a of [-1,1]){ring(498*d,430*a,22,2);q.flower(498*d,430*a,20,t)}
  cage(q,0,-22,1,1,1,false,false)
 },x,y-29*card,0,z);
 word(q,'SIMULATION',965,283,1670,k);
 if(card>0)group(()=>click(489,618,74.36,1.1),0,0,0,1,card)
}
