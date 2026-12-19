function a8v2(){
 if(i<44)return save2();
 if(i===44)return closing();
 if(i<47){
  dead();group(()=>{c.globalAlpha=1-.78*E(7001,7031);pressure();});
  if(i===46&&n>=7001){
   const a=E(7001,7031);
   group(()=>{clip(0,H-246*a,W,246*a);draw(Oplate(),0,0,W,H);});
   
  }
  return;
 }
 const ox=targetO(),oy=584;
 const k=Math.exp(Math.log(43)*t**1.46);
 const u=E(7040,7107);
 const last=cache('isoFull',()=>{const oldN=n;n=7039;oldAt(46,150,1,a8v2);n=oldN}); box(0,0,W,H,dark);group(()=>{c.translate(ox+(640-ox)*u,oy+(360-oy)*u);c.scale(k,k);draw(last,-ox,-oy);});
}
function bootPlate(){
 const a=E(7110,7154),r=14+735*a;
 box(0,0,W,H,dark);
 if(n===7110)return;
 group(()=>{c.beginPath();c.arc(640,360,r,0,tau);c.clip();box(0,0,W,H,P);let q=E(7117,7162);
 for(let k=4;k>=0;k--){const d=(1-q)*(k+1)*75;bound(104+d,68+d*.40,1072-2*d,584-d*.8,k===0?K:L)}
 flower(640,325,70+44*q,n<7158?K:O,(1-q)*pi/2);
 txt('INITIALIZATION',640,532,24,K,mono,'center');
 });
}
function replay2(){
 box(0,0,W,H,P);
 const open=E(7304,7330), zoom=1+.09*E(7336,7467);
 if(open<1){oldAt(48,193,1,act9);}
 group(()=>{
 c.translate((1-open)*473,(1-open)*456);c.scale(.09+.91*open,.105+.895*open);clip(0,0,W,H);
 box(0,0,W,H,P);
 const advance=E(7316,7467);
 for(let k=3;k>=0;k--){const slide=(1-open)*(k+1)*77;bound(55+slide+k*12,54+k*12,1170-slide*2-k*24,612-k*24,k?L:K)}
 scaleAt(640,360,zoom,()=>{
  group(()=>{clip(95,95,1084,524);print(100,96,1080,525,'#30231b21',6);head(264,172,337)});
  const d=advance;infinity(d,1);
  const s='THEN MAYBE   /   '+worldLine(81)+'   /   ';
  for(let j=0;j<s.length*d;j++){let a=j/s.length,[x,y]=ring(a);const [x2,y2]=ring(a+.0001);group(()=>{c.translate(x,y);let b=Math.atan2(y2-y,x2-x);c.rotate(b+(x2<x?pi:0));txt(s[j],0,-14,22,K,mono,'center')})}
  let [x,y]=ring(d);cursor(x+48*E(7461,7470),y-19*E(7461,7470),.74);dot(x,y,7,O,2);
 });
 txt('記憶の再生   /   HISTORY',84,107,19,K,jp);
 txt('04   /   READ ONLY',1191,615,15,K,mono,'right');
 // One narrowing aperture, held before the eye reveal.
 const shut=E(7448,7471);
 if(shut>0){box(0,0,W,217*shut,dark);box(0,H-217*shut,W,217*shut,dark);}
 });
}
function a9v2(){
 if(i===48){if(f<63)return bootPlate();let a=E(7173,7201);
  group(()=>{scaleAt(525,396,1+.06*(1-a),()=>{oldAt(48,Math.max(85,f),t,act9);});
  if(a<1){group(()=>{clip(0,0,W*(1-a),H);bootPlate();line(W*(1-a),60,W*(1-a),660,O,2)});}
  });return;}
 if(i===49)return replay2();
 if(f<28){draw(cache('eye',eye));return;}
 // Preserve the existing next-act handoff.
 act9();
}
const cutsV2=[6224,6376,6445,6611,6653,6778,6889,7040,7110,7304,7484,7539];
globalThis.frameV2=function(frameNo){
 n=frameNo;const j=cutsV2.findIndex(v=>v>n)-1;i=j+40;f=n-cutsV2[j];t=f/(cutsV2[j+1]-cutsV2[j]-1);
 group(()=>{box(0,0,W,H,P);if(i<48)a8v2();else a9v2();});
 return canvas.toDataURL('image/jpeg',.96).split(',')[1];
}



