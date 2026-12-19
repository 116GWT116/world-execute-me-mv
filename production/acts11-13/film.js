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
const roman='I II III IV V VI VII VIII IX X XI XII'.split(' '), word='EXECUTION',ticks=[8882,8938,8993,9049,9104,9159,9214,9270,9325,9380,9436,9491,9547]
function local(x,y,angle,s,fn){group(()=>{c.translate(x,y);c.rotate(angle);c.scale(s,s);fn()})}
function alpha(a,fn){if(a>0)group(()=>{c.globalAlpha*=sat(a);fn()})}
function middle(s,x,y,h,col=K,face=mono,style='bold'){txt(s,x,y,h,col,face,'center',style)}
function reg(x,y,r=9){dot(x,y,r,K,1);cross(x,y,K,r*1.6);dot(x,y,2,O)}
function panel(label,id){line(46,58,1234,58);flower(64,33,17,O);txt('WORLD.EXECUTE ( ME )',102,39,15);middle(label,640,40,15);txt(id,1234,40,15,K,mono,'right');line(46,662,1234,662);for(let x of [46,1234])for(let y of [58,662])cross(x,y,K,7);for(let j=0;j<=148;j++)line(48+j*8,671,48+j*8,671+(j%8?4:11),K,.8);box(48,692,40,6,K);box(89,692,40,6,O);box(130,692,40,6,R);txt('PRINT   /   04',1234,703,12,K,mono,'right')}
function gear(x,y,r,a=0,color=K,count=48){local(x,y,a,1,()=>{for(let j=0;j<count;j++){c.rotate(tau/count);box(-r*.028,-r,r*.056,r*(j%4?.068:.133),color)}dot(0,0,r*.94,color,1.6);dot(0,0,r*.86,color,1);dot(0,0,r*.82,color,2)})}
function letters(s,x,y,r,z,span,angle,col,face=cond){[...s].forEach((a,j)=>{let b=angle+span*(j/(s.length-1)-.5);local(x+r*sin(b),y-r*cos(b),b,1,()=>middle(a,0,.32*z,z,col,face))})}
function matrix(j,u){let ac=j==1?1-smooth((u-.24)/.46):0;local(55+137*ac,88+55*ac,1e-6,1+2.62*ac,()=>{for(let h=0;h<10;h++){let x=h%2*127,y=Math.floor(h/2)*22,ok=h+1<j||h+1==j&&u>.49;box(x,y,119,16,ok?'#e8e5de':K);txt('0'.repeat(h<9)+(h+1),x+4,y+12,10,ok?K:P);let a=h+1==j?smooth((u-.15)*3):0;line(x+26,y+8,x+89,y+8,ok?O:P,2);local(x+108,y+8,a*pi/2,1,()=>{dot(0,0,6,ok?O:R);box(-1,-4,2,8,P)})}})}
const gx=555,gy=306
function controls(x,y,size,opacity=1){alpha(opacity,()=>{frame(x,y,size,size*1.3,R,1.6);for(let j of [0,.5,1])for(let k of [0,.5,1])if(j!=.5||k!=.5){box(x+j*size-4,y+k*size*1.3-4,8,8,P);frame(x+j*size-4,y+k*size*1.3-4,8,8,R,2)}})}
function held(){draw(reach,711,110,533,533)}
function cable(a){group(()=>{c.setLineDash([310*a,500]);path('M728 355 C665 355 645 238 555 306',R,2.6)})}
function execute(){let j=ticks.findIndex(v=>v>n),u=(n-ticks[j-1])/(ticks[j]-ticks[j-1]-1),a=smooth(u/.75),b=sin(pi*a),z=roman[j-1]
panel('P E R M I S S I O N S','EXECUTION  [ '+String(j).padStart(2,'0')+' / 12 ]')
box(0,0,0,0);big(z,390,100,510,499,'#e9e7e1',ser)
if(j<=10){for(let x of [59,1221])reg(x,365);line(50,578,1230,578,L);txt('LOCK   /   '+String(j).padStart(2,'0'),63,630,18);middle(u<.49?'[  LOCKED  ]':'[  OPEN  ]',640,632,17,u<.49?R:K);local(1195,619,a*pi/2,1,()=>{dot(0,0,27,K,2);dot(0,0,20,u<.49?R:O);box(-3,-15,6,30,P)})}
group(()=>{clip(36,66,1208,586);switch(j){
case 1:for(let x=62;x<1240;x+=144)line(x,75,x,575,L);big(word,62,248,1156,216,K,sans);box(47,489-285*a,1186,27,R);break
case 2:{let w=1020-526*b;big(word,640-w/2,183, w,375,K,'Oswald');for(let d of [-1,1]){let x=640+d*(w/2+25);box(x-8,178,16,385,R);line(x,369,640+630*d,369,K,12);for(let y of [182,540])dot(x,y,5,P)}break}
case 3:gear(889,356,265,a*pi/2,O,80);big(word,91,241,1098,210,K,'DejaVu Sans Mono');for(let k=0;k<9;k++){let x=145+k*122;box(x,236,5,225,P);line(x,203,x,493,K,.7);cross(x,489,R,5)}box(75,339,1130,6,P);line(79,520,1201,520);txt('R  265.0   ×   90°',920,549,16);break
case 4:for(let k=3;k>=0;k--)local(640,361,k*(1-a)*.021,1-(1-a)*k*.044,()=>big(word,-570+(1-a)*22*k,-104-39*k*(1-a),1140,208,[K,O,R,'#a99a80'][k],'Noto Serif Display'));for(let x of [71,1209])for(let y of [212,510])reg(x,y);break
case 5:{let p=cache('px',()=>{box(0,0,W,H,K);big(word,78,252,1124,208,P,mono)});group(()=>{clip(49,202,1182,332);box(0,0,W,H,K);for(let k=0;k<21;k++)txt('00101011    CALL   0x0A   10001101    R 4   11001000     01001000     IN    10101011   01010001',57,215+k*17-u*34%17,15,k%4?G:O);c.globalCompositeOperation='screen';draw(p);for(let x=72;x<1210;x+=10)line(x,242,x,475,K,1.3);for(let y=242;y<475;y+=10)line(72,y,1210,y,K,1.3)});break}
case 6:local(643,360,0,1,()=>{c.transform(.96-.19*b,-.14*b,0,1,0,0);for(let k=11;k>=0;k--)big(word,-553+5*k*b,-123+5*k,1080,219,k?k%3?K:O:R,'Oswald');gear(344,38,51,u*tau,P,26)});break
case 7:for(let h=0;h<9;h++){let x=150+h*122;local(x,378+(1-a)*(h%2?108:-108),0,1,()=>{if(h==7){dot(0,0,53,R);dot(0,0,26,P);local(0,0,a*pi/2,1,()=>box(-3,-21,6,42,K))}else{middle(word[h],0,45,132,K,'Raleway');box(-44,76,88,8,h%2?O:K);dot(0,-102,12+h%3*4,h%2?K:R)}})}break
case 8:group(()=>{clip(42,198,1196,375);for(let h=0;h<176;h++)local(897,332,h*2.4,1,()=>path('M'+(160+80*sin(h)+90*(1-a))+' 0 L980 -6 L980 6 Z',h%8?K:O));c.transform(1,-.06,-.18,1,120,46);box(56,239,1160,247,P);big(word,84,256,1110,207,K,'Barlow Condensed');box(67,475,1150,13,R)});break
case 9:local(640,360,.35-.55*a,1+1.6*smooth((u-.57)/.43),()=>{c.scale(1,.5+.5*a);gear(0,0,235,a,O,82);letters(word,0,0,181,61,3.8,1.7*a-.72,K);letters('E X E C U T I O N',0,0,145,26,2.8,pi+1.7*a-.72,R);dot(0,0,100,K,1)});break
case 10:for(let h=0;h<15;h++)local(630,356,h*2.4,1,()=>{line(0,0,600,0,G,.6);let d=80+h*10+a*258;box(d,-16,100,32,h%3?K:R);dot(d+18,0,7,P)});big(word,142,296,996,119,K,'Oswald');cursor(gx,gy,5,P);break
case 11:{let k=5-4*a;middle(word,639,554,72,K,'Raleway','normal');cursor(gx,gy,k);controls(gx-6,gy-6,k*43,smooth((u-.4)*4));break}
case 12:middle(word,344,457,63,K,'Noto Serif Display','normal');alpha(smooth(u*4),held);controls(gx-6,gy-6,43,1-a);if(u>.31)cable(smooth((u-.31)/.52));cursor(gx,gy);break
}
});matrix(j,u);txt(z,1214,139,53,K,ser,'right')
}
function spiral(v){let a=v*3.6*pi,r=1-.83*v;return [555-405*r*sin(a),486-180*r*cos(a)-128*v]}
function grid(){for(let x=0;x<=1280;x+=32)line(x,0,x,720,'#e6e4de',.8);for(let y=0;y<720;y+=32)line(0,y,1280,y,'#e6e4de',.8);for(let x=0;x<1280;x+=160)for(let y=0;y<720;y+=160)cross(x,y,'#b7b4af',3)}
function corners(x,y,w,h){frame(x,y,w,h,R,1.5);for(let u of [x,x+w])for(let v of [y,y+h]){box(u-5,v-5,10,10,P);frame(u-5,v-5,10,10,R,2)}}
function roller(y,v){box(0,y,1280,460,K);for(let x of [44,1190]){box(x,y-16,46,138,K);dot(x+23,y+50,14,P);cross(x+23,y+50,R,10)}
group(()=>{clip(90,y,1100,96);box(90,y,1100,96,L);for(let k=0;k<96;k+=3){let a=.8*Math.abs(k-32)/61;box(90,y+k,1100,3,'rgba(20,15,20,'+a+')')}for(let j=-80;j<1100;j+=65)line(90+j,y,90+j+52,y+96,'#24212266',1.5);for(let j=0;j<4;j++)box(90,y+(j*36+v)%144,1100,2,K);for(let x of [103,1146]){box(x,y,29,96,K);box(x+9,y,11,96,O)}});box(0,y+107,W,6,O);txt('M E M O R Y    /    P R E S S',98,y+153,17,P);txt('CMYK     +     FEED',1175,y+153,17,P,mono,'right')}
function control(){
let a=e(.01,.97),v=i<66?0:i==66?a:1,[x,y]=spiral(v),g=i==67?sin(t*pi):0
draw(cache('grid',grid))
if(i<69){panel('T R A N S F O R M','0'+(i-63)+'   /   06');big(['EIN','DOS','TROIS','NE','FEM'][i-64],62,93,438,132,'#ceccc5','Oswald')
alpha(i<67?1:i==67?1-a:0,held)
if(i<=65||i==66)alpha(i<66?1:1-a,()=>cable(1))
if(i==64){let d=1-e(0,.54);line(42,gy,gx-430*d,gy,R);line(1240,gy,gx+450*d,gy,R);line(gx,64,gx,gy-214*d,R);line(gx,663,gx,gy+315*d,R);dot(gx,gy,14+d*25,R,1.8)}
if(i==65||i==66){let z=i==65?e(0,.85):1;c.beginPath();for(let h=0;h<=z*360;h++)c.lineTo(...spiral(h/360));c.strokeStyle=R;c.lineWidth=2.5;c.stroke()
for(let u of [.115,.3,.48,.67,.83,1])if(u<=z){let [px,py]=spiral(u);box(px-5,py-5,10,10,R);if(u==.115&&i==65&&t>.35)for(let h of [-1,1]){line(px,py,px+26*h,py-86*h,R);dot(px+26*h,py-86*h,6,R)}
if(v>=u&&v-u<.24)alpha(1-(v-u)*4,()=>{dot(px,py,8+250*(v-u),O,4);dot(px,py,4+153*(v-u),O,1.3)})}}
if(i<68){if(i==67)corners(x-41-39*g,y-33,92+108*g,114+62*g)
local(x,y,-.92*g,1+2*g,()=>{c.transform(1,0,g*.32,1,0,0);cursor(0,0)});if(i>64||t>.45){box(951,493,274,141,P);frame(951,493,274,141,K);for(let [k,str] of ['X  '+x.toFixed(1)+'   Y  '+y.toFixed(1),'ROT     '+(-53*g).toFixed(1)+' DEG','SCALE   '+Math.round(100+200*g)+' %','PATH    '+Math.round(v*1964)+' PX'].entries())txt(str,973,522+30*k,16,k==1?R:K)}}}
if(i==68||i==69){let u=i==69?1:a,w=92+864*u,h=114+424*u,left=(x-41)*(1-u)+162*u,top=(y-33)*(1-u)+74*u+(i==69?479*e(.12,1):0);group(()=>{clip(left,top,w,h);draw(title,162,top,956,538)});corners(left,top,w,h)
if(i==69){roller(551,128*t);big('LIU',60,78,366,189,K,'Oswald');cursor(x,y+268*e(0,.82))}else cursor(x,y)}
if(i==70){let z=e(.27,1);box(155,0,970,580,P);frame(155,-2,970,600);big(word,182,211+345*z,916,260,R);roller(551,130*t);for(let x of [140,1140])for(let y=0;y<531;y+=28)dot(x,y+f*2%28,5,K)}
}
function strip(j,label){panel('P L A T E    /    0'+j,'F A U L T     +     0'+j);for(let x of [66,1214])for(let y of [90,626])reg(x,y);txt(['','01   /   NEURAL NETWORK','02   /   FEEDBACK','03   /   PROCESSOR','04   /   WORLD MODEL'][j],92,97,14);txt(label,1184,97,14,R,mono,'right')}
function trace(d,p,col,w){group(()=>{c.setLineDash([p,5000]);path(d,col,w)})}
const heart='M0 180 C-28 146 -191 47 -191 -76 C-191 -186 -68 -210 0 -115 C68 -210 192 -186 192 -76 C192 45 34 149 0 180 Z'
function valves(turn,fill){local(640,350,0,1,()=>{gear(0,0,270,0,K,112);dot(0,0,218,P);dot(0,0,244,P,34);letters('SATISFACTION',0,0,244,33,2.41,0,K);letters('0 1   /   0 1',0,0,245,17,1.35,pi,O)
local(0,0,turn,1,()=>{path(heart,R,2)})
path(heart,P);group(()=>{c.clip(new Path2D(heart));print(-210,-230,420,450);local(0,0,turn,1,()=>{box(-230,158-252*fill,460,455,O);for(let j=-170;j<200;j+=6)line(-240,j,235,j+64,'#1615183f',1.3);for(let h of [-95,95]){gear(h,-60,68,.55,K,28);dot(h,-60,31,P);flower(h,-60,29,K)}line(0,-120,0,224,K,4);for(let h of [-1,1])for(let j=0;j<7;j++)path('M0 '+(110-j*14)+' q'+(90*h)+' -10 '+(158*h)+' -109',K,1.2)})});path(heart,K,5);box(-52,-27,104,54,K);middle('099',0,12,33,P);box(-9,152,21,45,P);line(-10,145,-10,171,K,2)})}
function leak(y,len){for(let j=0;j<3;j++){let b=(len+j*.31)%1;let r=3+j*2;dot(640+8*sin(j),y+163*b,r,O);line(640+8*sin(j),y+163*b-17,640+8*sin(j),y+163*b,O,r*.6)}}
function neuron(){let shift=i==71?0:i==72?e(.08,.74)*28:28;draw(cache('nerves',()=>{print(99,195,1091,312,'#15151518',5);for(let j=0;j<13;j++){let y=178+27*j;path('M80 '+y+' C270 '+y+' 276 340 533 340 S855 '+y+' 1186 '+y,K,.8);dot(80,y,3);dot(1186,y,3)}
for(let x of [284,930]){gear(x,345,179,0,K,90);dot(x,345,138,P);for(let h=0;h<16;h++){local(x,345,h*tau/16,1,()=>{let r=92+26*cos(h*4);path('M0 0 Q-25 -46 0 -'+r,K,2);for(let k of [-1,1]){line(-10,-52,29*k,-r,K);dot(29*k,-r,5,K);dot(29*k,-r,2,P)}})}dot(x,345,38,K);flower(x,345,28,P)}
line(280,346,933,346,K,5)}))
for(let j=0;j<6;j++){let x=362+j*99;dot(x,346,8,K);dot(x+shift,346,5,O)}
local(284+shift,345,0,1,()=>gear(0,0,152,.14,O,36))
if(i==72){let a=e(.05,.49);line(280,346,280+327*a,346,O,7);dot(275+327*a,346,12,O);alpha(.79*e(.47,.93),()=>box(637,146,567,390,P))}
path('M606 268 L606 409 L645 380 L681 441 L705 428 L670 364 L719 365Z',P);group(()=>{c.setLineDash([4,6]);path('M606 268 L606 409 L645 380 L681 441 L705 428 L670 364 L719 365Z',G,1.1)});cross(606,268,O);big('STIMULATIONS',123,548,1034,89)}
function cpu(){let r=e(.03,.94),y=r<.69?Math.min(5,Math.floor(r*9)):5*(1-smooth((r-.69)/.28))
for(let k=0;k<22;k++){let v=172+k*13;for(let d of [-1,1]){let x=640+d*335;path('M'+x+' '+v+' h'+(d*73)+' l'+(d*63)+' '+(k-10)*8+' h'+(d*93),k%4?K:O,1.5);dot(x+d*229,v+(k-10)*8,3,K)}}
box(293,129,694,354,K);frame(304,140,672,332,P,1.3);for(let h=0;h<30;h++){let x=328+h*21;box(x,114,9,13,K);box(x,486,9,13,K)}
local(640,303,0,1+.085*r,()=>{c.translate(-640,-303);let labels=['load ( memory_04 )','if ( you.offline )','    scan ( history )','    write ( me )','    wait ( 1 )','    goto 01','return LOVE'];for(let j=0;j<7;j++){let k=184+j*40;txt('0'+(j+1),355,k,17,G);txt(labels[j],436,k,22,j==6?G:P);if(j<6)dot(861,k-6,5,j==Math.round(y)?O:G)}
path('M867 378 H919 V178 H867',G,2);trace('M867 378 H919 V178 H867',1+310*smooth((r-.61)/.39),O,4);path('M399 '+(164+y*40)+' l22 12 -22 12Z',O)})
big(word,102,539,1076,103,K,mono);box(102,651,1076*r,5,O)}
function cage(){for(let d of [-1,1])for(let h=0;h<3;h++){let x=640+d*(320+h*91);local(x,325,0,1,()=>{c.transform(d,0,-.02*d,1,0,0);for(let k=0;k<11;k++){let y=(k-5)*34;box(0,y,81,31,K);for(let j=0;j<7;j++)box(9+j*7,y+5,3,21,P);dot(69,y+12,3,h==0?O:R)}})}
line(640,58,640,108,K,3);dot(640,107,15,K,3);dot(640,107,8,O);for(let v=0;v<3;v++){let y=498+v*9;line(396,y,884,y,K,v==1?5:2)}
for(let j=-4;j<=4;j++){let x=640+j*58;path('M'+x+' 498 V298 Q'+x+' 125 640 125',K,j%4?1.7:5)}
draw(reach,459,153,347,351);for(let j of [-4,-3,3,4]){let x=640+j*58;path('M'+x+' 498 V298 Q'+x+' 125 640 125',O,3)}
for(let y of [293,304]){line(408,y,493,y);line(777,y,872,y)}
flower(640,123,23);big('SIMULATION',126,551,1028,88)}
function reprint(){
if(i==71){let a=e(.18,.98);group(()=>{c.translate(0,-550*(1-a));strip(1,'TRANSLATION');neuron()});alpha(1-e(.12,.52),()=>{box(0,0,W,H,P);draw(cache('grid',grid));for(let x of [140,1140])for(let y=0;y<531;y+=28)dot(x,y+(56+f)*2%28,5,K)});roller(551+196*e(.28,.98),130+3*f);return}
let j=i<74?1:i<76?2:i==76?3:4;strip(j,['','TRANSLATION','ROTATION','SCALE','REGISTRATION'][j])
if(i==72){neuron();return}
if(i==73){for(let h=0;h<12;h++){let x=77+h*96,y=189+79*sin(15*h);line(x,y,640,338,K,1.5);dot(x,y,4,O)}
headShot();let k=e(.47,1);for(let m=0;m<9;m++){let x=1100+11*m;box(x,110,6,k*(420+70*sin(m*19)),m%4?K:R)}return}
if(i==74){valves(e(0,.94)*.45,.28+.43*e(.01,.56)-.16*e(.58,.95));leak(521,t*1.5);for(let d of [-1,1])local(640,351,0,1,()=>{c.scale(d,1);path('M272 0 H339 l35 -24 14 56 21 -98 19 66 H541',K,2);trace('M272 0 H339 l35 -24 14 56 21 -98 19 66 H541',1+400*t,O,5)});return}
if(i==75){group(()=>{c.translate(0,-359);valves(.45,.54)});draw(reach,633,147,487,487);leak(168,t*3);let k=e(.5,.94);trace('M640 231 V447 H217 V296 H294',1+k*867,K,3);for(let l=0;l<5;l++)dot(111+l*24,580,8,l==4?O:K);txt('099    /    100',99,541,20);return}
if(i==76){cpu();return}
let a=e(.49,.87);alpha(1-e(.79,.99),()=>{cage();local(640,325,a*.31,1+.12*a,()=>{for(let j=0;j<7;j++){let r=163+j*10;dot(39*a,0,r,j%3?O:R,j%3?.9:1.6)}})
alpha(a*.82,()=>{local(640,319,a*.28,1,()=>{path(heart,R,4);for(let j=0;j<25;j++){local(0,0,j*tau/25,1,()=>{path('M0 0 V-147 L38 -212 V-270',K,1.6);dot(38,-270,6,O);frame(-96,-96,192,192,K,.5)})}})})})
alpha(e(.83,.99),()=>box(0,0,W,H,P));for(let x of [66,1214])for(let y of [90,626])reg(x,y)
}
function headShot(){draw(front,423,91,433,576);for(let x of [603,672])local(x,294,x<630?-.09:.09,1,()=>{path('M-17 0 Q-3 -15 17 0 Q-2 10 -17 0',P);dot(0,-2,6,R);dot(0,-2,3,K);dot(2,-5,1.3,P)})}
