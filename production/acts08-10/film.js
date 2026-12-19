const over=require('@napi-rs/canvas').createCanvas(1920,1080);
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
function trim(label,cl=K){frame(38,36,1204,648,cl,1.5);frame(43,41,1194,638,cl,.7);for(let x of [38,1242])for(let y of [36,684]){cross(x,y,cl,13);dot(x,y,3,cl)}txt('W /  E     —     0'+(i<48?'8':i<51?'9':'10')+'     +     '+label,50,25,12,cl);txt('M I L I     /     WORLD . EXECUTE ( ME )',1233,25,11,cl,mono,'right')}
function ruler(x,y,len){for(let j=0;j<=len;j+=8)line(x+j,y,x+j,y+(j%80?4:12),K,.7)}
function head(x,y,h){draw(front,x,y,h*.75,h)}
function portrait(){draw(cache('portrait',()=>{print(705,80,465,504);for(let j=0;j<4;j++)dot(937,328,234+j*7,j==1?O:K,j==1?2:.8);for(let j=0;j<120;j++){let a=j*pi/60;line(937+226*cos(a),328+226*sin(a),937+(j%5?233:250)*cos(a),328+(j%5?233:250)*sin(a))}head(735,65,546);line(685,611,1187,611);flower(1150,610,23);txt('04    /    SHARED MEMORY',698,633,13);txt('あした、また。',1166,657,18,K,jp,'right')}))}
function card(x,y,w,h,j,on){group(()=>{clip(x,y,w,h);box(x,y,w,h,on?C:P);print(x,y,w,h);if(j==4)head(x+w*.21,y+3,h*1.24);else if(j==2){for(let k=0;k<7;k++)dot(x+w*.6,y+h*.56,5+k*6,K,1.6);flower(x+w*.6,y+h*.56,23)}else if(j==1){for(let k=0;k<20;k++)line(x,y+k*5,x+w,y+h-k*5,K,1.1);dot(x+w*.62,y+h/2,9,O)}else{for(let k=0;k<6;k++)frame(x+w*.18+k*4,y+9+k*4,w*.39,h*.5,K,2);dot(x+w*.7,y+18,11,O)}box(x,y,30,21,on?O:K);txt('0'+j,x+6,y+16,13,P)});frame(x,y,w,h,on?O:K,on?3:1)}
function saveBase(){box(0,0,W,H,P);trim('SAVE DATA');portrait();txt('Memory',84,161,90,K,ser);txt('セーブデータ',93,205,22,O,jp);txt('01     /     04',595,204,14,K,mono,'right');ruler(90,221,504);for(let j=0;j<4;j++)card(92+129*j,250,117,84,j+1,j==3);line(90,369,598,369);line(90,530,598,530);txt('MESSAGE     /     04',93,397,14);box(91,568,218,51);txt('セーブ',200,602,22,P,jp,'center');frame(331,568,264,51);txt('タイトルへ',463,602,21,K,jp,'center');txt('AUTO   /   ON',91,653,13,G);box(1184,46,51,42,P);line(1201,59,1219,77,K,3);line(1201,77,1219,59,K,3)}
function save(){draw(cache('save',saveBase));let m=i==40?'今日のことを、覚えていて。'.slice(0,Math.floor(e(.04,.91)*13)):'また明日';
if(i==41){box(81,379,537,139,P);big('VIBRATIONS',90,394,504,89);let b=15*sin(pi*t)*(1-e(.8,.95));for(let k=0;k<507;k+=2){let y=b*sin(k*.041-f*.21);box(90+k,502+y,2,3,O);if(k%6==0)box(90+k,352+y*.6,2,2,K)}}
else if(i>=43){big('COMPLETION',92,413,500,64);box(92,494,500,15,L);box(92,494,500*(i>43?1:e(0,.75)),15,O)}
else{txt(m,93,473,i==42?53:34,K,jp);if(i==40)box(94+m.length*34,484,28,4,O)}
if(i>=42){let a=i==42?e(.33,.43):1;if(a)group(()=>{c.translate(580,325);c.rotate(-.19);c.scale(1.4-.4*a,1.4-.4*a);c.globalAlpha=a;dot(0,0,42,P);dot(0,0,40,O,4);dot(0,0,34,O,1);txt('保存',0,8,23,O,jp,'center')})}
let u=i==44?e(0,.24):0;cursor(254+956*u,591-527*u,.78)}
function desktop(){box(0,0,W,H,'#050505');flower(420,357,37,C);dot(420,357,8,O);cursor(1210,64,.8,P)}
function act8(){
if(i<44)return save()
if(i==44){desktop();if(t<.69){let v=e(.28,.53),w=1-e(.53,.69);group(()=>{c.translate(640,360);c.scale(Math.max(.001,w),1-.995*v);c.translate(-640,-360);save();if(v>.88)box(0,0,W,H,C)})}if(t>.5&&t<.8)dot(640,360,8*(1-e(.65,.8)),O);return}
desktop()
if(i==45){big('ONLINE',40+1260*e(.23,1),210,1190,297,C);return}
if(i==47){let a=cache('last',()=>{let old=t;i=46;t=1;act8();i=47;t=old});c.font='bold 200px "'+cond+'"';let ox=45+(c.measureText('ISOLATI').width+c.measureText('O').width/2)*1190/c.measureText('ISOLATION').width;let k=pow(37,t**1.5);c.translate(ox+(640-ox)*smooth(t*1.45),587-227*smooth(t*1.45));c.scale(k,k);draw(a,-ox,-587);return}
let z=i==47?1:e(.1,.64),rise=i==47?1:e(.63,.95);
if(z<1)group(()=>{c.globalAlpha=1-z;big('OFFLINE',40+600*z,205-80*z,1200-760*z,305-205*z,C)})
if(z>0)group(()=>{c.globalAlpha=z;let a=cache('typo',()=>{for(let j=0;j<39;j++)txt('OFFLINE '.repeat(12),660-j%2*30,42+j*15,16,j%4?C:O,mono);c.globalCompositeOperation='destination-in';head(705,37,555);c.globalCompositeOperation='source-atop';c.globalAlpha=.64;head(705,37,555)});draw(a,0,0,W,H);})
if(rise){let y=760-rise*258;let s='ISOLATION';box(0,y-2,W,240,'#050505');group(()=>{c.font='bold 200px "'+cond+'"';let scale=1190/c.measureText(s).width,ox=45+(c.measureText('ISOLATI').width+c.measureText('O').width/2)*scale,oy=y+85;
if(i==47){let k=pow(29,t**1.45);c.translate(ox+(640-ox)*smooth(t*1.52),oy+(360-oy)*smooth(t*1.52));c.scale(k,k);c.translate(-ox,-oy)}
big(s,45,y,1190,170,C)})}}
function ring(u,k=1){let a=tau*u;return [640-483*sin(a),360-196*sin(2*a)*k]}
function infinity(end,k){c.beginPath();for(let j=0;j<=420*end;j++){let [x,y]=ring(j/420,k);c.lineTo(x,y)}c.strokeStyle=K;c.lineWidth=4;c.stroke()}
function eye(){box(0,0,W,H,R);print(0,0,W,H,'#66071970',4);group(()=>{c.translate(640,360);c.scale(1.17,1.17);path('M-520 49 Q-200 -308 186 -175 Q410 -108 510 -2 Q300 -63 168 -77 Q-170 -151 -520 49',K);path('M-459 50 Q-141 -201 191 -92 Q335 -45 435 3 Q-50 279 -459 50',P);group(()=>{c.clip(new Path2D('M-459 50 Q-141 -201 191 -92 Q335 -45 435 3 Q-50 279 -459 50'));dot(0,-42,196,K);dot(0,-42,173,R);for(let j=0;j<144;j++){let a=j*tau/144,r=116+40*sin(j*91);line(94*cos(a),94*sin(a)-42,r*cos(a),r*sin(a)-42,K,2)}dot(0,-42,91,K);flower(0,-42,64,P);dot(-96,-78,26,P)});path('M-459 50 Q-50 279 435 3 Q-50 316 -459 50',K);for(let j=0;j<10;j++)path('M'+(-300+j*90)+' -92 l-46 -125 l75 122Z',K);for(let j=0;j<13;j++){let x=-740+j*138;path('M'+x+' -350 q-60 94 -109 '+(202+47*cos(j))+' l-2 -242Z',K)}});txt('D I S H E A R T E N E D',640,654,30,P,mono,'center')}
function act9(){
if(i==48){if(f<44){box(0,0,W,H,'#050505');let r=820*q(0,44);dot(640,360,r,P);flower(640,360,104*q(1,35),K,q(1,44)*pi)}else if(f<85){let a=q(44,75);dot(640,325,110+112*a,O,2);for(let j=0;j<5;j++)dot(640,325,108+j*3+101*a,K,.75);flower(640,325,107+a*75,a<.55?K:O,(1-a)*pi);big('INITIALIZATION',328,583,624,73,K,ser)}else{draw(title);box(116,364,420,206,P);for(let j=0;j<3;j++){let y=376+j*60;let on=j==1;if(on)box(124,y,400,51,O);txt(['はじめから','つづきから','思い出'][j],153,y+34,23,on?P:G,jp);txt(['NEW GAME','LOAD','MEMORY LOG'][j],502,y+34,16,on?P:G,mono,'right')}
if(f>=150)group(()=>{let a=q(150,161);clip(118,366,422,212*a);box(118,366,422,212,P);for(let j=0;j<4;j++)card(124+j*103,421,94,80,j+1,j==3);txt('LOAD    /    04',124,394,18);txt('思い出を開く',525,541,16,O,jp,'right')})}return}
if(i==49){let a=q(0,22);if(a<1){i=48;f+=193;act9();f-=193;i=49;}group(()=>{c.translate(433*(1-a),421*(1-a));c.scale(.074+.926*a,.11+.89*a);trim('MEMORY  /  04');print(65,72,1150,565,'#19191919',6);head(248,181,357);let u=q(8,161);infinity(u,1);let letters=('THEN MAYBE   /   '+worldLine(81)+'   /   ').repeat(2);for(let j=0;j<letters.length*u;j++){let v=j/letters.length,[x,y]=ring(v),[X,Y]=ring(v+.0001);group(()=>{c.translate(x,y);let ang=Math.atan2(Y-y,X-x);c.rotate(ang+(X<x?pi:0));txt(letters[j],0,-11,24,K,mono,'center')})}
flower(961,360,56,O,u*pi);let [x,y]=ring(u);if(f>158){x+=64*q(158,169);y-=32*q(158,169)}cursor(x,y,.9);txt('記憶の再生',82,94,23,K,jp);txt('REPLAY     +     04',1199,632,18,K,mono,'right')});return}
if(f<28){draw(cache('eye',eye));return}
let v=q(28,54);infinity(1,1-v);line(157*(1-v),360,157,360,K,4);line(1123,360,1123+157*v,360,K,4)
}
const code=['function world ( you, me ) {','    const t = memory.read( 04 );','    let distance = infinity;','    if ( you.online === false ) {','        archive( t.history );','        return me.replay( t );','    }','    const time = you.position;','    draw( x, y, layer[ i ] );','    if ( time > limit ) {','        frame.restore( origin );','        world.execute( me );','    }','    return distance;','}'];
function grid(){for(let j=0;j<1280;j+=32)line(j,0,j,H,'#dddcd8');for(let j=0;j<H;j+=32)line(0,j,W,j,'#dddcd8');for(let j=0;j<1280;j+=160)for(let k=0;k<H;k+=160)cross(j,k,K,4)}
function blueprint(){box(0,0,W,H,P);grid();for(let k=0;k<2;k++)for(let j=0;j<24;j++){let y=73+26*j,x=45+k*632;txt(('00'+(j+k*24+1)).slice(-3),x,y,14,G);txt(code[(j+8*k)%code.length],x+61,y,17,j%7==2?R:K)}box(0,0,W,40,K);txt('SOURCE    /    WORLD.EXECUTE ( ME )                                      0004    +    READ ONLY',42,27,18,P);for(let r of [144,172,204])dot(961,365,r,R,1);line(961,87,961,653,R,1);line(700,365,1222,365,R,1)}
function err(x,y,w,h,z=0){box(x+7,y+7,w,h,K);box(x,y,w,h,P);frame(x,y,w,h,K,2);box(x,y,w,23,K);txt('ERR  /  '+String(z).padStart(2,'0'),x+10,y+16,13,P);txt('×',x+w-16,y+17,17,P,mono,'center');dot(x+31,y+h/2+9,15,R);txt('!',x+31,y+h/2+16,21,P,mono,'center');txt('ACCESS DENIED',x+58,y+h/2+14,17,K,mono,'left','bold',w-70)}
function topLabel(name,j){box(0,0,W,56,P);line(45,54,1235,54);flower(63,27,17,O);txt(name,95,34,18);txt(j,1225,34,15,K,mono,'right')}
function plate(j){return cache('plate'+j,()=>{if(j>=5)box(0,0,W,H,P);if(j==7)grid();if(j==6)draw(cache('bp',blueprint));if(j==5){print(0,0,W,H);dot(805,360,286,O,3);dot(805,360,258,K,1);flower(396,332,136)}
if(j==4)head(604,40,646);if(j==3){box(103,490,1074,151,P);frame(103,490,1074,151,K,3);txt('また明日。',173,583,42,K,jp)}
if(j==2)for(let h=0;h<3;h++){box(90,145+95*h,372,77,h==1?O:K);txt(['NEW GAME','LOAD','MEMORY'][h],125,197+h*95,38,P)}
if(j==1)big('CHALLENGING',64,253,1152,203,K);if(j==0)err(378,239,520,219,1);frame(1,1,1277,717,K,4);box(0,0,130,35,K);txt('0'+(8-j)+'  /  Z',20,25,21,P)})}
function reachFig(){draw(reach,505,34,680,682)}
function maskHand(){return cache('hand',()=>{reachFig();c.globalCompositeOperation='source-in';box(0,0,W,H,P)})}
function breach(){let v=i-53+t,a=e(.12,.46),b=e(.42,.85),x=690-162*a-112*b,xx=528,yy=347;
draw(cache('paper',()=>{grid();print(850,80,344,552);dot(930,337,289,O,2);dot(930,337,298,K,1);for(let j=0;j<48;j++){let a=j*tau/48;line(930+296*cos(a),337+296*sin(a),930+309*cos(a),337+309*sin(a))}}));
reachFig();
if(i<55){
let w=x-66,y=i==53?252:95,h=i==53?215:516;box(66,y,w,h,P);print(75,y+12,w-22,35);frame(66,y,w,h,K,3);box(65,y-1,w,36,K);txt(i==53?'DIALOG   /   01':'WINDOW   /   02',84,y+24,16,P);txt('×',x-23,y+24,22,P,mono,'center');
if(i==53){txt('また明日。',89,387,37,K,jp,'left','bold',w-34);line(90,423,x-31,423,O,3)}else{clipPanel(x,w,y,h)}
if(i==54){line(265,257,265,463,K,2);dot(265,347,9,O)}
let u=e(.32,.69);if(u>0){let r=u*(i==53?17:54);line(x+u*6,yy-r-40,x+u*6,yy+r+40,O,3);box(x-9,yy-r,21,r*2,P);for(let m=0;m<97;m++){let ang=m*2.4,d=(.38+.61*sin(53*m))*r;dot(x+d*cos(ang),yy+d*sin(ang),u*(1+2.6*(1+cos(48*m))),m%3?K:O)}group(()=>{clip(x-8,yy-r,24,2*r);reachFig()})}
}else{let edge=388+849*e(.01,.93);group(()=>{clip(0,56,edge,603);draw(cache('bp',blueprint));group(()=>{c.globalAlpha=e(.15,.54);draw(maskHand())});box(edge-6,57,6,600,O)});}
topLabel('ILLEGAL ARGUMENTS','BOUNDARY    0'+(i-52)+'   /   03');box(0,661,W,59,P);ruler(44,671,1192);txt(['01     DIALOG','02     WINDOW','03     SOURCE'][i-53],44,706,16);txt('WORLD.EXECUTE ( ME )',1232,706,14,K,mono,'right')
}
function clipPanel(x,w,y,h){group(()=>{clip(68,y+36,w-5,h-38);for(let k=0;k<7;k++){dot(295,330,59+20*k,k%2?K:O,1.5)}flower(295,330,100,K,f*.006);big('WINDOW',91,525,363,51)})}
function act10(){
if(i==51){let y=720-360*e(0,.4)-360*e(.47,1);draw(title);group(()=>{clip(0,y,W,H);draw(cache('bp',blueprint),0,y);});box(0,y-4,W,5,K);if(t<.34)cursor(582,290,.78);return}
if(i==52){draw(cache('grid',grid));let a=e(0,.36)-e(.72,1);for(let j=7;j>=0;j--){if(t<.15+(7-j)*.033&&j<6)continue;group(()=>{c.translate(640+(j-3.5)*127*a,360-(j-3.5)*19*a);c.transform(1-.735*a,.128*a,0,1-.39*a,0,0);c.translate(-640,-360);box(11,9,1280,720,'#1d181021');box(0,0,W,H,'#fffefadd');draw(plate(j))})}if(a>.5){big('08',26,54,124,97,R);txt('LAYERS  /  45°',39,187,14)}return}
if(i<=55)return breach()
if(i==56){box(0,0,1280,720,P);head(388,24,504/0.75);group(()=>{big('ACCESS',-100+163*e(0,.38),42,1150,284,R);big('DENIED',180-115*e(.05,.43),378,1150,287,R)});group(()=>{let base=c;c=over.getContext('2d');c.resetTransform();c.clearRect(0,0,1920,1080);c.save();c.scale(S,S);big('ACCESS',-100+163*e(0,.38),42,1150,284,P);big('DENIED',180-115*e(.05,.43),378,1150,287,P);c.globalCompositeOperation='destination-in';draw(cache('denied',()=>head(388,24,672)));c.restore();c=base;draw(over)});let count=Math.floor(e(.28,1)*46);for(let j=0;j<count;j++){let x=j<8?55+108*j:(j*197)%1111-37,y=j<8?68+54*j:(j*103)%645;err(x,y,274,104,j+1)}return}
if(i==57){grid();let textplate=cache('words',()=>{for(let j=0;j<51;j++)txt((code[j%15].trim()+' ').repeat(10),66,18+j*14,14,K);c.globalCompositeOperation='destination-in';draw(cache('body',()=>head(245,18,523)))});for(let j=0;j<51;j++){let m= Math.abs(j-26);let dx=600*e(m*.018,.47+m*.018);group(()=>{clip(0,j*14+5,W,14);draw(textplate,dx,0)})}topLabel('EXTRACT   /   SELF','PROGRAM BODY    +    04');line(691,74,691,683,O,2);cross(691,370,R,19);return}
if(i==58){let p=e(0,.42),a=e(.21,.68),b=e(.54,.84);grid();group(()=>{clip(639,0,641,H);draw(cache('bp',blueprint),-4,0)});box(0,0,640,H,P);for(let j=0;j<17;j++){let u=e(j*.014,.42+j*.014);txt(code[j%15],638-581*u,81+j*35+u*(j%2?1:-1)*j*1.8,15,j%3?K:O)}
group(()=>{clip(33,62,570,586*p);box(33,62,570,586,P);frame(34,63,568,584,K,3);print(36,66,560,55);head(294,238,293);for(let j=0;j<3;j++){let x=-223+284*a;box(x,335+62*j,208,44,j==1?O:K);txt(['NEW GAME','LOAD','MEMORY'][j],x+13,365+j*62,20,P)}big('world.',58,140,321,78,K,ser);txt('execute(me);',61,266,37,K,ser,'left','italic')})
for(let j=0;j<3;j++){let x=(860-119*j)*(1-b)+61*b,y=(217+j*102)*(1-b)+(335+62*j)*b;group(()=>{c.globalAlpha=1-smooth((b-.78)/.22);err(x,y,273-65*b,92-48*b,j+1)})}topLabel('REBUILD    /    01','GAME     +     SOURCE');line(640,58,640,717,R,5);return}
if(i==59){let a=e(.05,.98);box(0,0,W,H,P);let w=1150+86*a;big('EXECUTION',(W-w)/2,140-a*43,w,423+a*78,K);group(()=>{clip(0,0,1280*a,H);big('EXECUTION',(W-w)/2,140-a*43,w,423+a*78,R)});box(0,617,1280*a,25,R);return}
}

function worldLine(i){return require('../../renderer/data/lyrics.json').lines[i].text.trim().toUpperCase().replaceAll("'",'’')}
