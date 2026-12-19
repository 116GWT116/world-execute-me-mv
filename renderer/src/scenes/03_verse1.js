// 03  A geometrical duet. Two pen paths are shared with the fourth save slot.
import {K,W,R,G,L,T,mono,serif,polar,C,mix,e,out,lock,U,D,arc,seed,source,section,orb} from './folio.js';
import {HANDOFF} from './02_title.js';
import {sparkTips} from '../components/motif.js';
export function verse1Shots(env){
 return section(env,[
  ['v1-points',1765,13,15,'A constellation to three orthogonal axes',points],
  ['v1-circle',2000,16,18,'A dial held in one hand to the orrery',circle],
  ['v1-sine',2222,19,21,'One moving contact and the family of tangents',sine],
  ['v1-limit',2444,22,24,'The last line is a stop',limit]
 ])
}
const initials=sparkTips(HANDOFF.cx,HANDOFF.cy,HANDOFF.r,HANDOFF.rot);
let stipple;
function constellate(){
 const a=document.createElement('canvas');a.width=69;a.height=92;
 const g=a.getContext('2d');g.drawImage(source('f_bust'),0,0,69,92);
 const d=g.getImageData(0,0,69,92).data;
 const cloud=[];
 for(let j=0;j<92;j++)for(let i=0;i<69;i++){
   const n=69*j+i,r=n*4;
   if(d[r+3]<134 || d[r+1]>165)continue;
   const x=960+(i-34)*9.2,y=548+(j-46)*9.2;
   cloud.push([x,y,d[r]>159?R:D,seed(n*3+1),seed(n+36)])
 }
 return cloud
}
// A short hesitation and the small backwards turn distinguish the player's hand.
export function firstStroke(t){
 const grab=e(t,30.43,30.98),a=e(t,31,31.56),b=e(t,31.59,32.18),z=e(t,32.27,32.6);
 return [1604-402*grab-425*a+480*b-34*Math.sin(z*Math.PI),819-481*grab+397*a-22*b-339*z+60*Math.sin(a*T)]
}
function stand(q,x,y,h,lean){
 // Rigid upper cutout, skirt folds, two separate stockings and shoes.
 const {group,paint,pic,line,poly,ring}=q;
 group(()=>{
   for(const d of [-1,1])group(()=>{
     paint(new Path2D('M-22 0 L-14 107 Q-27 162 -14 212 L-16 233 L16 233 L6 204 L20 109 L23 0Z'),D);
     paint(new Path2D('M-18 219 Q-45 224 -49 236 L-47 241 L18 240 L16 219Z'),K);
     line(-12,219,10,219,5,U)
   },d*27,-241,d*.049);
   const p=new Path2D('M-42 -451 Q-58 -332 -119 -216 Q-27 -181 105 -217 Q54 -303 44 -451Z');
   paint(p,D,K,2);
   for(let j=-4;j<5;j++)line(j*8,-398,j*22,-212+Math.abs(j)*-3,3,j%3===1?R:U);
   paint(new Path2D('M-115 -223 Q-21 -187 101 -224'),null,U,7);
   pic('C02',-20,-494,282,0);
 },x,y,lean,h/636)
}
function points(q){
 const {g,t,b,group,txt,box,title,voice,line,dot,poly,ring,star,cross,paint,pointer,type,trim}=q;
 const scatter=e(b,0,1.68),birth=e(b,1.91,3.84),lift=e(b,3.56,5.93),end=e(b,7.52,8.45);
 if(b<3.92){
   const {cx,cy}=HANDOFF;
   for(let j=0;j<12;j++){
     const [x,y]=initials[j];
     const k=Math.hypot(x-cx,y-cy);
     group(()=>{
       const p=new Path2D('M0 -16 C-29 -'+(k*.31)+' -29 -'+(k*.84)+' 0 -'+k+' C29 -'+(k*.84)+' 29 -'+(k*.31)+' 0 -16Z');
       paint(p,R,W,3)
     },cx,cy,Math.atan2(y-cy,x-cx)+T/4,1-scatter*.48,1-e(b,.14,1.1));
     const [a,c]=polar(cx,cy,433+28*Math.sin(j*5+t),j*T/12+.1);
     dot(mix(x,a,scatter),mix(y,c,scatter),5+3*scatter,R)
   }
   dot(cx,cy,30*(1-scatter),R);
   if(!stipple)stipple=constellate();
   group(()=>{
     for(const [x,y,c,r,v] of stipple){
       const p=initials[Math.floor(r*12)],k=out(b,.15+v*.43,1.65+v*.39);
       const u=mix(p[0],x,k)+Math.sin(k*Math.PI)*(r-.5)*445;
       const w=mix(p[1],y,k)+Math.sin(k*Math.PI)*(v-.5)*275;
       dot(mix(u,960+(Math.round((x-960)/57)*57)*1.5,birth),mix(w,y,birth),1.7+2.6*r,c);
     }
   },0,0,0,1,e(b,.16,1.02)*(1-e(b,2.77,3.84)));
 }
 group(()=>{
   trim();title(9,'POINT SET');
   if(b<3.69){
     type(q.lit(13).split(/\s+/).slice(0,3).join(' '),116,405,89,480,serif,K,550,true,-2,'left');
     type('set',106,574,216,475,serif,K,900,false,-6,'left');
     line(111,616,508,616,2);star(520,616,9,R);
     type('of points',112,715,92,497,serif,K,550,true,-2,'left');
     txt('P = { x, y, z }',1588,514,30,mono,K,'center',600,2);
     for(let i=0;i<5;i++){line(1452,555+i*13,1722-i*29,555+i*13,1.3,G);dot(1452,555+i*13,2.2,K)}
   }
 },0,0,0,1,e(b,.35,1.36)*(1-e(b,3.25,3.68)));
 if(b>2.15){
   const [px,py]=firstStroke(t);
   const theta=.42+.38*lift+.19*e(b,5.7,7.35);
   function project(x,y,z){
     const X=x*Math.cos(theta)-z*Math.sin(theta),Z=x*Math.sin(theta)+z*Math.cos(theta);
     const k=233/(1+.12*Z);
     return [960+X*k,462+(y*.87-Z*.33)*k]
   }
   group(()=>{
     for(let i=0;i<=12;i++){
       const a=i/6-1;
       for(const s of [-1,1]){
         line(...project(a,1,s),...project(a,1,-s),1.25,L);
         line(...project(-s,1,a),...project(s,1,a),1.3,L)
       }
     }
     // The first stroke opens into a ruled plane with one free edge.
     const fold=e(b,4.08,5.46);
     const pane=[[-1,1,1],[1,1,1],[1,1-fold*2,1],[-1,1-fold*2,1]].map(p=>project(...p));
     const plate=poly(pane,'rgba(255,235,206,.51)',R,1.5);
     q.hatch(plate,440,60,1020,840,14,'#a44a1a',-.66,1.23);
     for(let i=0;i<8;i++){
       const c=[i&1?1:-1,i&2?1:-1,i&4?1:-1];
       const a=project(...c);
       for(let k=0;k<3;k++)if(c[k]===-1){
         let p=c.slice();p[k]=1;
         const d=project(...p),r=out(b,3+i*.18+k*.19,4.63+i*.18);
         line(...a,mix(a[0],d[0],r),mix(a[1],d[1],r),i%3===0?3:2,k===2?R:K)
       }
       dot(...a,7,W);ring(...a,7,2.5);dot(...a,3,R)
     }
     const anchor=project(0,-1,0);
     // The subject sits on the fixed axis. The projected plane turns under her feet.
     for(let j=0;j<3;j++){
       const path=new Path2D();
       for(let i=0;i<=96;i++){
         const a=i*T/96,r=.28+j*.046;
         path.lineTo(...project(r*Math.cos(a),-1,r*Math.sin(a)))
       }
       paint(path,j?null:W,j===1?R:K,1.6)
     }
     for(let d of [-1,1]){
       line(822,132+d*31,878,132+d*31,1.6);line(1042,132+d*31,1098,132+d*31,1.6);
       star(960+d*139,132,9,R)
     }
     stand(q,...anchor,224,0);
     for(const j of [-1,1]){
       const x=960+j*560;
       line(x,246,x,762,1.4,G);
       for(let i=0;i<24;i++)line(x,246+i*22,x+j*(i%6?9:28),246+i*22,1.35);
       const X=x+184*j;
       ring(X,469,103,1.8,K);q.ticks(X,469,106,48,13,.11,K);
       for(let h=-2;h<=2;h++)line(X-82,469+h*30,X+82,469+h*30,1,L);
       group(()=>{
         const p=Array.from({length:4},(_,i)=>polar(0,0,76,i*T/4));
         if(j<0){poly(p,null,K,2);line(...p[0],...p[2],2,R);line(...p[1],...p[3],2,R)}
         else {q.ellipse(0,0,76,47,0,2,K);q.ellipse(0,0,76,24,Math.PI/2,2,R)}
         for(const [x,y] of p)dot(x,y,4)
       },X,469,j*(theta-.3));
       txt(j<0?'X • Y':'Y • Z',X,645,21,mono,K,'center',600,2);
       star(X,296,12,R)
     }
   },0,0,0,1,e(b,2.67,4.06)*(1-end));
   if(b<6.97){
     const curve=new Path2D();
     for(let a=30.99;a<t;a+=.012)curve.lineTo(...firstStroke(a));
     paint(curve,null,R,3.5);dot(px,py,9,R);ring(px,py,17,2);
     group(()=>pointer(px,py,1.05),0,0,0,1,e(b,2.15,2.99)*(1-e(b,6.46,6.96)));
   }
   if(b>3.54&&b<6.88)group(()=>voice(14,960,982,87,1480),0,0,0,1,1-e(b,6.58,6.88));
   group(()=>{
     const h=1-e(b,6.44,7.05);
     g.font='900 183px '+serif;g.letterSpacing='-5px';
     const words=['DI','MEN','SION'],width=words.map(s=>g.measureText(s).width);
     let x=960-width.reduce((a,b)=>a+b)/2;
     for(let i=0;i<3;i++){
       const d=[-1,1,-.68][i];
       group(()=>txt(words[i],x,977,183,serif,K,'left',900,-5),h*d*85,h*d*95);
       x+=width[i]
     }
   },0,0,0,1,e(b,6.55,6.97)*(1-end));
   if(end>0)group(()=>{ring(960,499,263,3);q.ticks(960,499,268,96,24,.12*t);ring(960,499,224,2,R);q.flower(960,499,57,.12*t,R,W)},0,0,0,1,end)
 }
}
function circle(q){
 const {t,b,group,line,star,dot,ring,ticks,ellipse,around,pic,txt,voice,type,trim,title,pointer,clip,paint}=q;
 const grow=e(b,.5,2.33),follow=e(b,1.96,6.94),release=e(b,7.14,8),x=960,y=510;
 const turn=-.86+follow*T;
 if(b<2.34)group(()=>{
   pic('C02',1358,607,1018,-.04);
   ring(960,480,83+112*(1-grow),2.4);ticks(960,480,91+112*(1-grow),84,24,-t*.14);
   q.flower(960,480,61,t*.12,R,W);
   type(q.lit(13).split(/\s+/).slice(0,3).join(' '),130,399,93,559,serif,K,500,true,-2,'left');
   type('circle',118,599,208,628,serif,K,900,false,-9,'left');
   line(130,639,692,639,2);star(702,639,11,R)
 },0,0,0,1,1-e(b,1.3,2.31));
 group(()=>{
   const r=341;
   ring(x,y,r+23,2.7);ring(x,y,r+16,1.4);ticks(x,y,r-31,180,44,0,K);ring(x,y,r-42,1.2,G);
   for(let i=0;i<12;i++){
     const a=i*T/12;
     dot(...polar(x,y,r+19,a),5,i%3?K:R);
     group(()=>line(x,y,...polar(x,y,310,a),1.1,L),0,0,0,1,.65)
   }
   for(let i=0;i<4;i++){
     const rot=i*.74+(.5-follow)*.74,ry=83+53*i;
     ellipse(x,y,356,ry,rot,2.7,i%2?K:R);
     ellipse(x,y,350,ry-6,rot,1,G);
     group(()=>{orb(q,331*Math.cos(turn+i*1.8),ry*Math.sin(turn+i*1.8),i===1?31:16,turn*.32,i%2?U:W)},x,y,rot)
   }
   line(839,541,1074,541,3);dot(839,541,6,R);dot(1074,541,6,R);
   q.lace(x,y,205,12,18,-turn*.06,G,3);
   pic('C06_1',x,y-29,449,0);
   const a=polar(x,y,r+16,turn);
   ring(...a,17,3,R,W);dot(...a,6,K);pointer(...a,.96,-.15);
 },0,0,0,1,e(b,1.1,2.32)*(1-release));
 group(()=>{
   trim();title(10,'ORBIT');
   for(const j of [-1,1]){
     const X=x+j*655;
     const ax=158,ay=65;
     ellipse(X,y,ax,ay,j*.36,1.6,G);
     orb(q,X,y,78,t*.24,U);
     ellipse(X,y,ax,ay,j*.36,3,K,null,.04,Math.PI);
     line(X-145,672,X+145,672,1.5);star(X,672,13,R);
     txt(j<0?'r = 1':'2πr',X,740,46,serif,K,'center',700,2,true)
   }
   if(b<6.32)voice(17,960,1007,81,1350)
 },0,0,0,1,e(b,2.17,3.22)*(1-release));
 group(()=>{
   around('CIRCUMFERENCE',x,y,398,-T/4,99,2.75,K,serif,900);
   around('0°     90°     180°     270°     360°',x,y,432,T/4,24,-1.96,K,mono,700)
 },0,0,0,1,e(b,5.97,6.41)*(1-release));
 if(release>0)group(()=>{
   const p=new Path2D();
   for(let i=0;i<=280;i++){
     const k=i/280,a=k*T;
     p.lineTo(mix(x-341*Math.cos(a),123+k*1674,release),mix(y+341*Math.sin(a),532-172*Math.sin(2*a),release))
   }
   paint(p,null,R,5.5)
 },0,0,0,1,release)
}

