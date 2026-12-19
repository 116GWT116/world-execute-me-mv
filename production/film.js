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
const cuts=[10654,10849,11070,11305,11540,11762,11984,12150,12344,12718]
const A=(a,b)=>smooth((n-a)/(b-a)),lerp=(x,y,u)=>x+(y-x)*u
let m=[],costume,points=[]
function mark(){for(let x of [56,1224])for(let y of [52,668]){cross(x,y,K,10);dot(x,y,7.2,K,1);dot(x,y,2.2,O)}}
function grid(){
 let a=A(10654,10709)
 alpha(a,()=>{draw(cache('paper',()=>{
 for(let j=-13;j<=13;j++){let x=640+44*j;line(x,52,x,668,'#dad8d2');for(let y=52;y<=668;y+=44)dot(x,y,1.45,G)}
 for(let y=52;y<=668;y+=44)line(56,y,1224,y,'#dad8d2')
 for(let x=60;x<1224;x+=10)line(x,354,x,366,K,1)
 for(let y=60;y<667;y+=10)line(634,y,646,y,K,1)
 }));let z=i-77
 txt('0'+z+'   /   04',84,86,16);txt(['POINT','SPACE','PHASE','LIMIT'][z-1],1192,86,16,K,mono,'right')
 for(let j=0;j<4;j++)box(86+j*37,660,30,9,j<z?O:K)
 txt(['x  /  y','x  /  y  /  z','sin ( x + φ )','d ( A , B )'][z-1],1192,669,15,K,mono,'right')
 for(let d of [-1,1]){for(let j=0;j<27;j++)box(640+d*(14+j*10),648,1,j%5?6:13,G)}
 for(let x of [56,1224])for(let j=0;j<52;j++)box(x-(j%5?2:6),105+j*10,j%5?4:12,1.2,G)
 })
 for(let d of [-1,1]){line(640+584*d,360,640+584*d*(1-a),360,K,1.5);line(640,360+308*d,640,360+308*d*(1-a),K,1.5)
 for(let h of [-1,1])if(a>0)line(640+584*d,360+308*h,640+584*d*(1-a),360+308*h,K,1.2)}
 mark()
}
function two(x,y,X,Y){for(let [u,v,k] of [[x,y,K],[X,Y,O]]){dot(u,v,27,P);dot(u,v,25,k,2);dot(u,v,17,k)}}
function scatter(){
 let a=A(10724,10830)
 alpha(A(10679,10710)*(1-A(10724,10770)),()=>draw(front,710,80,420,560))
 alpha(A(10706,10742)*(1-A(10809,10842)),()=>{
 for(let [x,y,j] of points){let u=smooth(a*1.4-j*.4);dot(lerp(x,920,u)+sin(u*pi)*cos(j*77)*167,lerp(y,360,u)+sin(u*pi)*sin(j*63)*162,2.65,O)}
 })
 alpha(A(10670,10708),()=>{
 for(let j=0;j<265;j++){let v=j/265,r=.80*(1-a)*(1-v),x=360+r*(-273+251*sin(v*14)),y=360+r*(236*cos(v*19));dot(x,y,2.8,K)}
 two(360,360,920,360)})
}
function cube(){
 let a=q(0,55),v=q(55,111),r=q(111,220)
 let theta=.46+.16*sin(pi*a)-.16*sin(pi*r)
 let project=(x,y,z)=>{let X=x*cos(theta)+z*sin(theta),Z=z*cos(theta)-x*sin(theta)
 let k=218/(1+.073*Z);return [640+k*X,360+k*(y*.91-Z*.34)]}
 alpha(a,()=>{
 for(let j=-6;j<=6;j++)for(let d of [-1,1]){
 let p=j/6,l=Math.abs(j)==6
 for(let axis=0;axis<3;axis++){let b=[p,d,-1],h=[p,d,1];for(let g=0;g<axis;g++){b.unshift(b.pop());h.unshift(h.pop())}let X=project(...b),Y=project(...h)
 line(...X,lerp(X[0],Y[0],a),lerp(X[1],Y[1],a),l?K:'#ada9a5',l?3:1);dot(...X,l?4:2,K);if(l)dot(...X,8,K,1.5)}}
 })
 let u=r*tau*2.75,rad=236-198*r
 local(640,360,0,1,()=>{c.beginPath();c.arc(0,0,236,0,v*tau);c.lineWidth=4;c.strokeStyle=K;c.stroke()
 for(let j=0;j<120*v;j++)local(0,0,j*tau/120,1,()=>box(246,0,j%5?6:16,2,K))
 c.beginPath();for(let j=0;j<=u;j+=.02){let R=236-198*j/(tau*2.75);c.lineTo(R*cos(j),R*sin(j))}c.strokeStyle=O;c.lineWidth=7;c.stroke()})
 if(r>0&&r<1){let X=640+rad*cos(u),Y=360+rad*sin(u)
 group(()=>{c.setLineDash([4,6]);line(640,360,X,Y,R,1.7);dot(640,360,rad,R,1.4)})
 }
 two(360+280*a,360,lerp(920,640+rad*cos(u),a),360+rad*sin(u))
}
function cage(a){
 for(let j=0;j<37;j++){
 let u=smooth((a*39-j)/3);if(!u)continue
 let h=(18-Math.floor(j/2))*(j%2?-1:1)*pi/36,x=640+303*sin(h),y=365-265*cos(h),w=155*u
 line(x-w*cos(h),y-w*.875*sin(h),x+w*cos(h),y+w*.875*sin(h),K,2.6)
 if(!(Math.round(h*36/pi)%2))line(x,y,x,lerp(y,593,u),K,2);dot(x,y,4,O)}
 box(334,591,612*a,7);box(334,604,612*a,2)
 for(let d of [-1,1]){alpha(a,()=>{dot(640+d*304,365,17,K,2);dot(640+d*304,365,9,P);cross(640+d*304,365,K,12)})}
 
}
function phase(){
 let a=q(0,110),b=q(111,234)
 let p=58+1166*a
 alpha(1-a,()=>{let y1=360+123*sin((p-640)*.014),y2=360+123*sin((p-640)*.014+1.8*(1-a))
 line(p,178,p,539,G,1.6);line(p,y1,p,y2,R,4)
 for(let [y,k] of [[y1,K],[y2,O]]){dot(p,y,13,P);dot(p,y,10,k,3);dot(p,y,5,k)}})
 for(let d of [0,1]){c.beginPath();for(let x=58;x<1224;x+=2)c.lineTo(x,360+123*sin((x-640)*.014+d*1.8*(1-a)));c.strokeStyle=d?O:K;c.lineWidth=d?4:9;c.stroke()}
 cage(b);box(614,333,52,54,P);two(640-38*q(0,33),360,640+38*q(0,33),322+38*q(0,33))
}
function heart(x,y,r,col=K,w=2){local(x,y,0,r/200,()=>path('M0 200 C-44 143 -206 34 -206 -74 C-206 -206 -58 -206 0 -110 C58 -206 206 -206 206 -74 C206 34 44 143 0 200Z',col,w*200/r))}
function proof(){
 let a=q(0,74),b=q(120,130),v=q(148,163)
 alpha(1-a,()=>{cage(1);c.beginPath();for(let x=58;x<1224;x+=2)c.lineTo(x,360+123*sin((x-640)*.014));c.strokeStyle=O;c.lineWidth=4;c.stroke()})
 for(let j=0;j<9;j++)alpha(sat(a*2-j*.12),()=>heart(640,325,(305-25*j)*(.75+.25*a),j%3?K:O,3))
 if(f<74){for(let j=0;j<96;j++){let t=j*tau/96;dot(640+lerp(301*sin(t),271*sin(t)**3,a),350+lerp(-244*cos(t),-15*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)),a),3.25,j%4?K:O)}}
 if(a>.025)for(let j=0;j<24;j++){
 let u=j*tau/24,r=32*a,x=640+431*cos(u),y=345+251*sin(u)
 heart(x,y,r,j%4?K:O,2)
 if(j%2==0)for(let d of [-1,1]){let X=x+65*cos(u+d*.33),Y=y+54*sin(u+d*.33)
 line(x+r*cos(u),y+r*sin(u),X,Y,K,1.5);heart(X,Y,13*a,K,1.5)}
 }
 if(f<74)two(602+38*a,360,678-38*a,360)
 else{box(117,278,1046,166,P);big('DISTANCE = 0',142,303,996,108);dot(640,441,17,O);dot(640,441,9)}
 alpha(b,()=>{box(497,514,300,95,R);box(490,508,300,95,K)
 for(let j=0;j<4;j++)group(()=>{if(j===3){mid('P',743,578,65,P);return}clip(498+70*j,509,70,93);for(let k of [0,1])mid(['STOP','LOOP'][k][j],533+j*70,578+95*(k-v),65,P)})
 cursor(830-100*q(125,148),649-79*q(125,148),f==148?.8:1)})
}
function memory(){
 let zoom=pow(2,(n-11540)/54)
 for(let l=0;l<3;l++){
 let z=zoom/pow(2,l),arr=[[1,2,3,4,5],[6,7,8,9,10],[13,11,12,14]][l]
 if(z>3.3)continue
 local(640,360,0,z,()=>{
 for(let h=0;h<4;h++)heart(0,0,310+h*24,h==1?O:K,2)
 for(let j=0;j<60;j++){let angle=j*tau/60;dot(cos(angle)*364,sin(angle)*246,j%5?1.75:4,K)}
 for(let j=0;j<arr.length;j++){
 let ang=tau*j/arr.length-.5*pi+.11*l,x=448*cos(ang),y=245*sin(ang),w=j?206:315
 line(.49*x,.49*y,x,y,K,1.3);dot(x,y,8,O)
 box(x-w/2+6,y-w*9/32+6,w+12,w*9/16+12,O)
 box(x-w/2-6,y-w*9/32-6,w+12,w*9/16+12,K);draw(m[arr[j]],x-w/2,y-w*9/32,w,w*9/16)
 box(x-w/2,y-w*9/32,34,20,K);mid(String(arr[j]).padStart(2,'0'),x-w/2+17,y-w*9/32+15,13,P)
 }
 })
 }
 let z=.087*zoom;if(n>11682){let h=sat((n-11682)/41),z0=.087*pow(2,142/54);z=lerp(z0,1,smooth(h))+.28*h*(1-h)**2}
 local(640,360,0,z,()=>{c.translate(-640,-360);windowArt()})
}
function windowArt(){
 box(0,0,W,H,P);frame(40,35,1200,650,K,3);line(40,87,1240,87,K,2);txt('world.execute(me);',71,71,24,K,ser);line(1198,52,1222,76,K,3);line(1222,52,1198,76,K,3)
 for(let d of [-1,1])local(640,374,0,1,()=>{c.scale(d,1)
 for(let y of [-212,213]){line(85,y,550,y,K,1);dot(550,y,4,K);cross(534,y,K,7)}
 for(let j=0;j<9;j++){let y=173-j*34,x=238+69*cos(y*.007)
 local(x,y,-.66+y*.003,1,()=>{path('M0 0Q18 -36 59 -12Q27 17 0 0Z',j%2?P:K);path('M0 0Q18 -36 59 -12Q27 17 0 0Z',K,1.4);line(0,0,54,-12,j%2?K:P,1.2)})}
 })
 dot(640,373,272,K,2);dot(640,373,260,O,2)
 dot(640,373,252,K,1);
 for(let h=0;h<96;h++)local(640,373,h*tau/96,1,()=>box(272,-1,h%4?5:15,2,K))
 draw(front,421,95,438,584);flower(136,603,32);flower(1144,603,32)
 for(let x of [73,1207])for(let y of [117,655]){cross(x,y,K,12);dot(x,y,7,K,1);dot(x,y,2,O)}
}
function desktop(icon=true){
 box(0,0,W,H,'#050505');if(icon){flower(420,357,37,C);dot(420,357,8,O)}dot(640,360,8,O)
}
function endFrame(){
 if(i<=81){
 if(n>11476){let z=pow(2,5.6*pow((n-11476)/64,1.6));local(640,360,0,z,()=>{c.translate(-lerp(640,603,q(171,203)),-lerp(360,553,q(171,203)));grid();proof()})
 if(f<207)return;group(()=>{let r=1+q(207,234)*750;c.beginPath();c.ellipse(640,360,r*.99,r*1.26,0,0,tau);c.clip();box(0,0,W,H,P);memory()});return}
 grid();[scatter,cube,phase,proof][i-78]();return}
 if(i==82){memory();alpha(q(195,221),()=>cursor(992,254,.8));return}
 if(i==83){
 let h=q(62,117),w=q(117,152)
 desktop(f>=153)
 if(w<1)local(640,360,0,1,()=>{c.scale(1-w,1-.995*h);c.translate(-640,-360);draw(cache('still',windowArt));alpha(smooth((h-.77)/.19),()=>box(0,0,W,H,C))})
 if(f>=117)dot(640,360,8,O)
 cursor(992+218*q(0,61),254-190*q(0,61)+17*sin(pi*q(0,61)),f==62?.65:.8,f>77?P:K);return}
 if(i==84){
 desktop();let u=q(0,120),v=q(15,98)
 group(()=>{clip(0,0,W,720*v);draw(cache('offline',()=>{for(let j=0;j<39;j++)txt('OFFLINE '.repeat(12),660-j%2*30,42+j*15,16,j%4?C:O,mono);c.globalCompositeOperation='destination-in';draw(front,705,37,416,555);c.globalCompositeOperation='destination-out';path('M857 182 Q918 150 977 182 L959 257 Q921 298 877 255Z',K)}))})
 let click=f==127||f==137
 if(click)dot(420,357,45,O,4)
 cursor(1210-790*u,64+293*u+103*sin(u*pi),click?.63:.8,P);return}
}
async function main(){
 c=canvas.getContext('2d');c.scale(S,S);front=await loadImage('assets/front.png');costume=await loadImage('assets/costume.png')
 let tmp=createCanvas(420,560),g=tmp.getContext('2d');g.drawImage(front,0,0,420,560)
 let dat=g.getImageData(0,0,420,560).data
 for(let y=0;y<560;y+=9)for(let x=0;x<420;x+=9)if(dat[4*(420*y+x)+3]>125)points.push([710+x,80+y,(x*761+y*131)%997/997])
 for(let j of [1,2,3,5,8,9,10,11,12,13])m[j]=await loadImage(require('path').join(process.env.WORLDMV_STILLS||'assets','m'+j+'.jpg'))
 m[4]=cache('scope',()=>{box(0,0,W,H,P);big('VISION',140,100,1000,514);for(let j=0;j<19;j++)box(0,33+j*36,W,12,P);draw(front,418,68,437,582)})
 m[6]=cache('slot',()=>{box(0,0,W,H,P);big('SAVE',46,40,450,110);for(let j=0;j<15;j++){let x=46+239*(j%5),y=180+166*Math.floor(j/5);frame(x,y,222,145,j==3?O:K,7);draw(m[j%3+1],x+7,y+7,208,131);if(j==3){box(x,y,222,145,O);big('04',x+29,y+20,157,102,P)}}})
 m[7]=cache('look',()=>{box(0,0,W,H,P);big('F / M',55,132,532,162);for(let j=0;j<3;j++)draw([front,costume,front][j],25+j*191,365,173,244);draw(costume,598,26,668,687)})
 n=11390;i=81;f=85;m[14]=cache('math',()=>{box(0,0,W,H,P);grid();proof()})
 let tests=process.argv.slice(2).map(Number)
 let [first,last]=process.env.RANGE?.split('-').map(Number)||[10654,12150]
 for(n of tests.length?tests:Array.from({length:last-first},(_,j)=>first+j)){
 i=cuts.findIndex(x=>x>n)+77;f=n-cuts[i-78];box(0,0,W,H,P)
 group(endFrame)
 if(tests.length)fs.writeFileSync('frames/'+n+'.jpg',canvas.toBuffer('image/jpeg',93))
 else{let b=canvas.data(),o=0;while(o<b.length)o+=fs.writeSync(1,b,o,b.length-o)}
 }
}
main()
