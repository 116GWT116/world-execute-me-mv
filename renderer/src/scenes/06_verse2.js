import {K,W,R,G,L,T,mono,serif,jp,polar,C,mix,e,out,portrait,lock,spray,U,J,D,arc,seed,source,section,orb,meters} from './folio.js';
import {simulation} from './05_chorus.js';
import {MOL} from './molecules.js';
const violet='#492660',red='#ce3928',gold='#f7b146';
const pics={};
if(typeof document!=='undefined')await Promise.all(['cat_bust','cat_paws','boy_bust'].map(async id=>{
 const m=new Image();m.src=new URL('../../assets/character/'+id+'.png',import.meta.url).href;await m.decode();pics[id]=m
}));
export function still(q,id,x,y,h){q.g.drawImage(pics[id],x-h*.375,y-h*.5,h*.75,h)}
export function verse2Shots(env){return section(env,[
 ['v2-ask1',4451,45,45,'Index I',q=>ask(q,0)],
 ['v2-eggplant',4479,45,47,'Nutrients',q=>fruit(q,false)],
 ['v2-ask2',4659,48,48,'Index II',q=>ask(q,1)],
 ['v2-tomato',4700,48,50,'Antioxidants',q=>fruit(q,true)],
 ['v2-ask3',4880,51,51,'Index III',q=>ask(q,2)],
 ['v2-cat',4922,51,53,'Tabby',cat],
 ['v2-ask4',5102,54,54,'Index IV',q=>ask(q,3)],
 ['v2-proof',5130,54,56,'Existence',proof]
])}
function ask(q,i){
 const {t,box,line,group,voice,lozenge,type,click,trim,ring,flower,clip}=q;
 let start=[4451,4659,4880,5102][i]/60,r=t-start;
 if(!i){
   simulation({...q,t:74.166,click:()=>{}});
   if(r<.133){q.pointer(489,618,1.1);return}
   box(71,52,370,53,W);q.title(25,'MEMORY');box(72,703,1775,326,W);
   lozenge(413,661-12*arc(.13,.34,r),180,66,r>.29?R:W,K,16);
   type('01',413,676-12*arc(.13,.34,r),44,161,serif,r>.29?W:K,830,false,4)
 }else{
   trim();q.title(25+2*i,'MEMORY');
   for(let j=0;j<4;j++){
    let x=336+j*416;
    lozenge(x,415,365,518,W,K,22);lozenge(x,415,348,501,W,K,19);
    ring(x,398,144,2);q.ticks(x,398,138,100,18,.04);
    if(j===3&&i===3)q.crop(x,398,123,()=>q.pic("f_bust",x,442,346));else if(j<i){
      q.crop(x,398,123,()=>{if(j===2)still(q,'cat_bust',x,447,356);else if(!j)aub(q,x,398,.315,1,0);else tomato(q,x,398,.385,1)})
    }else{q.lace(x,398,91,18,13,.1);flower(x,398,64,0,j===i?R:K)}
    const active=j===i&&(r>.33||i===3);
    lozenge(x,647,162,65,active?R:W,K,19);type('0'+(j+1),x,663,41,126,serif,active?W:K,760,false,5)
   }
   if(i!==3){
    const u=e(r,0,.32),w=(1-u)*379;
    if(w>2){const x=336+i*416-188;let p=q.poly([[x,141],[x+w,141+42*u],[x+w,683-42*u],[x,683]],W,K,2);q.hatch(p,x,140,w,546,9,i===1?violet:red,.6,1.8)}
   }
 }
 type(['もし、私がナスだったら？','トマトだったら？','トラ猫だったら？','もし、私が神様だったら？'][i],960,817,48,1130,jp,K,650,false,2);
 voice(45+i*3,960,963,105,1510);
 if(i<3)click(i?336+i*416+33:489-31*e(r,.12,.29),i?650:618+37*e(r,.12,.29),start+(i?.33:.29),1.1)
}
function instrument(q,x,y,r,t){
 q.ring(x,y,r,2);q.ring(x,y,r-6,1.3);q.ticks(x,y,r-8,200,22,t*.031);
 for(let i=0;i<8;i++)q.star(...polar(x,y,r,i*T/8),i%2?7:12,i%2?R:K)
}
function aub(q,x,y,z,u,open){
 const {group,g,paint,hatch,ellipse,line,clip,type,dot}=q;
 const skin=new Path2D('M0 -266 C-115 -258 -91 -129 -151 -26 C-317 267 -100 332 0 322 C128 333 303 233 158 -18 C109 -101 112 -270 0 -266Z');
 const stem=new Path2D('M-17 -261 Q-16 -312 34 -338 L51 -312 Q9 -299 20 -259 Q91 -257 125 -158 L67 -192 L72 -132 L0 -192 L-57 -138 L-66 -187 L-127 -147 Q-102 -246 -17 -261Z');
 group(()=>{
 for(let d of [-1,1])group(()=>{
   clip(d<0?-297:-.4,-360,298,720,()=>{
    paint(skin,W,K,5);
    group(()=>{
     g.clip(skin);
     q.box(-300,-290,600,640,violet);
     for(let i=0;i<38;i++)type('001  N  0110  K  0101  Mg  110   01  P',-8+17*Math.sin(i+u*8),i*17-273,15,497,mono,'#b79bc4',620,false,1);
     group(()=>{
      paint(skin,violet);hatch(skin,-280,-299,560,697,10,'#775285',-.8,2.2);
      paint(new Path2D('M-69 -142 C-101 9 -228 133 -121 238 Q-164 124 -72 -25Z'),'#d8bdd8');
      for(let j=0;j<5;j++)paint(new Path2D('M98 -95 Q'+(230+j*14)+' 192 82 278'),null,K,3)
     },0,0,0,1,u);
     if(open>0)group(()=>{
      const cut=new Path2D('M0 -227 C-67 -115 -55 -53 -120 91 C-171 214 -75 306 0 306 C84 304 161 212 123 94 C46 -71 67 -111 0 -227Z');
      paint(cut,'#fff0ce',K,4);hatch(cut,-167,-240,330,554,11,'#d5ae85',-.67,1.4);
      for(let i=0;i<45;i++)ellipse(d*(20+seed(i)*68),45+172*seed(i+9),4,9,.4*d,1.1,K,'#b4804f')
     },0,0,0,1,open)
    });paint(stem,K,W,3);
    for(let i=-3;i<=3;i++)line(0,-253,i*26,-176-19*Math.abs(i%2),2,W)
   })
 },d*74*open,-17*d*open,d*.118*open)
 },x,y,-.12*(1-open),z)
}
export function tomato(q,x,y,z,u){
 const {group,line,ring,dot,ellipse,paint,poly}=q;
 group(()=>{
  ring(0,0,303,5,K,red);ring(0,0,288,3,'#ffe6bd');ring(0,0,259,31,'#e85835');
  for(let i=0;i<6;i++)group(()=>{
    const p=new Path2D('M0 -57 C-38 -85 -152 -197 -82 -234 Q0 -260 82 -234 C152 -191 38 -81 0 -57Z');
    paint(p,'#f99159','#95281c',4);
    q.hatch(p,-119,-275,238,265,7,'#d54c2e',-.4,1.5);
    paint(new Path2D('M-38 -58 Q0 -100 -31 -172 Q0 -221 31 -172 Q0 -100 38 -58Z'),'#ffcf87');
    for(let j=0;j<7;j++)for(let d of [-1,1]){
     const a=(j/6)*1.9+.24;
     ellipse(d*(28+50*Math.sin(a)),-208+j*15,6.3,12.4,d*(a-.5),1.8,'#862710','#fff2b8')
    }
    for(let j=0;j<23;j++)dot(...polar(0,0,266+seed(j)*15,-2.07+j*.044),2.4,'#ffe1a8')
  },0,0,i*T/6,.72+.28*u);
  q.flower(0,0,94,0,'#ffe2a0',red);dot(0,0,23,'#fff4bf')
 },x,y,0,z)
}
function molecule(q,m,x,y,w,h,k,col){
 let xs=m.atoms.map(a=>a[0]),ys=m.atoms.map(a=>a[1]),l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...ys),b=Math.max(...ys);
 const z=Math.min(w/(r-l||1),h/(b-a||1)),pos=m.atoms.map(([u,v])=>[x+(u-(l+r)/2)*z,y+(v-(a+b)/2)*z]);
 for(let [i,j,n] of m.bonds.slice(0,Math.ceil(k*m.bonds.length))){
   const [X,Y]=pos[i],[U,V]=pos[j],A=Math.atan2(V-Y,U-X);
   q.line(X,Y,U,V,2.3);
   if(n===2)q.line(X-5*Math.sin(A),Y+5*Math.cos(A),U-5*Math.sin(A),V+5*Math.cos(A),1.5)
 }
 pos.forEach(([X,Y],i)=>{
  if(i>=pos.length*k)return;
  const label=m.atoms[i][2];
  if(label){q.dot(X,Y,13,W);q.type(label,X,Y+6,19,43,mono,col,800)}
  else q.dot(X,Y,3.4,K)
 })
}
function banner(q,s,t0,col,stripe=false){
 const {t,g,group,type,clip,line,star}=q,k=e(t,t0,t0+.37);
 let ink=col;
 if(stripe){
  const p=document.createElement('canvas');p.width=108;p.height=248;
  const c=p.getContext('2d');c.fillStyle=R;c.fillRect(0,0,108,248);c.fillStyle=K;
  for(let j=-1;j<=1;j++){c.save();c.translate(j*108,0);c.fill(new Path2D('M12 0 L60 0 L33 158 L24 67 Z M80 248 L29 248 L74 85 L69 184 Z'));c.restore()}
  ink=g.createPattern(p,'repeat')
 }
 const draw=c=>type(s,960,973,206,1644,serif,c,920,false,-4);
 line(116,810,1804,810,2);line(116,1009,1804,1009,2);
 for(let x of [116,1804])q.star(x,810,11,col);
 draw(K);clip(115,816,1690*k,184,()=>draw(ink))
}
function fruit(q,isRed){
 const {t,b,g,line,group,trim,title,type,voice,ring,star,click}=q;
 const n=isRed?48:45,col=isRed?red:violet,hit=q.H(n+2);
 const k=out(b,.02,1.71),open=e(b,1.7,2.62),fly=e(t,hit-.21,hit+.18);
 trim();title(isRed?28:26,isRed?'LYCOPENE':'SOLANUM');
 const x=isRed?960:540,y=448;
 instrument(q,x,y,333,t);
 if(isRed)tomato(q,x,y,.96,k);else aub(q,x,y,.88,k,open);
 const goods=isRed?[[MOL.lycopene,335,321,'I    LYCOPENE'],[MOL.ascorbic,1593,296,'II    VITAMIN C'],[MOL.tocopherol,1593,607,'III    VITAMIN E']]:[[MOL.glucose,1372,311,'I    GLUCOSE'],[MOL.cellulose(2),1372,622,'II    CELLULOSE']];
 if(isRed){
   for(let i=0;i<3;i++)q.ellipse(329,640,120,44,i*.94+t*.39,2,i===0?red:K);
   q.flower(329,640,44,0,red)
 }
 goods.forEach(([m,X,Y,label],i)=>{
  const d=X>x?1:-1,u=e(b,.96+i*.66,2.15+i*.66);
  const [a,c]=polar(x,y,277,(d===1?0:Math.PI)+d*(Y>448?.52:-.52));
  const end=X-207*d;
  group(()=>{
   q.poly([[a,c],[x+358*d,Y],[end,Y]],null,K,2,false);ring(a,c,10,2,K,W);q.dot(a,c,5,col);
   line(X-197,Y+113,X+197,Y+113,1.7);star(X-197,Y+113,6,col);
   type(label,X,Y+150,22,383,mono,K,620,false,2);
   molecule(q,m,X,Y,377,166,u,col);
  },0,0,0,1,u)
 });
 if(t<hit)voice(t<q.H(n+1)?n:n+1,960,951,105,1522);
 else banner(q,isRed?'ANTIOXIDANTS':'NUTRIENTS',hit,isRed?R:col);
 if(fly>0&&fly<1)for(let j=0;j<16;j++){
   const [a,c]=polar(x,y,250,T*j/16);
   const X=mix(a,204+j*100,fly),Y=mix(c,852+(j%2)*88,fly);
   q.ring(X,Y,8,2,K,W);q.dot(X,Y,4,col)
 }
 if(!isRed&&t<hit)click(x+6,185+527*e(b,1.29,2.48),75.43,1.12)
}
export const PRE2_POINTER=[1123,944];
export function kitten(q,x,y,z){
 q.group(()=>{
  still(q,'cat_bust',0,0,800);
  q.group(()=>{
   const p=new Path2D('M-322 0 Q-300 -136 -223 -66 L-178 97 Q-99 -98 -17 -7 L-42 186 L49 176 L103 -12 Q160 -47 201 34 L225 294 L143 352 L-282 352Z');
   q.g.clip(p);still(q,'cat_paws',0,0,800)
  })
 },x,y,0,z)
}
function cat(q){
 const {t,b,g,line,trim,title,group,ring,dot,voice,type,click}=q;
 trim();title(30,'FELIS');
 const k=e(b,.22,1.03),pet=e(b,1.15,3.44),hit=q.H(53);
 instrument(q,558,455,335,t);
 for(let d of [-1,1])spray(q,558+d*269,746,.71,d,1);
 group(()=>kitten(q,558,461,.848),0,0,0,1,k);
 group(()=>{
   for(let i=0;i<18;i++)type('01 CAT  001  ME  011  YOU',558,260+23*i,22,430,mono,K,700)
 },0,0,0,1,1-k);
 q.lozenge(1385,231,402,63,W,K,22);type('P U R R',1385,244,35,325,serif,K,810,false,5);
 line(970,490,1798,490,2);
 const amp=[.5,.82,.62,1,.7,.92,.56,.8,1,.66,.88,.58,.44];
 for(let i=0;i<amp.length;i++){
  const x=1013+62*i,start=82.76+i*.014,life=e(t,start,start+.22);
  const h=167*amp[i]*(1+.09*Math.sin(T*(t-82.76)/1.846-i*.45)*(1-e(t,84.4,84.74)));
  const fly=e(t,hit+.016*((i*5)%13),hit+.37+.016*((i*5)%13));
  const shape=[[0,-h],[.5,-.3*h],[.4,.5*h],[0,h],[-.5,.25*h],[-.42,-.55*h]].map(([a,c])=>[a*36*(i%2?-1:1),c]);
  group(()=>{
    q.poly(shape,life>.01?(i%3?R:K):W,K,2);line(0,-h*.78,0,h*.68,1.6,life>.01?W:L)
  },mix(x,314+i*107,fly),490+358*fly,0,(.67+.33*life)*(1-fly));
  line(x,703,x,713+(i%3===0?15:0),2);dot(x,490,4,R)
 }
 type('01     /     13',1385,771,22,366,mono,K,580,false,4);
 if(t<hit)voice(t<q.H(52)?51:52,960,951,102,1544);else banner(q,'ENJOYMENT',hit,R,true);
 click(462+199*pet,247-70*Math.sin(pet*Math.PI)+15*pet,82.66,1.03)
}
export function saved(q,x,y){
 q.lozenge(x+4,y+5,682,89,K);q.lozenge(x,y,682,89,W,K,18);
 q.flower(x-283,y,30,.1,R);q.type('思い出を保存しました。',x+27,y+13,36,516,jp,K,690,false,1)
}
import {firstStroke,secondStroke} from './03_verse1.js';
export function memoryStroke(q,d,show){
 const route=new Path2D();let X=0,Y=0;
 for(let i=0;i<=120*show;i++){
  const [x,y]=d<0?firstStroke(30.43+i/120*2.17):secondStroke(37.15+i/120*3.16);
  X=(y-535)*.31;Y=(x-206)*-.32;
  route.lineTo(X,Y)
 }
 q.paint(route,null,R,3);q.pointer(X,Y,.56)
}
export function proof(q){
 const {t,b,group,type,voice,line,dot,trim,title,ring,pic}=q;
 trim();title(32,'MEMORY   IV');
 const dt=t-85.5,u=e(dt,0,.84),show=e(dt,.76,1.93),word=e(dt,2.24,2.48),save=e(dt,2.72,2.98);
 const x=960,y=399;
 group(()=>{
  for(let i=0;i<10;i++){
   const a=i*T/10+dt*.12;
   q.ellipse(x,y,346,80+i*11,a,1.4,i%4?G:R);
   dot(...polar(x,y,346,a),6,i%2?K:R)
  }
  q.ring(x,y,364,3);q.ticks(x,y,357,180,27,-dt*.08);
  for(let i=0;i<80;i++){
   const a=i*T/80;
   line(...polar(x,y,373,a),...polar(x,y,382+(i%4?12:36),a),i%4?1.6:3)
  }
  pic('f_bust',x,y+8,602)
 },0,0,0,1,u);
 for(let d of [-1,1])group(()=>{
   memoryStroke(q,d,show)
 },960+d*466,642,d*.05,d===1?1:.91,show);
 const entries=['NEW GAME','DAY 01','FIRST MESSAGE','SHARED MEMORY'];
 entries.forEach((s,i)=>{
  const d=i%2?1:-1,X=x+651*d,Y=304+Math.floor(i/2)*290;
  group(()=>{
    line(X-168,Y+34,X+168,Y+34,2);q.star(X+d*168,Y+34,9,R);
    type(s,X,Y+11,26,334,mono,K,650,false,2);
    q.poly([[X-d*168,Y+34],[X-d*210,Y+34],[x+322*d,Y+(Y<436?46:-38)]],null,K,2,false);
    q.flower(X,Y-76,42,0,R);ring(X,Y-76,51,1.7)
  },0,0,0,1,e(show,i*.19,.39+i*.19))
 });
 if(dt<.8)q.box(544,758,832,76,W);
 if(dt<.8)type('もし、私が神様だったら？',960,817,48,1130,jp,K,650,false,2);
 if(t<q.H(56))voice(t<q.H(55)?54:55,960,963,99,1550);
 else group(()=>{
   q.around('EXISTENCE',x,y,431,T/4,91,-1.82,K,serif,900)
 },0,0,0,1,word);
 group(()=>meters(q,1436,809,[100,100,50],331),0,0,0,1,save);
 group(()=>saved(q,960,965),0,14*(1-save),0,1,save)
}
