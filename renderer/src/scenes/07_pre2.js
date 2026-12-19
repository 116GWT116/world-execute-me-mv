import {K,W,R,G,L,T,mono,serif,jp,polar,C,mix,e,out,portrait,lock,spray,U,J,D,arc,seed,source,section,orb,meters} from './folio.js';
import {saved,kitten} from './06_verse2.js';
export function pre2Shots(env){return section(env,[
 ['pre2-settings',5338,57,58,'Wardrobe',wardrobe],
 ['pre2-gender',5449,58,59,'Reversible paper costume',wardrobe],
 ['pre2-day',5559,59,61,'Orrery of hours',day],
 ['pre2-role',5780,61,63,'Type and counterweight',role],
 ['pre2-loop',6002,63,63,'Interlock',loop],
 ['pre2-trance',6030,63,64,'Two impressions',loop],
 ['pre2-loop-b',6196,64,64,'Return to save',loop]
])}
function lyric(q){
 let i=57;while(i<64&&q.H(i+1)<=q.t)i++;
 q.voice(i,960,134,85,1040)
}
function costume(q,x,y,z,male){
 const {group,clip,poly,line,dot,ellipse,flower,ring,paint,star,g,box}=q;
 group(()=>{
  // The same printed hair and face stay pinned under the costume.
  q.pic('f_bust',-15,-38,790);
  for(let d of [-1,1])group(()=>{
   g.scale(d,1);
   if(!male){
    ellipse(174,121,87,97,-.26,3,K,W);
    for(let i=0;i<6;i++)q.ellipse(170,122,10+12*i,93,-.26,1.8,i%2?K:R);
    const panel=new Path2D('M0 9 Q66 12 103 50 Q85 134 121 242 L75 276 L0 287Z');
    paint(panel,U,K,3);q.hatch(panel,-2,0,173,334,9,'#ad7452',.6,1.3);
    for(let j=0;j<10;j++){
      const a=j/9;
      ring(a*115,39+20*Math.sin(a*3.14)-a*48,22,2,K,W);
      flower(a*115,39+20*Math.sin(a*3.14)-a*48,16,.02,K,W)
    }
    for(let j=0;j<7;j++)line(42,72+j*23,-40,92+j*23,3,K);
    for(let j=0;j<7;j++)q.flower(18*j,275-.15*j*j*5,17,j*.1,K,W);
    for(let j=0;j<8;j++)ring(43,72+j*23,5,2,K,R)
   }else{
    const coat=new Path2D('M0 27 L68 -42 L174 58 L224 205 Q106 291 0 279Z');
    paint(coat,D,K,3);
    poly([[0,13],[60,-57],[86,15],[138,28],[60,59],[104,89],[0,254]],K,W,3);
    line(6,18,57,-37,3,R);line(9,227,89,90,2,U);
    for(let j=0;j<4;j++)ring(29,103+36*j,7,2,U,R);
    group(()=>{
     for(let j=0;j<15;j++){
       const x=j*8-54;
       line(x,10,x,48+12*Math.cos(j*.44),6,K);line(x,10,x,47+12*Math.cos(j*.44),2,U)
     }
     q.lozenge(0,0,137,40,U,K,9);for(let j=-2;j<=2;j++)star(23*j,0,10,j?K:R)
    },166,55,.35)
   }
  });
  if(male){
    poly([[135,18],[182,62],[-75,286],[-147,255]],R,K,3);
    line(141,31,-129,255,3,W);line(164,57,-79,272,2,W);
    for(let j=0;j<3;j++)star(105-26*j,88+22*j,11,K)
  }
  for(let d of [-1,1]){
    const x=46*d;poly([[0,0],[x*1.6,-24],[x*1.8,30],[0,13]],K,W,2)
  }
  ring(0,0,29,3,K,W);flower(0,0,26,.04,R,W);dot(0,0,5,K)
 },x,y,0,z)
}
function wardrobe(q){
 const {t,group,line,lozenge,clip,ring,gear,type,trim,title,click,flower,star,box,poly}=q;
 const swap=t>=91.45,turn=e(t,91.14,91.75),close=1-e(Math.abs(t-91.45),.025,.286);
 const x=1354,y=606,arrive=e(t,88.98,89.48);
 trim();title(t<90.817?33:34,'COSTUME');lyric(q);
 group(()=>{
  lozenge(530,579,755,745,W,K,39);lozenge(530,579,731,720,W,K,32);
  type('衣装を選ぶ',525,310,43,560,jp,K,690,false,6);
  for(let d of [-1,1]){
   const X=528+d*164,on=d===1?swap:!swap;
   line(528+d*165,298,528+d*288,298,2);star(528+d*288,298,9,R);
   ring(X,516,138,2.5,K,W);q.ticks(X,516,133,96,17,t*.11);
   q.crop(X,516,119,()=>costume(q,X,557,.377,d===1));
   type(d===1?'PRINCE':'PRINCESS',X,714,25,281,mono,K,700,false,3);
   lozenge(X,823,296,108,on?K:W,K,21);
   type(d===1?'M':'F',X,848,72,128,serif,on?W:K,780);
   if(on)flower(X-94,823,24,0,R,on?K:W);
  }
  for(let j=0;j<8;j++){ring(153,337+j*67,11,2,K,W);line(128,337+j*67,156,337+j*67,6)}
  ring(x,y-40,379,3);q.lace(x,y-40,344,21,29,t*.042,K,5);q.ticks(x,y-40,316,184,18,.13);
  for(let d of [-1,1])spray(q,x+d*307,892,1.02,d,1);
  costume(q,x,y,1,swap);
  if(close>0)for(let d of [-1,1]){
    const X=x+d*(296-148*close),w=298*close;
    const p=lozenge(X,y+111,w,408,W,K,Math.min(23,w*.2));
    q.hatch(p,X-w/2-2,y-96,w+4,420,8,K,-d*.57,1.6);
    line(X-d*w/2,y-68,X-d*w/2,y+291,4,R)
  }
  gear(x,y,34+5*close,turn*T,24);flower(x,y,24,turn*T,R)
 },0,0,0,1,arrive*(1-e(t,92.44,92.65)));
 const sh=e(t,89.52,90.07);
 group(()=>saved(q,0,0),mix(960,153,sh),mix(965,537,sh),0,1-.92*sh,1-sh);
 const f=e(t,89.45,90.23),m=e(t,90.47,91.12),exit=e(t,91.84,92.56);
 group(()=>click(mix(mix(1056,407,f)+326*m,x,exit),mix(mix(936,824,f)-35*arc(90.47,91.12,t),y,exit),t<90.74?90.23:91.14,1.08),0,0,0,1,arrive);
 const zoom=e(t,92.27,92.65);
 if(zoom>0)group(()=>{dial(q,x,y,.085+.365*zoom,-T/4-T/3,[0,0,0])},0,0,0,1,zoom)
}
function memory(q,i,x,y,r,u){
 const {group,ring,pic,line,clip,crop,flower,type,star}=q;
 group(()=>{
  ring(0,0,113,4,K,W);q.ticks(0,0,108,90,12,.1);ring(0,0,96,2,K,W);
  crop(0,0,94,()=>{
    if(i===0){
     for(let j=-98;j<99;j+=4)line(j,43,j,43+27*Math.sin(j*.042),1.55,G);
     line(-105,21,104,61,4,K);pic('C06_1',0,28,186)
    }else if(i===1){
     pic('city2',0,38,154);
     line(0,-71,0,70,2,W);type('A.D.',0,-28,47,135,serif,K,850)
    }else{kitten(q,0,21,.276);q.pointer(-41,-54,.53)}
    group(()=>q.box(-100,-100,200,200,W),0,0,0,1,.83*(1-u))
  });
  ring(0,0,96,2+4*u,u>.5?R:K);
  if(u>.5)star(0,99,11,R)
 },x,y,0,r/113)
}
function dial(q,x,y,z,angle,light){
 const {t,ring,ticks,line,group,dot,type,flower,gear,star}=q;
 group(()=>{
  ring(0,0,396,4,K,W);ring(0,0,389,1.6);q.lace(0,0,367,17,30,angle*.05,K,5);
  ring(0,0,342,2);ticks(0,0,338,240,30,-angle*.13);
  const nums=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  nums.forEach((s,i)=>{
   const a=i*T/12-T/4;
   type(s,...polar(0,10,290,a),34,72,serif,K,780)
  });
  ring(0,0,259,2);ring(0,0,253,2);
  for(let j=0;j<3;j++){
   const a=-T/4+j*T/3;
   line(0,0,...polar(0,0,242,a),3,K);

  }
  group(()=>{
    q.poly([[-44,0],[0,-13],[268,0],[0,13]],R,K,2);
    dot(254,0,8,K);star(254,0,5,W)
  },0,0,angle);
  for(let j=0;j<3;j++)memory(q,j,...polar(0,0,155,-T/4+j*T/3),91,light[j]);
  gear(0,0,49,-angle,26);flower(0,0,34,angle,R)
 },x,y,0,z)
}
function day(q){
 const {t,b,group,line,ring,type,voice,title,trim,dot,star}=q;
 trim();title(35,'HOURS');lyric(q);
 const k=e(b,0,1.12),p=e(b,.4,2.14)+e(b,2.5,4.46)+e(b,4.93,6.84),angle=-T/4+(p-1)*T/3;
 for(let d of [-1,1])group(()=>{
  const X=960+638*d,Y=479;
  ring(X,Y,145,2);q.ticks(X,Y,151,108,19,t*d*.21);
  if(d<0){
    for(let j=0;j<48;j++)line(...polar(X,Y,74,j*T/48),...polar(X,Y,j%2?96:130,j*T/48),j%2?1.5:3);
    orb(q,X,Y,69,t*.14,U)
  }else{
    q.dot(X,Y,112,K);q.dot(X-32,Y-19,93,W);
    for(let j=0;j<9;j++)star(X+92*Math.cos(j*2.4),Y+75*Math.sin(j*4.2),j%2?7:11,R)
  }
  q.ellipse(X,Y,209,63,d*.38,2,K);group(()=>orb(q,198*Math.cos(angle),58*Math.sin(angle),22,angle,U),X,Y,d*.38);
  type(d<0?'AM':'PM',X,812,128,366,serif,K,900,false,7);
  line(X-141,855,X+141,855,2);star(X,855,10,R)
 },0,0,0,1,k);
 dial(q,mix(1354,960,k),mix(606,591,k),.45+.55*k,angle,[1,2,3].map(n=>1-e(Math.abs(p-n),.16,.74)))
}
function role(q){
 const {t,b,line,group,ring,gear,trim,title,type,lozenge,star,dot,click}=q;
 trim();title(36,'ROLE');lyric(q);
 const k=e(b,0,1.41),left=e(t,97.84,98.31),right=e(t,98.54,99.04);
 const tilt=-.136*left+.286*right-.025*arc(98.24,98.57,t)+.036*arc(98.98,99.32,t);
 dial(q,960,mix(591,440,k),1-.39*k,2.62+.25*k,[0,0,1]);
 group(()=>{
  for(let d of [-1,1]){
   const x=960+d*613;
   for(let a of [-1,1])spray(q,x+a*178,612,.59,a,1);
   ring(x,428,206,2.4,K,W);q.lace(x,428,181,15,17,t*.034,K,5);
   q.crop(x,428,162,()=>costume(q,x,482,.526,d>0));
   ring(x,428,163,3);q.ticks(x,428,211,144,18,.03)
  }
  line(960,674,960,800,12);line(960,674,960,800,4,W);
  group(()=>{
   lozenge(0,0,1289,46,K,K,20);line(-608,0,608,0,2.2,U);
   for(let d of [-1,1]){
    const active=d===-1?left>.4&&right<.5:right>.49;
    const x=d*503;
    lozenge(x,0,347,201,W,K,36);lozenge(x,0,327,181,active?R:W,K,33);
    type(d<0?'S':'M',x,55,157,225,serif,active?W:K,900);
    for(let a of [-1,1])ring(x+a*126,0,10,2,K,W);
    for(let j=0;j<8;j++)line(d*(111+j*26),-15,d*(111+j*26),j%2?-5:6,2,W)
   }
  },960,807,tilt);
  gear(960,807,87,t*.32,40);q.flower(960,807,65,tilt,R);
  const X=960-430+996*e(t,98.22,98.68);
  click(X,807+(X-960)*Math.sin(tilt)-97*arc(98.22,98.68,t),t<98.5?98.04:98.81,1)
 },0,0,0,1,k)
}
function loop(q){
 const {t,g,group,trim,title,voice,type,ring,flower,line,paint,lozenge,click,dot,ticks}=q;
 const close=e(t,100.04,100.43),v=e(t,100.51,101.18),tr1=arc(101.43,102.24,t),tr2=arc(102.19,103.11,t),done=e(t,103.29,103.68),full=e(t,103.18,103.37);
 trim();title(t<100.5?37:t<103.266?38:39,'LOOP');lyric(q);
 const x=960,y=mix(564,727,done);
 group(()=>{
   ring(0,0,366,2,K,W);
   q.lace(0,0,342,18,32,.14,K,5);
   ticks(0,0,317,200,22,.2);
   for(let j=0;j<40;j++){
     const a=j*T/40-T/4;
     group(()=>{
       q.poly([[-17,-298],[-12,-319],[12,-319],[17,-298]],j?K:R,null)
     },0,0,a,j?1:close)
   }
   ring(0,0,288,8,R,null,close*.055+.945,-T/4+.17*(1-close));
   group(()=>{
    for(let j=0;j<3;j++)memory(q,j,...polar(0,0,152,j*T/3-T/4),95,1);
   },0,0,0,1,1-v);
   group(()=>{
    q.crop(0,0,278,()=>{
     for(const name of ['all','orange','black'])group(()=>{
       const dx=name==='all'?0:(name==='orange'?1:-1)*tr1*158;
       g.translate(dx-543,-675);
       paint(q.art.inkPath('f_bust',name,true),name==='orange'?R:name==='black'?D:W,name==='all'?K:null,3)
     },0,0,0,.451);
     if(tr2>0)for(let j=0;j<3;j++)group(()=>memory(q,j,...polar(0,0,154,j*T/3-.41),113,1),0,0,0,1,tr2*.72);
     flower(98,-206,39,0,K,W);ring(13,53,20,2,K,R)
    })
   },0,0,0,1,v);
   group(()=>{
    lozenge(0,240,378,87,W,K,31);type('LOOP',0,265,71,309,serif,K,900,false,8);
   },0,0,0,1,1-done)
 },x,y,0,1-.9*done,1-e(done,.81,1));
 for(let d of [-1,1])group(()=>{
   const x=960+d*642;
   q.gear(x,379,114,d*(t-100)*.37,43);q.flower(x,379,76,-d*t*.3,R);
   for(let j=0;j<5;j++)lock(q,x+(j-2)*74,562,.39);
   line(x-179,625,x+179,625,1.8);q.star(x,625,9,R);
   if(d===1)meters(q,x-170,705,[100,100,50+48*e(t,100.5,103.13)+2*full],340);
   else{
    type('SHARED',x,740,46,374,serif,K,700,false,4);
    type('MEMORY',x,805,46,374,serif,K,700,false,4);
    type('0 4',x,860,26,256,mono,K,610)
   }
 },0,0,0,1,e(t,100.25,100.86));
 group(()=>{
    lozenge(960,727,470,109,W,K,27);lozenge(960,727,450,91,W,K,24);
    type('セーブ',960,745,54,293,jp,K,690,false,6);flower(794,727,26,.05,R);flower(1126,727,26,.05,R)
 },0,0,0,1,e(done,.49,.94));
 click(mix(1526,1041,done),mix(939,737,done),103.79,1.02)
}