// The support follows the analytic derivative so the arrow never floats off the line.
export function secondStroke(t){
 const u=e(t,37.15,39.88),a=e(t,39.79,40.31);
 const k=.085+u*.735+.04*Math.sin(a*T);
 return [123+k*1674,532-172*Math.sin(2*T*k),-172*2*T/1674*Math.cos(2*T*k)]
}
function sine(q){
 const {b,t,line,paint,group,txt,type,dot,ring,pointer,pic,trim,title,voice,star,box}=q;
 const fly=e(b,5.1,6.96),[x,y,m]=secondStroke(t);
 group(()=>{
   trim();title(11,'SINE');
   line(105,532,1815,532,1.7,G);line(960,270,960,806,1.7,G);
   for(let j=0;j<=64;j++){
     const px=123+j*1674/64,py=532-172*Math.sin(j*T/32);
     line(px,532,px,py,1.2,L);dot(px,532,j%8===0?4:1.6);
     if(j%16===0)txt(j===0?'0':(j===16?'π':j/16+'π'),px,572,22,serif,K,'center',600);
   }
   for(let l=1;l<=14;l++){
     const f=new Path2D();
     for(let n=0;n<=192;n++){
       const u=n/192;
       f.lineTo(123+u*1674,532-(172-l*6)*Math.sin(2*T*u-.045*l*Math.sin(b*1.03))+.3*l)
     }
     paint(f,null,l%3===0?G:'#aaa39c',l%3===0?1.6:1.1)
   }
   for(let j=0;j<4;j++){
     const px=123+(j+.5)*418.5;
     const py=532-(j%2?-172:172);
     ring(px,py,7.5,2,K,W);dot(px,py,3.8,R)
   }
   const w=new Path2D();
   for(let k=0;k<=1;k+=.002)w.lineTo(123+k*1674,532-172*Math.sin(2*T*k));
   paint(w,null,R,6);
   if(b<3.3)type(q.lit(19),960,227,123,1260,serif,K,650,true,-2);
   if(b>=3.3)voice(20,960,219,90,1410);
   group(()=>{
     const ax=380;
     pic('C02',ax,816,418,0);
     line(ax-156,794,ax-156,532,2,K);star(ax-156,532,11,R)
   },0,0,0,1,e(b,.62,1.5));
   group(()=>{
     const a=1.02*Math.sin(b*1.17);
     ring(0,0,91,2,K);q.ticks(0,0,96,72,19,0,G);
     line(-111,0,111,0,1.4);line(0,-111,0,111,1.4);
     const [u,v]=polar(0,0,91,a);
     line(0,0,u,v,3.5,R);line(u,v,u,0,2,K);dot(u,v,7,K)
   },1619,874);
   const length=168+42*arc(2.8,5.4,b);
   group(()=>{
     line(-length,0,length,0,6,K);
     for(let j=-14;j<=14;j++)line(j*14,7,j*14-10,23,1.65,K)
   },x,y,Math.atan(m));
   line(716,932,832,932);line(1090,932,1206,932);star(702,932,9,R);star(1220,932,9,R);txt("y′ = cos x",958,949,50,serif,K,'center',600,1,true);
 },0,0,0,1,1-e(b,5.89,6.95));
 // Project the line family into a corridor around the same contact.
 const vanish=[1054,456];
 for(let i=0;i<26;i++){
   const s=(i+.5)/26,xx=123+1674*s,yy=532-172*Math.sin(2*T*s),k=-1.29*Math.cos(2*T*s);
   const z=1/(1+.24*i);
   const px=mix(xx,vanish[0]+(i%2?1:-1)*868*z,fly),py=mix(yy,vanish[1]+301*z,fly);
   group(()=>{
     const h=mix(102,680*z,fly);
     line(-h,0,h,0,i%3?1.7:2.8,i%4?G:R)
   },px,py,mix(Math.atan(k),Math.PI/2,fly),1,e(b,3.89+i*.045,5.64));
 }
 if(fly>0)group(()=>{
   for(let i of [-1,1])for(let j of [-1,1])line(...vanish,1054+1100*i,456+j*584,2,K);
   for(let i=0;i<12;i++){
     const z=1/(1+.35*i);
     line(1054-z*871,456-371*z,1054+z*871,456-371*z,2);
     line(1054-z*871,456+621*z,1054+z*871,456+621*z,2)
   }
   for(let s of [-1,1])for(let i=0;i<18;i++){
     const xx=1054+s*(195+33*i),l=55+i*15;
     line(xx,456-l,xx,456+l,1.3,i%3?G:K)
   }
   box(181,724,1558,251,W);line(181,724,1739,724,3);line(181,975,1739,975,3);
   type('TANGENTS',960,931,235,1503,serif,K,920,false,-7)
 },0,0,0,1,e(b,6.08,6.67));
 const X=mix(x,1054,fly),Y=mix(y,456,fly);
 ring(X,Y,17,2.6,K,W);dot(X,Y,9,R);pointer(X,Y-28*arc(3,3.55,b),1.14)
}
function twig(q,x,y,len,angle,depth,age,sign){
 if(age<=0||depth===0)return;
 const k=out(age,0,.9),[u,v]=polar(x,y,len*k,angle);
 q.line(x,y,u,v,Math.max(1.2,depth*1.2),depth===2?R:K);
 if(depth>3){q.ring(u,v,depth*1.45,1.5,K,W);q.dot(u,v,depth*.67,R)}
 if(depth===1){q.star(u,v,4.4,R);return}
 twig(q,u,v,len*.69,angle+sign*.48,depth-1,age-.66,sign);
 twig(q,u,v,len*.65,angle-sign*.69,depth-1,age-.84,-sign);
}
export function limit(q){
 const {b,t,group,pic,trim,title,box,line,star,ring,txt,voice,type,click,lozenge}=q;
 const k=e(b,.1,2.17),stop=e(b,4.36,5.92);
 trim();title(12,'LIMIT');
 group(()=>{
   for(let i of [-1,1])for(let j of [-1,1])line(1054,456,1054+1100*i,456+j*584,2);
 },0,0,0,1,1-k);
 for(const i of [-1,1]){
   for(let j=0;j<2;j++)twig(q,960+i*(231+j*140),737,193+j*14,-Math.PI/2+i*(.27+j*.48),8,Math.min(b,6)*1.24-j*.4,i)
 }
 if(b<5.91)voice(b<3.43?22:23,960,174,91,1240);
 const dx=e(b,6,8.47);
 pic('C02',1101,524,466,0);
 line(101,746,1819,746,3);line(101,752,1819,752,1.5);star(100,749,13,R);star(1820,749,13,R);
 group(()=>{
   lozenge(823,572,237,99,stop>.98?R:W);
   type('STOP',823,596,61,201,serif,stop>.98?W:K,900)
 },0,7*arc(5.73,6.22,b),0,1,e(b,3.55,4.44));
 click(mix(1054,880,stop),mix(456,588,stop),43.51,1.03);
 if(b>5.57)group(()=>{
   type('LIMITATIONS',960,962,213,1572,serif,K,900,false,19*(1-out(b,5.64,6.42))-4);
   line(177,1005,1743,1005,2,R)
 },0,0,0,1,e(b,5.57,6.09))
}
