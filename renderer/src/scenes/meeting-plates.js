// Engraved paper theatre for the Galgame branch. Coordinates are in score pixels.
// All motion is a function of song time. Seeking does not depend on the previous frame.
import {K,W,R,L,G,mono,serif,jp,T,C,mix,ease as e,out,polar} from '../components/engrave.js';
const BROWN='#211b18',CREAM='#ffebce';
export function portrait(q,cx,cy,z,angle=0,proof=false,marks=0) {
  const {ctx,g,art,group,paint,line,cross,ring,dot}=q;
  group(()=>{
    g.translate(-543,-675);
    if(proof){
      const edge=art.inkPath('f_bust','all',true);
      paint(edge,W,K,4);
      q.hatch(edge,0,0,1086,1448,9,'#aaa49d',.55,1.4);
      paint(art.inkPath('f_bust','orange',true),null,K,2.6);
      paint(art.inkPath('f_bust','black',true),null,K,2.2);
    } else {
      art.inks(ctx,'f_bust',{x:0,y:0,w:1086,h:1448},{vector:true,
        roles:{black:BROWN,orange:R,cream:CREAM},keyline:{width:4,color:W}});
    }
    if(marks>0)group(()=>{
      for(const [x,y] of [[544,124],[760,217],[571,624],[571,793],[299,757],[843,744]]){
        line(x-360*marks,y,x+360*marks,y,1.5,G);line(x,y-238*marks,x,y+238*marks,1.5,G);
        ring(x,y,24*marks,2,K);cross(x,y,13);dot(x,y,5,R);
      }
    },0,0,0,1,marks);
  },cx,cy,angle,z);
}

export function lock(q,x,y,z=1,r=0){
  const {group,g,ring,line,box,paint,poly,dot}=q;
  group(()=>{
    const hoop=new Path2D('M-28 -5 L-28 -32 A28 28 0 1 1 28 -32 L28 -5');
    paint(hoop,null,K,15);paint(hoop,null,W,4);
    const p=box(-48,-9,96,75,K,K,3);
    box(-43,-4,86,64,null,W,1.6);
    for(const d of [-1,1])for(let k=0;k<9;k++)
      line(24*d,k*6+8,37*d,k*6,1.35,W);
    dot(0,20,10,W);poly([[0,19],[-8,45],[8,45]],W,null);
  },x,y,r,z);
}

// Copperplate spray. Leaves unfold from a cubic stem; the flower and stem
// have different stiffness, so the last bud follows the page spring.
export function spray(q,x,y,z,dir,a,bend=0){
  if(a<=0)return;
  const {group,g,t,paint,line,hatch,dot,ring,star}=q;
  group(()=>{
    g.scale(dir,1);
    const turn=.033*Math.sin(t*1.83+x)+bend;
    const stem=new Path2D('M0 0 C-62 -157 147 -194 70 -380 C20 -491 -61 -434 -26 -392 C-4 -368 20 -399 3 -414');
    g.setLineDash([640*a,800]);paint(stem,null,K,3.2);g.setLineDash([]);
    for(let k=0;k<13;k++){
      const p=(k+.6)/14, v=1-p, u=out(a,p*.76,p*.76+.22);
      const X=-186*v*v*p+441*v*p*p+70*p*p*p,Y=-471*v*v*p-582*v*p*p-380*p*p*p;
      group(()=>{
        const leaf=new Path2D('M0 0 Q-38 -41 4 -104 Q43 -49 0 0Z');
        const ink=k%4!==1;
        paint(leaf,ink?K:W,K,2);
        line(0,0,4,-99,1.65,ink?W:K);
        for(let j=0;j<9;j++){
          const l=16*Math.sin((j+1)*.306);
          line(1+j*.25,-j*8-9,l+1,-j*8-22,1.2,ink?W:K);
          if(!ink)line(0,-j*8-9,-l+2,-j*8-22,1.35,K)
        }
      },X,Y,(k%2===0?1.03:-.64)+.3*Math.sin(5*p)+turn*2,(.98-.45*p)*u);
    }
    group(()=>{
      line(82,-335,126,-445,2,K);
      for(let j=0;j<9;j++)group(()=>{
        const p=new Path2D('M0 -6 Q-17 -13 -13 -32 Q-8 -46 0 -36 Q12 -45 14 -29 Q15 -12 0 -6Z');
        paint(p,W,K,1.6);line(0,-7,0,-28,1.3,R);line(0,-8,5,-22,1,K);
      },126,-445,j*T/9+turn);
      dot(126,-445,11,K);ring(126,-445,7,1.8,W);dot(126,-445,4,R);
      dot(3,-414,6,R);star(53,-472,14,K);star(174,-395,9,R);
    },0,0,0,1,out(a,.73,1));
  },x,y,dir*bend*.38,z)
}

