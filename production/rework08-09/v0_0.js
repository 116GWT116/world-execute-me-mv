const dark='#0d0c0e', warm='#e8ddcc', grey='#4e4747';
const lin=(v,a,b)=>sat((v-a)/(b-a));
const E=(a,b)=>smooth(lin(n,a,b)), out=x=>1-(1-sat(x))**3;
function scaleAt(x,y,k,fn){group(()=>{c.translate(x,y);c.scale(k,k);c.translate(-x,-y);fn()})}
function oldAt(j,fr,u,fn){let a=i,b=f,d=t;i=j;f=fr;t=u;fn();i=a;f=b;t=d}
function dead(){desktop();box(0,0,W,H,dark);flower(420,357,29,warm);dot(420,357,5,'#9f4629');cursor(1210,64,.8,warm)}
function bound(x,y,w,h,col=grey){if(w<15||h<15)return;frame(x,y,w,h,col,.9);for(const X of [x,x+w]){line(X-10,y,X+10,y,col,1.5);line(X-10,y+h,X+10,y+h,col,1.5)}}
function save2(){
 let qx=i===40?E(6228,6258):1;
 let push=i===41?.055*sin(pi*t):i===42?.035:0;
 let dx=i===42?-19*sin(pi*t):0;
 group(()=>{c.translate(dx,0);scaleAt(520,332,1+push,()=>{save();
 if(i===40){const u=E(6250,6346);clip(90,238,520,116);let x=90+u*502;line(x,240,x,345,O,2);frame(x-11,240,22,105,'#e354206a',1)}
 if(i===41){const z=E(6377,6439);for(let j=0;j<4;j++){const x=92+j*129;const bump=sin(pi*sat(3.1*z-.63*j));frame(x-bump*8,250-bump*13,117+bump*16,84+bump*22,j===3?O:K,1+bump*1.7)}}
 if(i===42){let a=E(6504,6537);frame(477-a*8,250-a*10,119+a*16,84+a*20,O,1+a*1.6);line(536,340,536,340+27*a,O,2);line(536,340+27*a,536-116*a,340+27*a,O,2)}
 });});
 if(i===40&&qx<1){group(()=>{clip(0,0,W*(1-qx),H);draw(prev);if(qx>0)line(W*(1-qx),0,W*(1-qx),H,O,3)});}
}
function closing(){
 const a=E(6653,6667),fold=E(6673,6707),shut=E(6697,6724),tail=1-E(6720,6731);
 dead();
 if(shut<1){group(()=>{c.translate(640,360);c.scale(Math.max(.003,1-shut),Math.max(.004,1-.995*fold));c.translate(-640,-360);oldAt(44,0,.24*a,save);if(fold>.91)box(0,0,W,H,warm)})}
 if(n>=6719&&tail>0)dot(640,360,1+4*tail,warm);
 if(n>=6733)pressure();
}
const hits=[6733,6786,6851,6895,6947],rest=[6786,6851,6895,6947,7040];
function pressure(){
 const j=hits.reduce((z,x,k)=>n>=x?k:z,0), step=lin(n,hits[j],rest[j]);
 const shock=out(step*3.25), x=[75,143,215,294,360][j]+shock*[29,40,39,32,17][j];
 const h=[508,449,390,319,235][j]-(j===4?0:18)*shock,cy=355,w=W-2*x;
 let back= j>=3?1:0;
 if(j<=2){group(()=>{c.globalAlpha=.32*(1-shock);big('ONLINE',38+228*shock,98,1210,278,'#615650')});}
 for(let k=2;k>=0;k--){const z=x-k*68,hh=h+k*88;bound(z,cy-hh/2,W-2*z,hh,k===0?'#9e8c7b':grey)}
 // Black masks occlude text and expand inward as the space narrows.
 group(()=>{clip(x,cy-h/2,w,h);box(x,cy-h/2,w,h,'#151216');for(let k=0;k<8;k++)line(x,cy-h/2+k*h/8,x+w,cy-h/2+k*h/8,'#242025',.8);
 if(back){group(()=>{clip(652,cy-h*.6,555,h*1.18);head(738,88,506);box(650,87,550,515,'#140f1b61');for(let k=0;k<24;k++)txt('OFFLINE   '.repeat(4),658,99+k*21,14,'#ece1d025',mono)})}
 let bwd=E(hits[j],hits[j]+12);
 big(worldLine(71),x+17,cy-h*.16-bwd*10,w-34,Math.min(h*.33,127),warm);
 txt('0'+(j+1)+' / 05',x+12,cy+h/2-13,13,'#8e817b');
 });
 if(j>=3){line(x,cy-h/2,x,cy+h/2,'#c4a78e',2);line(x+w,cy-h/2,x+w,cy+h/2,'#c4a78e',2);} if(j<4)txt('CONNECTION   /   LOST',48,678,13,'#928687');
}
function Oplate(){return cache('iso2',()=>{dead();box(0,474,W,246,dark);big('ISOLATION',45,497,1190,169,warm)})}
function targetO(){c.font='bold 200px "'+cond+'"';const m=c.measureText('O');return 45+(c.measureText('ISOLATI').width+((m.actualBoundingBoxRight??m.width)-(m.actualBoundingBoxLeft??0))/2)*1190/c.measureText('ISOLATION').width}

