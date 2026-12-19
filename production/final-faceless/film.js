const {createCanvas,loadImage,Path2D,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs');
const W=1280,H=720,S=1.5,pi=Math.PI,tau=pi*2,{sin,cos,pow}=Math;
const K='#161518',O='#e35420',P='#fffefa',C='#ffe8ce',R='#d52437',G='#89878a',L='#d2cfc8';
const sans='DejaVu Sans',ser='DejaVu Serif',jp='Noto Serif CJK JP',mono='DejaVu Sans Mono',cond='Barlow Condensed';
let c,front,reach,title,f,t,i,n,art={},canvas=createCanvas(W*S,H*S)
const sat=x=>Math.max(0,Math.min(x,1)),smooth=x=>sat(x)**2*(3-2*sat(x)),e=(a,b)=>smooth((t-a)/(b-a)),q=(a,b)=>smooth((f-a)/(b-a));
function group(fn){c.save();fn();c.restore()}
function box(x,y,w,h,col=K){c.fillStyle=col;c.fillRect(x,y,w,h)}
function frame(x,y,w,h,col=K,a=1){c.strokeStyle=col;c.lineWidth=a;c.strokeRect(x,y,w,h)}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function path(d,col=K,a=0){let p=new Path2D(d);if(a){c.strokeStyle=col;c.lineWidth=a;c.stroke(p)}else{c.fillStyle=col;c.fill(p)}}
function line(x,y,X,Y,col=K,a=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=a;c.stroke()}
function dot(x,y,r,col=K,a=0){c.beginPath();c.arc(x,y,r,0,tau);if(a){c.strokeStyle=col;c.lineWidth=a;c.stroke()}else{c.fillStyle=col;c.fill()}}
function txt(s,x,y,h,col=K,face=mono,align='left',style='bold',max=1800){c.font=style+' '+h+'px "'+face+'"';c.fillStyle=col;c.textAlign=align;c.fillText(s,x,y,max)}
function big(s,x,y,w,h,col=K,face=cond){group(()=>{c.font='bold 200px "'+face+'"';let m=c.measureText(s);c.translate(x,y);c.scale(w/m.width,h/m.actualBoundingBoxAscent);txt(s,0,m.actualBoundingBoxAscent,200,col,face)})}
function cache(key,fn,w=W,h=H){if(!art[key]){let save=c,a=createCanvas(Math.round(w*S),Math.round(h*S));c=a.getContext('2d');c.scale(S,S);fn();c=save;art[key]=a}return art[key]}
function draw(a,x=0,y=0,w=W,h=H){c.drawImage(a,x,y,w,h)}
function flower(x,y,r,col=O,ang=0){group(()=>{c.translate(x,y);c.rotate(ang);for(let j=0;j<12;j++){path('M0 0 Q-'+r*.28+' '+(-r*.52)+' 0 '+(-r)+' Q'+r*.28+' '+(-r*.52)+' 0 0',col);c.rotate(tau/12)}dot(0,0,r*.29,P);dot(0,0,r*.21,col)})}
function cross(x,y,col=K,r=6){line(x-r,y,x+r,y,col);line(x,y-r,x,y+r,col)}
function print(x,y,w,h,col='#22222236',pitch=6){let pat=cache('p'+col+pitch,()=>{dot(pitch/2,pitch/2,1.05,col)},pitch,pitch);let a=c.createPattern(pat,'repeat');box(x,y,w,h,a)}
function cursor(x,y,k=1,cl=K){group(()=>{c.translate(x,y);c.scale(k,k);let d='M0 0 L1 43 L12 33 L21 52 L29 48 L20 30 L35 30Z';path(d,cl==K?P:K,3);path(d,cl)})}
const word="EXECUTION"
function local(x,y,angle,s,fn){group(()=>{c.translate(x,y);c.rotate(angle);c.scale(s,s);fn()})}
function alpha(a,fn){if(a>0)group(()=>{c.globalAlpha*=sat(a);fn()})}
const mid=(s,x,y,h,col=K,face=mono)=>txt(s,x,y,h,col,face,'center')
function register(x,y){dot(x,y,9,K,1);cross(x,y,K,15);dot(x,y,2,O)}
function wheel(x,y,r,a,col=K){local(x,y,a,r/100,()=>{dot(0,0,100,P);dot(0,0,96,col,7);dot(0,0,81,col,2);for(let h=0;h<8;h++){c.rotate(pi/4);box(-4,21,8,58,col)}dot(0,0,24,col);dot(0,0,8,P)})}
let sit,med,fr,modern
function seated(x,y,h,grey=false){let w=h/2;c.drawImage(sit,512,0,512,1024,x-w/2,y,w,h)}
function pose(a,x,y,h){draw(a,x,y,a.width/a.height*h,h)}
function stars(x,y,r=10){cross(x,y,K,r);dot(x,y,r*.72,K,1);dot(x,y,r*.22,O)}
function spoke(x,y,r,a,col=K){local(x,y,a,r/100,()=>{dot(0,0,101,P);dot(0,0,98,col,4);dot(0,0,81,col,2);for(let h=0;h<36;h++){c.rotate(tau/36);box(-2,84,4,10,col);if(!(h%6))box(-4,16,8,64,col)}dot(0,0,24,col);dot(0,0,9,P)})}
function trace(d,len,col=R,w=2){if(len>0)group(()=>{c.setLineDash([len,10000]);path(d,col,w)})}
function corners(x,y,w,h){frame(x,y,w,h,R,1.8);for(let X of [x,x+w/2,x+w])for(let Y of [y,y+h]){box(X-6,Y-6,12,12,P);frame(X-6,Y-6,12,12,R,2)}}
function row(x,y,count,ang,inc,col=K){local(x,y,ang,1,()=>{for(let h=0;h<count;h++)box(h*inc,0,1.3,h%5?7:15,col)})}
function ribbon(k){box(0,0,W,H,P)
for(let d of [-1,1])local(640,360,0,1,()=>{c.scale(d,1)
for(let j=0;j<4;j++)path('M'+(321+j*24)+' 380 V-62 Q'+(321+j*24)+' -203 0 '+(-312-j*22),K,j==0?10:2)
for(let h of [434,608]){box(h,-370,26,740);box(h+8,-370,3,740,P)}
for(let j=0;j<4;j++){let y=-345+j*193;line(460,y,607,y,K,9);line(460,y-15,607,y-15,K,2);line(460,y,607,y+183,K,1.3);spoke(534,y+93,69,k*(j%2?1:-1))}
box(297,-103,54,310);for(let y of [-64,28,120]){dot(323,y,16,P);dot(323,y,9,K);line(317,y,329,y,O,2)}})
spoke(640,153,87,k*.18);flower(640,153,53,O,k*.18)
for(let j=0;j<3;j++){let y=302+j*87;box(340,y-39,600,78,K);box(352,y-32,576,52,P);box(608,y-34,64,67,O);for(let l=0;l<8;l++)line(352,y-33+(l*9+k*27)%69,928,y-33+(l*9+k*27)%69,K,1);for(let d of [355,913])box(d,y-34,11,69,K)}
path('M399 514H881L1100 740H180Z',P);path('M399 514H881L1100 740H180Z',K,3);path('M608 515H672L709 740H571Z',O)
for(let l=0;l<10;l++){let y=(l*28+k*47)%280;for(let d of [-1,1])dot(640+d*(217+y*.85),523+y,4.4+y/45)}
}
function control(){
let a=e(0,.81),j=i-64
if(i==70){let z=1+2.55*e(.33,1);local(640,360,0,z,()=>{c.translate(-640,-360);ribbon(t*3+1);group(()=>{clip(0,230,1280,194);let y=270+162*e(.24,.86);box(150,y-12,980,168,P);for(let l=0;l<12;l++){let h=Math.sin((l/12)*pi);group(()=>{clip(141,y+l*12,998,12.1);big(word,170-18*h,y,940+36*h,142,R,'Oswald')})}})});return}
let pts=[[555,306],[819,271],[443,421],[731,377],[495,238],[588,404],[638,563]]
let [x0,y0]=pts[j],[x1,y1]=pts[j+1],x=x0+(x1-x0)*a,y=y0+(y1-y0)*a-54*sin(pi*a)
if(j==0){big('EIN',-60+108*a,64,1158,597,K,sans);pose(med,856,178,550);for(let h=0;h<18;h++)local(x,y,h*tau/18,1,()=>line(27,0,75+442*(1-a),0,R,1.8));dot(x,y,28,R,3);box(52,674,792,7,R)}
if(j==1){box(640,0,640,H,R);big('DOS',-86,71,1453,556,P,sans);group(()=>{clip(0,0,640,720);big('DOS',-86,71,1453,556,K,sans)});let w=81+113*a;for(let d of [-1,1])local(640+d*w,0,0,1,()=>{c.scale(d,1);pose(modern,-144,270,468)});line(640,0,640,H,K,5)}
if(j==2){big('TROIS',31,246,1214,338,K,'Oswald');pose(fr,820,237,505);for(let [X,Y] of [[124,147],[444,103],[798,132]]){line(X,Y,x,y,R,5);spoke(X,Y,70,a*pi);dot(X,Y,11,R)}}
if(j==3){big('NE',-80,-70,1400,840,K,sans);pose(front,15,179,552);local(x,y,-.59*a,1,()=>{c.transform(1,0,.38*a,1,0,0);corners(-21,-14,246,317);cursor(0,0,5.4,P)})}
if(j==4){big('FEM',5,48,1252,611,K,sans);pose(reach,596,119,623);for(let h=0;h<5;h++)line(612+h*28,333+h*9,x-185+84*h,y-79,R,2.3);draw(title,x-181,y-102,362,204);corners(x-181,y-102,362,204)}
if(j==5){ribbon(t);let b=e(.51,1);for(let k=0;k<6;k++)local(640+(5-k)*91*(1-a),341-(5-k)*54*(1-a)+424*b,-.062*(5-k)*(1-a),1,()=>{box(-325,-182,650,364,P);frame(-325,-182,650,364,K,3);big(['EIN','DOS','TROIS','NE','FEM','LIU'][k],-278,-102,420,211,K,sans);pose(front,125,-105,260);for(let u=-154;u<171;u+=30)for(let d of [-1,1])dot(d*306,u,4)})}
if(j<5){row(46,25,35,0,7);box(1066,12,171,40,P);txt('0'+(j+1)+'   /   06',1224,41,21,K,mono,'right')}
path('M'+x0+' '+y0+' Q'+((x0+x)/2)+' '+(y-94)+' '+x+' '+y,R,3);if(j!=3)cursor(x,y,1.13)
}
function stock(id,tag){for(let x of [56,1224])for(let y of [52,668])stars(x,y);txt('0'+id+'   /   '+tag,91,58,15);row(927,45,35,0,7);for(let h=0;h<3;h++)box(89+41*h,663,38,9,[K,O,R][h]);txt('W  .  E     +     0'+id,1189,673,14,K,mono,'right')}
const heart='M0 191 C-36 153 -208 45 -208 -75 C-208 -201 -61 -212 0 -117 C61 -212 208 -201 208 -75 C208 45 36 153 0 191Z'
function belt(x,offset,col=K,ink=P){
 box(x-18,-1,36,722,col)
 for(let j=-1;j<26;j++){let y=30*j+offset%30;box(x-6,y,12,13,ink);line(x-14,y+21,x+14,y+21,ink)}
}
function gauge(x,y,r,p,col=K,bg=P){
 local(x,y,0,r/100,()=>{dot(0,0,100,col);dot(0,0,93,bg);dot(0,0,85,col,2)
 for(let j=-24;j<=24;j++)local(0,0,j*pi/32,1,()=>box(-1,-82,j%4?2:4,j%4?9:18,j>15?R:col))
 local(0,0,p,1,()=>path('M0 -71L6 18H-6Z',O));dot(0,0,12,col);dot(0,0,5,bg);box(-26,45,52,12,col);for(let j=0;j<5;j++)box(-22+j*10,47,6,8,j<4?O:bg)})
}
function footer(name,id,inv=false){
 let b=inv?P:K,h=inv?K:P
 box(0,551,W,169,b);box(0,555,W,2,h)
 big(name,177,574,926,123,h,'Oswald')
 for(let x of [87,1193]){dot(x,635,59,h,2);local(x,635,n*.009,1,()=>{for(let j=0;j<60;j++){c.rotate(pi/30);box(-1,-55,2,j%5?4:11,h)}})}
 mid('0'+id,87,650,43,h);flower(1193,635,37,O,n*.017)
}
function relay(a,b){
 box(0,0,W,H,K)
 for(let d of [-1,1])local(640,273,0,1,()=>{
 c.scale(d,1)
 for(let j=0;j<5;j++)dot(0,0,187+j*18,j==2?O:P,j==2?5:1)
 local(0,0,n*.005*d,1,()=>{for(let j=0;j<120;j++){c.rotate(tau/120);box(-1,207,2,j%5?8:28,P)}})
 for(let j=0;j<13;j++){
 let y=(j-6)*39,x=383+84*cos(y*.006),v=d<0?1:1-smooth((b-.035*Math.abs(j-6))*2.4)
 let cable='M'+x+' '+y+' C'+(x-134)+' '+y+' 246 '+y*.32+' 0 '+y*.48
 path(cable,K,13);path(cable,v>.05?P:'#494448',6)
 group(()=>{clip(d<0?Math.max(0,500-675*a):0,-280,550,560);c.setLineDash([42,37]);c.lineDashOffset=-d*n*4;path(cable,d<0?O:v>.3?R:K,4)})
 line(x,y,603,y,P,2);box(x-8,y-16,98,33,P);box(x-5,y-12,90,25,K);dot(x+9,y,9,v>.25?O:G);dot(x+9,y,4,K)
 for(let l=0;l<8;l++)box(x+25+l*7,y-8,4,16,l<6+2*sin(n*.13+j)&&v>.4?P:'#423f42')
 dot(588,y,8,P,2);cross(588,y,P,5)
 }
 belt(622,n*3,P,K)
 })
 let tip='M-92 -155V130L-29 71L30 191L92 161L31 46H143Z'
 local(640,258,0,1,()=>{local(-18*a,0,0,1,()=>path(tip,O));path(tip,K,16);path(tip,P);group(()=>{c.setLineDash([5,5]);path(tip,G,2)});register(-92,-155)})
 if(b>0)for(let j=0;j<3;j++)dot(548,279,6+((b*93+22*j)%66),R,2)
 footer('STIMULATIONS',1)
}
function portrait(){
 let v=e(0,.26),s=e(.18,.79)
 if(v<1)relay(1,1)
 group(()=>{clip(0,0,v*W,H);box(0,0,W,H,O);print(0,0,W,H,'#16151848',5)
 big('OFF',47+12*s,177,424,332,P,'Oswald')
 for(let j=0;j<3;j++)dot(825,299,287+j*16,K,j==1?6:2)
 local(825,299,s*.4,1,()=>{for(let j=0;j<144;j++){c.rotate(tau/144);box(-1,-317,2,j%6?9:31,K)}})
 for(let j=0;j<11;j++){
 let y=80+j*54,d='M0 '+y+' H230 Q355 '+y+' 427 '+(296+j*7)+' H733'
 path(d,K,5);dot(230,y,9,K);dot(230,y,5,O);group(()=>{clip(275+470*(1-s),0,W,H);path(d,P,5)})
 }
 local(819,296,0,1+.125*s,()=>{draw(front,-337,-282,675,900)
 })
 belt(22,n*3);belt(1258,n*3)
 for(let j=0;j<3;j++)gauge(1167,136+j*221,67,1.8*sin(f*.08+j))
 })
 let u=e(.69,1);if(u>0)group(()=>{clip(0,720*(1-u),W,720);pressure(0,f-139);box(0,720*(1-u),W,8,K);for(let j=0;j<40;j++)box(j*33,720*(1-u)-sin(j*17)**2*50*sin(u*pi),25,52*sin(u*pi),K)})
}
function pressure(v,h){
 let ph=h*.083
 box(0,0,W,H,P);print(0,0,W,550,'#16151826',6)
 for(let d of [-1,1])local(640,260,0,1,()=>{
 c.scale(d,1)
 box(303,-260,338,561,K)
 for(let j=0;j<4;j++){
 let x=87+49*j,l='M'+x+' -270 V-150 Q'+x+' '+(-58+40*j)+' 298 '+(-58+j*40)+' H512'
 path(l,K,31);path(l,P,20);path(l,K,13);group(()=>{c.setLineDash([51,34]);c.lineDashOffset=ph*45;path(l,O,7)})
 box(318,-74+40*j,27,33,P);box(325,-72+40*j,12,29,K)}
 for(let y of [-150,170]){
 for(let j=0;j<3;j++)dot(449,y,91+j*7,P,1)
 gauge(449,y,88,1.9*sin(ph*.8+y)+.24,P,K)}
 for(let j=0;j<18;j++){let y=-243+j*30;box(571,y,45,24,P);box(575,y+4,37,16,j>17-v*17?O:K);line(581,y+12,601,y+12,P)}
 for(let x of [289,297,560,626])box(x,-260,3,555,x<301?K:P)
 })
 local(640,260,0,1.18,()=>{
 path(heart,K,25);path(heart,P,18);path(heart,P)
 local(0,0,v*.23,1,()=>path(heart,R,5))
 group(()=>{c.clip(new Path2D(heart));local(0,0,v*.23,1,()=>{let y=127-v*275;box(-300,y,600,465,O);print(-300,y,600,421,'#16151850',4);for(let j=0;j<4;j++)box(-300,y+j*5,600,2,P)})
 for(let d of [-1,1]){
 spoke(d*99,-81,76,d*ph);let x=d*(99+38*cos(ph)),y=-81+39*sin(ph),w=56+25*sin(ph)
 line(x,y,d*65,w,K,18);line(x,y,d*65,w,P,7);dot(x,y,10,K);dot(x,y,5,O);frame(d*65-32,11,64,99,K,5);box(d*65-31,w-11,62,22,K);line(d*65-26,w,d*65+26,w,P,2)}
 })
 path(heart,K,7);box(-68,-35,136,62,K);mid('99%',0,11,44,P);box(-21,156,42,48,K);box(-13,161,26,45,O)
 })
 for(let j=0;j<5;j++){let x=628+j*6;box(x,493,6,227,O);box(x,501+(h*6+j*17+2000)%105,2,34,P)}
 footer('SATISFACTION',2,true)
}
function spill(){
 let a=e(0,.43),b=e(.56,.98)
 if(a<1)pressure(.94,f+82)
 group(()=>{clip(0,720*(1-a),W,720);box(0,0,W,H,K)
 for(let x of [88,1179]){belt(x,n*3,P,K);for(let y of [90,270,450,630])spoke(x,y,67,n*.018+y)}
 for(let j=0;j<6;j++)dot(777,332,262+j*18,j==3?O:P,j==3?6:1)
 for(let j=0;j<17;j++){let y=36+j*41;line(189,y,438,y,P,1);box(196,y-9,38,18,j<15?O:P);for(let h=0;h<18;h++)box(245+h*8,y-6,4,12,h<9+8*sin(f*.08+j*.3)?P:'#494448')}
 dot(777,332,250,P);print(543,160,420,338,'#16151836',6)
 draw(reach,457,45,679,668)
  c.translate(58,0);for(let j=0;j<3;j++){let x=318+57*j;box(x,0,39,158,P);box(x+6,0,27,153,K);box(x+15,0,9,150,O);box(x-5,148,49,31,P);box(x+3,155,33,15,K)}
 path('M291 180H481L454 227H319Z',O);box(363,227,45,33,P)
 let x=386+10*sin(f*.05)
 for(let j=0;j<5;j++){let y=252+((f*7+j*99)%495);if(y<696-482*b){dot(x,y,12-j,O);path('M'+x+' '+(y-32)+'l-10 32h20Z',O)}}
 let px=386,py=259+246*smooth(b/.73)
 path('M386 252V'+py,O,10)
 trace('M386 505V563Q386 607 342 607H132V361H-58',850*smooth((b-.73)/.27),P,13)
 trace('M386 505V563Q386 607 342 607H132V361H-58',850*smooth((b-.73)/.27),K,6)
 if(b>.2)dot(386,py,13,O)
 })
}
function core(){
 let a=e(0,.82),p=1+.18*e(.1,.68)
 box(0,0,W,H,K)
 for(let j=0;j<7;j++){let y=50+75*j,lit=j==Math.floor(a*6)%6
 box(29,y-29,258,60,lit?O:P);box(88,y-25,195,52,K);mid('0'+(j+1),59,y+9,25,K);txt(['LOAD','INPUT','CALL','CHECK','WRITE','GOTO 01','EXIT'][j],107,y+8,25,j==6?G:P)
 let d='M287 '+y+'H'+(310+j*11)+' L451 '+(207+j*25)+' H536';path(d,lit?O:j==6?G:P,lit?8:2)}
 frame(402,39,828,468,P,3);frame(410,47,812,452,P,1)
 for(let j=0;j<50;j++)for(let y of [11,513])box(418+16*j,y,8,22,j%4?P:O)
 for(let j=0;j<27;j++)box(1236,52+j*17,33,9,j%5?P:O)
 local(815,274,0,p,()=>{
 dot(0,0,186,K);dot(0,0,181,P,2);dot(0,0,171,O,3)
 for(let j=0;j<84;j++)local(0,0,tau*j/84+a,1,()=>box(-1,-180,2,j%7?5:23,P))
 for(let d of [-1,1]){spoke(d*199,0,92,d*3*a);dot(d*199,0,66,K);flower(d*199,0,53,O,-d*a*3)}
 let xy=u=>[289*sin(u*tau),105*sin(u*tau*2)]
 for(let j=4;j>=0;j--){let l=new Path2D();for(let h=0;h<=180;h++){let [x,y]=xy(h/180);l.lineTo(x,y+j*10-20)}c.strokeStyle=P;c.lineWidth=10;c.stroke(l);c.lineWidth=6;c.strokeStyle=j?K:O;c.stroke(l)}
 let [x,y]=xy(a);dot(x,y-20,25,R);cursor(x,y-20,1.12,P)
 })
 footer(word,3)
}
function eclipse(){
let a=e(0,.52),v=e(.27,.61),u=e(.61,.84),phase=f*pi/110
// The face is the optical centre. The drum moves independently of the paper.
function dial(r,ang,col,steps){
 local(0,0,ang,1,()=>{dot(0,0,r,col,2);dot(0,0,r-23,col,1)
 for(let j=0;j<steps;j++){c.rotate(tau/steps);box(-1,-r,j%5?1.3:4,j%5?9:21,col)}
 })
}
function orbit(angle,ry,r,col,front){
 local(0,0,angle,1,()=>{group(()=>{clip(-r-20,front?0:-ry-20,2*r+40,ry+20)
 c.beginPath();c.ellipse(0,0,r,ry,0,0,tau);c.strokeStyle=col;c.lineWidth=3;c.stroke()
 let b=phase*1.34+.4;dot(r*cos(b),ry*sin(b),13,col);dot(r*cos(b),ry*sin(b),6,P)})})
}
alpha(1-e(.82,.97),()=>{
box(0,0,W,H,K)
let z=1+1.48*(1-a)
local(640,307+30*(1-a),0,z,()=>{
// two drive drums, vertical escapements
for(let d of [-1,1])group(()=>{
 c.scale(d,1)
 for(let x of [398,426,542,580]){line(x,-470,x,490,P,1);for(let j=-10;j<=10;j++)dot(x,40*j+f%40,3,O)}
 for(let y of [-171,171]){spoke(508,y,83,phase*d);dot(508,y,64,K);dialSide(508,y,55,phase)}
 function dialSide(x,y,r,ang){local(x,y,ang,1,()=>{dial(r,ang,P,30);flower(0,0,26,O)})}
 for(let h=-2;h<=2;h++){let y=h*31;line(348,y*1.8,464,y,P,1.6);box(464,y-12,94,24,P);box(468,y-9,86,18,K);for(let j=0;j<9;j++)box(472+j*9,y-6,6,12,j<4+4*sin(phase+h)?O:P)}
 for(let x of [371,384,596,606])box(x,-430,x==371?6:2,860,P)
})
dot(0,0,369,K);dial(362,phase*.18,P,180);dot(0,0,331,O,4)
for(let j=0;j<12;j++)local(0,0,j*pi/6-phase*.14,1,()=>{txt(('0'+(j||12)).slice(-2),0,-303,19,P,mono,'center');dot(0,-287,3,O)})
// vaulted brass cage
let dome='M-289 258 V-14 C-289 -172 -166 -229 0 -273 C166 -229 289 -172 289 -14 V258Z'
path(dome,P);path(dome,K,8);path(dome,O,2)
group(()=>{c.clip(new Path2D(dome))
print(-295,-280,590,550,'#16151839',5)
for(let j=-5;j<=5;j++){let x=54*j;path('M'+x+' 255 V-5 Q'+x+' -200 0 -270',K,2)}
dot(0,-26,202,R);dot(0,-26,185,K);dot(0,-26,173,O,2)
local(0,-26,-phase*.23,1,()=>{for(let j=0;j<96;j++){c.rotate(tau/96);box(0,-224,1.5,j%4?17:31,K)}})
orbit(-.29,86,337,K,false)
})
for(let d of [-1,1]){line(d*293,-24,d*293,256,P,5);spoke(d*293,-10,28,phase)}
dot(0,-268,31,K);dot(0,-268,29,P,1.5);flower(0,-268,22,O,phase*.28)
group(()=>{clip(-284,-238,568,494);let h=482;draw(front,-h*front.width/front.height/2,-202,h*front.width/front.height,h)})
// shutter bars stop outside the face
for(let d of [-1,1])for(let j=0;j<3;j++){
 let x=d*(284-46*j-58*v),y=-223+27*(2-j)
 path('M'+x+' 257 V-28 Q'+x+' '+y+' 0 -268',K,9)
 path('M'+x+' 257 V-28 Q'+x+' '+y+' 0 -268',P,3)
 box(x-7,144,14,39,K);dot(x,154,4,P);dot(x,173,4,O)}
orbit(-.29,86,337,R,true)
alpha(u,()=>{local(13*u,-16*u,.24*u,1+.08*u,()=>{
 for(let d of [-1,1])for(let j=0;j<9;j++){let y=-128+j*35;path('M'+d*650+' '+y+' H'+d*410+' L'+d*330+' '+y*.56+' H'+d*236,R,3);dot(d*236,y*.56,6,O)}
 path(heart,R,4);dial(314,phase,R,120)
})})
})
// wordmark on the solid lower rail
let y=559+180*(1-v)
box(0,y,W,180,K);box(0,y,W,5,P);box(0,y+10,W,2,O)
big('SIMULATION',214,y+24,852,119,P)
for(let x of [111,1169]){local(x,y+85,phase*.5,1,()=>{dial(55,0,P,50);flower(0,0,26,O)})}
box(0,0,191,49,K);box(1089,0,191,49,K);txt('04   /   WORLD',28,36,15,P);txt('SIM  —  04',1250,36,15,P,mono,'right')
})
alpha(e(.86,.97),()=>{for(let x of [56,1224])for(let y of [52,668])stars(x,y)})
}
function reprint(){
let a=e(0,.94)
if(i==71){
local(640,360,0,3.55-2.55*e(0,.47),()=>{c.translate(-640,-360);ribbon(4+t*3)})
let v=e(.33,.54);for(let x of [504,776])local(x,511-227*v,0,v+.001,()=>register(0,0))
let w=e(.48,1);if(w>0)group(()=>{clip(640-640*w,0,1280*w,H);relay(0,0);for(let d of [-1,1])belt(640+d*(640*w-18),f*4,P,K)})
return}
if(i==72)return relay(e(0,.62),e(.39,.94))
if(i==73)return portrait()
if(i==74)return pressure(.96*e(.01,.79)-.02*e(.81,1),f)
if(i==75)return spill()
if(i==76)return core()
eclipse()
}