// The reverse of the game window is projected in perspective. Project the
// corners and individually position the controls; the cursor has its own depth.
export function reverse(q,p) {
  const {t,g,box,group,poly,line,ring,star,txt,pointer,dot,paint}=q;
  const yaw=mix(Math.PI*.89,.016,e(p,0,.98));
  const zoom=1+.27*e(p,.64,1), sa=Math.sin(yaw),ca=Math.cos(yaw);
  function pt(x,y,z=0){
    const d=x*sa+z*ca, k=zoom*2420/(3050-d);
    return [960+(x*ca-z*sa)*k,532+(y-.11*d*(1-p))*k,k]
  }
  const project=(x,y,z)=>pt(x,y,z).slice(0,2);
  const edge=(a,b,w=2,c=K)=>line(...a,...b,w,c);
  const rect=(x,y,w,h,z,fill,c,lw=2)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([u,v])=>project(u,v,z)),fill,c,lw);
  const on=(x,y,z,fn)=>{
    const [u,v,k]=pt(x,y,z), [ux,uy]=pt(x+1,y,z);
    if(Math.abs(ux-u)<.004)return;
    group(()=>{g.transform(ux-u,uy-v,0,k,0,0);fn()},u,v)
  };
  // Optical bench and symmetry marks behind the rotating leaf.
  for(let i=-8;i<=8;i++){
    const a=i*113;line(960+a,1000,960+a*.64,829,1.4,L)
  }
  for(let i=0;i<7;i++)line(0,835+i*i*5,1920,835+i*i*5,1,L);
  group(()=>{
    txt('02',94,108,46,serif,K,'left',900);line(162,95,342,95,2);
    txt('PERSPECTIVE',94,145,18,mono,K,'left',600,3);
    txt(String(Math.round(yaw*360/T)).padStart(3,'0')+'°',1815,106,41,serif,K,'right',700);
    line(1600,135,1816,135,2);star(1583,135,8,R)
  },0,0,0,1,1-e(p,.57,.78));
  for(const x of [-840,840])for(const y of [-443,443])edge(project(x,y,-395),project(x,y,542),1.35,G);
  function windowPane(){
    const z=380;
    rect(-840,-443,1680,886,z,W,K,4);rect(-826,-429,1652,858,z,null,K,1.4);
    edge(project(-824,-363,z),project(824,-363,z));
    for(let k=0;k<3;k++)on(740-43*k,-395,z,()=>{ring(0,0,11,2,K,k===0?R:W)});
    on(-777,-385,z,()=>txt('world.execute(me);',0,0,33,serif,K,'left',700,0,true));
    rect(-755,170,1510,195,z,W,K,3);
    for(let j=0;j<3;j++)edge(project(-681,223+40*j,z),project(590-j*310,223+40*j,z),2,L);
    on(-683-260*p,-273+190*p,z+60,()=>pointer(0,0,2.4,.06));
  }
  function flat(){
    on(0,3,0,()=>portrait(q,0,0,.76,0,true,.9));
    const [x,y]=project(0,0,0);
    // Paper core remains visible as the cutting die passes edge-on.
    const k=e(p,.27,.44)*(1-e(p,.49,.65));
    if(k>0)group(()=>{
      for(let j=0;j<3;j++){
        const p0=project(0,-482+j*435,-390);
        const p1=project(0,-482+j*435,380);
        edge(p0,p1,1.8,j===1?R:K);q.cross(...p0,12,K);q.cross(...p1,12,K);
      }
      q.ticks(960,540,328,96,26,.14*t,G,k);
      q.ring(960,540,325,1.8,K,null,k);
    },0,0,0,1,k);
    if(Math.abs(ca)<.025)line(x,y-413,x,y+412,5,K);
    for(const j of [-1,1])edge(project(0,j*550,0),project(0,j*664,0),1.5,R);
  }
  function back(){
    const z=-395;
    rect(-840,-443,1680,886,z,W,K,3);
    on(0,0,z,()=>{
      for(let n=0;n<24;n++){
        const a=n*T/24;
        line(...polar(0,0,150,a),...polar(0,0,392,a),1.35,L);
      }
      q.ticks(0,0,354,120,37,0,K);ring(0,0,351,2);q.lace(0,0,325,26,12,t*.04,R,4)
    })
  }
  group(()=>windowPane(),0,0,0,1,1-e(p,.25,.49));
  group(()=>back(),0,0,0,1,e(p,.48,.7));
  flat();
  backOutline();frontOutline();
  // Sight line from the viewer to the transparent leaves.
  for(let j=0;j<4;j++){
    const z=-310+j*180;
    group(()=>{
      const c=j===2?R:K;
      rect(-841,-443,1682,886,z,null,c,1.2);
      for(const i of [-1,1])for(const h of [-1,1]){
        const [x,y]=project(i*840,h*442,z);
        q.cross(x,y,10,c);
      }
    },0,0,0,1,e(p,.16,.38)*(1-e(p,.58,.88)))
  }
  function backOutline(){rect(-840,-443,1680,886,-395,null,G,1.6)}
  function frontOutline(){rect(-840,-443,1680,886,380,null,K,4)}
}

// Fine-line landscape inside the stage. Ink is limited to distant hills; the
// page itself stays pure white. Bands shift independently on the camera move.
export function hills(q,scroll){
  const {g,group,line,paint,poly,dot,ring}=q;
  for(let j=0;j<3;j++){
    const y=(x)=>674+69*j+51*Math.cos(.006*x+2*j)+22*Math.sin(.013*x+j)+11*Math.sin(.0373*x+2.4*j)+4*Math.sin(.109*x)+2*Math.cos(.62*x);
    group(()=>{
      const p=new Path2D();p.moveTo(-120,1030);
      for(let x=-120;x<=2100;x+=3)p.lineTo(x,y(x));
      p.lineTo(2100,1030);p.closePath();paint(p,W,j===2?K:G,1.8);
      const lines=new Path2D();
      for(let x=-110;x<2040;x+=5){
        const v=y(x),h=(v-y(x-12)>0?41:14)+18*j+9*Math.sin(x*.21);
        lines.moveTo(x,v);lines.lineTo(x-12-j*4,v+h);
      }
      paint(lines,null,j===2?K:G,1.04);
    },(j+1)*scroll,0);
  }
}
