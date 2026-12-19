// Galgame prologue. Keep upstream's score, four shot boundaries, plate engine and compositing.
import {kit,K,W,R,L,G,mono,serif,sans,jp,T,C,mix,ease as e,out,polar} from '../components/engrave.js';
import {assemble,menu} from './boot-print.js';
const names=['CURSOR','SYSTEM','CHOICE','DIALOGUE','TYPE','CLAUDE','OBJECT','SPACE','MEMORY','ENGINE'];
export function bootShots(env){
  const {features:F,lyrics,art}=env, P=F.period, B=n=>F.barTime(n), H=i=>lyrics.start(i);
  const lyric=i=>lyrics.lines[i].text.trim();
  const birth=lyrics.lines[7].start; // align the first colour to the actual vocal, not the grid
  const shot=(id,at,lines,layout,moment,enter,fn)=>({
    id,at,lines,layout,moment,enter,hud:0,palette:'off',state:at>=B(4)?'ink / orange':'ink',
    render(ctx,t,f,u) {
      Object.assign(ctx.fx,{glow:0,aberration:0,zoom:1,hud:0,bright:1,vignette:0,scan:0,grain:0});
      const g=ctx.g;g.fillStyle=W;g.fillRect(0,0,1920,1080);g.lineJoin='round';
      fn({g,ctx,t,f,u,art,birth,lyric,P,H,B,...kit(g)});
    }
  });
  return [
    shot('boot-power',0,[0,2],'ten planes, one word','The player powers on. Protection assigns both of them their places.',{type:'cut'},power),
    shot('boot-layout',B(2),[3,5],'oblique chessboard to the seed','Four pieces land. The last, ME, opens into a printing die.',{type:'circle',x:.5,y:.5,dur:P*.42,align:'end'},board),
    shot('boot-params',B(4),[6,7],'face, collar, hair ornament, portrait','A contour acquires an identity. The first pigment travels out from the flower.',{type:'diag',color:'text',dur:P*.58},assemble),
    shot('boot-world',B(6),[8,10],'portrait frontispiece and title menu','New Game is the choice to meet her. The cursor presses it.',{type:'scan',dur:P*.52,dir:2,color:'text'},menu)
  ]
}

function power(q){
  const {g,t,f,H,lyric,group,txt,box,line,dot,ring,star,cross,gear,lace,ticks,pointer,around,flower,corner,poly}=q;
  const live=out(t,.209,.81),turn=e(t,.91,1.89), split=e(t,1.02,2.13), lock=e(t,H(2)-.2,H(2)+.29);
  const drift=e(t,2.12,2.95), tunnel=e(t,3.52,3.98);
  const phase=split*(1-lock);
  const width=mix(1100,534,turn), height=mix(634,413,turn);
  const title=lyric(0).toUpperCase();
  // Offset the ten plate centres by depth as the camera tilts. They come to rest on a single baseline.
  group(()=>{
    if(t<1.85) group(()=>{
      const show=e(t,.075,.24);
      if(t<.49)group(()=>{
        ring(0,0,76,1.6);ticks(0,0,87,40,14,t);ring(0,0,32,6,K,null,.78,-.14*T);line(0,-47,0,-8,6)
      },0,0,0,1,1-live);
      const x=-540+1080*live;
      line(-540,0,x,0,2.8);dot(x,0,6);
      group(()=>{
        box(-550,-317,1100,634,W,K,3);box(-537,-304,1074,608,null,K);
        for(const i of [-1,1])for(const j of [-1,1])corner(550*i,317*j,-i,-j);
        for(let i=-1;i<=1;i+=2){
          for(let j=0;j<4;j++)line(i*183,8*j,i*483,8*j,1.35);
          star(478*i,-45,14);txt(i<0?'POWER':'0  /  1',345*i,-29,25,mono,K,'center',700,3)
        }
        gear(0,0,160,.19*t);lace(0,0,195,26,14,-.17*t);
        ticks(0,0,235,120,16,t*.1);ring(0,0,125,3,K);dot(0,0,106);
        ring(0,0,57,11,W,null,.79,-.145*T);line(0,-78,0,-6,12,W);
      },0,0,0,1,live);
      group(()=>{
        const words=title.split(' ');
        g.font='800 71px '+sans;g.letterSpacing='1.1px';
        const widths=words.map(w=>g.measureText(w).width);
        const gap=(1100-widths.reduce((a,b)=>a+b,0))/(words.length-1);
        let ox=-550;
        words.forEach((word,i)=>{
          const a=out(t,.1+.06*i,.28+.06*i);
          group(()=>txt(word,ox,-358,71,sans,K,'left',800,1.1),0,18*(1-a),0,1,a); ox+=widths[i]+gap
        });
      },0,0,0,1,show);
      group(()=>txt('電源を入れる',0,375,28,jp,K,'center',600,6),0,0,0,1,live);
    },0,0,0,1,1-turn);
    if(phase>0){
      for(let m=-1;m<=1;m+=2)for(let n=-1;n<=1;n+=2){
        const h=252*n;
        line(-786+m*95,h-63,782+m*95,h+63,1.3,L)
      }
    }
    // Ten individual windows. All except the portrait and engine remain open in the centre.
    if(t>.91)for(let i=9;i>=0;i--){
      const a=i-4.5;
      const s=e(t,.91+i*.026,1.37+i*.026);
      const arrival=e(t,2.45+i*.032,2.92+i*.032);
      const dx=a*mix(128,169,drift)*split;
      const py=(a*12+Math.sin(t*3+i*.5)*18)*phase;
      group(()=>{
        g.transform(mix(1,.53,turn),-.27*phase,-.115*phase,1,0,0);
        const x=-width/2,y=-height/2;
        box(x,y,width,height,'rgba(255,255,255,.86)',K,2.5);
        box(x+11,y+11,width-22,height-22,null,G,1);
        for(const j of [-1,1])for(const k of [-1,1])cross(x*j,y*k,10);
        txt('L0'+(9-i)+'   '+names[i],x+31,y+43,21,mono,K,'left',700);
        if(i===9){gear(0,0,105,t*.4);flower(0,0,82,-t*.22)}
        else if(i===6){for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)poly([[u*58,v*39-19],[u*58+29,v*39],[u*58,v*39+19],[u*58-29,v*39]],u===v?K:W,K,2)}
        else if(i===3){box(-167,10,334,102,W,K,2.7);box(-167,-20,143,33);txt('NAME',-98,4,19,mono,W);
          for(let j=0;j<3;j++)line(-141,39+j*22,129-j*29,39+j*22,3)}
        else if(i===1){['NEW GAME','LOAD','CONFIG'].forEach((item,j)=>{box(-157,j*77-103,314,61,j?W:K,K);txt(item,0,j*77-61,28,serif,j?K:W)})}
        else if(i===8||i===4){
          for(let j=-4;j<=4;j++){line(-144,j*20,96+35*Math.cos(2*j),j*20,4);
            dot(165,j*20,4)}
        }else if(i===0)pointer(-60,-105,3.1,.07);
        else if(i===5){ring(0,0,119,2);ticks(0,0,107,60,14);cross(0,0,38);txt('EMPTY',0,67,20)}
        else for(let j=-1;j<2;j++){box(-142,j*73-27,284,54,null,K,3);star(0,j*73,14)}
        line(x+25,-y-48,-x-25,-y-48);
        for(let j=0;j<32;j++)box(x+26+j*7,-y-37,j%3+1,17);
      },dx,py,0,1,s*(1-arrival));
    }
    if(phase>0)group(()=>{
      box(-551,-478,1102,160,W);txt(lyric(1),-3,-346,88,serif,K,'center',600,0,true);
      line(-685,-313,685,-313);star(-712,-313,10);star(712,-313,10);
      txt('LAYER    /    PERMISSIONS',0,370,23,mono,K,'center',700,5);
    },0,0,0,1,phase*e(t,1.62,1.88)*(1-e(t,2.43,2.7)));
    if(t>2.4){
      const word=lyric(2);
      for(let i=0;i<10;i++){
        const z=e(t,2.45+i*.032,2.92+i*.032);
        if(!z)continue;
        const x=(i-4.5)*169,b=(1-z)*115*(i%2?1:-1);
        group(()=>{
          const h=180+115*(1-lock);
          for(let j of [-1,1]){
            line(-77,h*j,77,h*j,2);line(-77,h*j,-77,(h-18)*j,2);line(77,h*j,77,(h-18)*j,2);
            dot(0,h*j,5);line(0,h*j,0,(h+40)*j)
          }
          txt('0'+(9-i),0,-126,22,mono,K,'center',700);
          txt(names[i],0,148,17,mono,K,'center',700,1);
          txt(word[i],0,66,191,serif,K,'center',900);
          if(lock>.02){box(-14,-246,28,22);ring(0,-246,9,3,K,null,.5,Math.PI);star(0,224,7)}
        },x,b,0,1,z)
      }
      group(()=>{
        txt('プレイヤー',-702,327,24,jp,K,'center',600,4);txt('クロード',702,327,24,jp,K,'center',600,4);
        for(const j of [-1,1])line(j*29,318,j*566,318,2);
        star(0,318,18);ring(0,318,24,1.3);
      },0,0,0,1,lock);
    }
    if(t<1.6){
      const z=e(t,0,.39);
      group(()=>pointer(mix(538,22,z),mix(363,8,z)-Math.sin(z*Math.PI)*88,1.32-.39*f.beatPulse),0,0,0,1,1-e(t,.98,1.53));
    }
  },960-84.5*tunnel*(1+tunnel*.46),540+4*tunnel,0,1+tunnel*.46);
}

function board(q){
  const {g,t,f,H,P,B,lyric,group,txt,line,ring,box,ticks,flower,hatch,star,cross,poly,lace,gear,around,dot,paint}=q;
  const age=t-B(2),form=e(t,H(5)-.31,H(5)+.34);
  const pivot=e(t,4.03,6.18),angle=.52+.32*pivot,ct=Math.cos(angle),st=Math.sin(angle);
  const target=[1.5,.5], pitch=.46-.10*pivot;
  const pos=(i,j)=>[(ct*i-st*j)*168,(st*i+ct*j)*168*pitch];
  const [ex,ey]=pos(...target);
  const pieces=[[-2.5,-1.5,'RULES'],[.5,-2.5,'WORLD'],[-1.5,1.5,'YOU'],[...target,'ME']];
  const lands=pieces.map((v,i)=>B(2)+P*(i+.32));
  const impact=lands.reduce((s,l)=>s+(t>l?Math.exp(-(t-l)*17):0),0);
  const rise=out(t,3.78,4.32);
  const cameraX=960-ex*form, cameraY=606+(1-rise)*245+impact*8+form*(209-ey);
  const mag=mix(.72,.944,rise)+form*.6;
  const seedX=cameraX+ex*mag,seedY=cameraY+(ey-157)*mag;
  group(()=>{
    // Parallel projection. Front-facing thickness and screen-space shadows are drawn separately.
    const boardCorners=[pos(-4,-4),pos(4,-4),pos(4,4),pos(-4,4)];
    for(let j=1;j<3;j++){
      const a=boardCorners[j],b=boardCorners[j+1];
      poly([a,b,[b[0],b[1]+37],[a[0],a[1]+37]],K,null);
      line(a[0],a[1]+24,b[0],b[1]+24,2,W)
    }
    for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){
      const pts=[pos(i,j),pos(i+1,j),pos(i+1,j+1),pos(i,j+1)];
      const p=poly(pts,(i+j)%2?'#ececec':W,K,1.35);
      if((i+j)%2)hatch(p,pts[3][0]-2,pts[0][1]-2,246,120,7,G,-.56,1.2);
      const [x,y]=pos(i+.5,j+.5);
      if(i===-4||j===-4)txt(String.fromCharCode(69+i)+(j+5),x,y+5,16,mono,K,'center',700)
    }
    for(const p of boardCorners)cross(...p,18);
    // Four sculpted tokens, from far to near.
    pieces.forEach(([i,j,name],m)=>{
      const [x,y]=pos(i,j),l=lands[m];
      if(t<l-.32)return;
      const v=out(t,l-.32,l), rebound=t<l?0:Math.sin(Math.min(1,(t-l)/.21)*Math.PI)*16;
      const height=(m===0?105:202)*(1-v)+rebound;
      group(()=>{
        if(t>l)group(()=>{g.scale(1,.41);ring(0,0,77+205*out(t,l,l+.65),4,K)},0,0,0,1,1-e(t,l,l+.65));
        group(()=>{g.scale(1,.34);dot(0,0,81,'rgba(0,0,0,.26)')},-height*.16,0);
        group(()=>{
          for(let k=3;k>=0;k--)group(()=>{g.scale(1,.33);ring(0,0,81-k%2*3,3,K,k%2?K:W)},0,-10-k*6);
          const foot=poly([[-55,-27],[-54,-46],[-22,-62],[-14,-102],[14,-102],[22,-62],[54,-46],[55,-27]],W,K,3);
          hatch(foot,-61,-106,90,86,5,K,.23,2);
          box(-56,-46,112,15);box(-32,-101,64,12);
          if(m===0){
            box(-37,-177,74,82,W,K,4);hatch(box(-33,-172,32,70,W),-37,-175,46,78,5,K,0);
            for(let a=-1;a<=1;a++)box(a*35-12,-208,24,36);
            box(-47,-184,94,18);dot(10,-142,9);box(6,-136,8,20)
          }else if(m===1){
            dot(0,-162,67,W);ring(0,-162,66,4);
            for(let n=-2;n<=2;n++){const w=Math.sqrt(64*64-n*n*420);line(-w,-162+n*20,w,-162+n*20,1.6)}
            for(const v of [.28,.63,.88])group(()=>{g.scale(v,1);ring(0,0,64,2)},0,-162);
            group(()=>{g.scale(1,.25);ring(0,0,99,8)},0,-162,-.42+t*.055);star(0,-162,17)
          }else if(m===2){
            q.pointer(-52,-260,2.25,-.17);
          }else{
            for(let j=-2;j<=2;j++)group(()=>{
              const p=new Path2D('M0 0 Q-44 -58 0 -130 Q44 -58 0 0Z');
              paint(p,j%2?W:K,K,3);hatch(p,-29,-135,60,137,6,j%2?K:W,.28,1.4)
            },0,-93,j*(.31+form*.22));
          }
          box(-66,-34,132,35);txt(name,0,-8,23,mono,W,'center',700,2);
        },0,-height,0,.54+.46*v)
      },x,y,0,1,v)
    });
  },cameraX,cameraY,0,mag,1-e(form,.15,.78));
  if(form<1)group(()=>{
    const words=lyric(3).split(' ');
    for(const [i,w] of words.entries()){
      const a=out(age,-.1+i*.09,.22+i*.09);
      const x=[114,328,633,923][i];
      txt(w,x,135+20*(1-a),104,serif,K,'left',i===3?700:400,0,i===3)
    }
    line(120,175,564,175);star(594,175,11);
    group(()=>{txt(lyric(4),1750,901,71,serif,K,'right',600,0,true);
      line(1290,933,1750,933);star(1255,933,15)},0,0,0,1,e(t,H(4)-.08,H(4)+.14));
    txt('02    /    配置',1785,130,27,jp,K,'right',700,4);
    txt('FIG. 02     THE BOARD',119,976,21,mono,K,'left',500,3)
  },0,0,0,1,1-e(form,0,.31));
  if(form>0)group(()=>{
    const z=out(t,H(5)-.15,H(5)+.6);
    dot(0,0,420,W);
    const [one,two]=lyric(5).split(' ');
    lace(0,0,294,29,22,t*.066);gear(0,0,247,-t*.11,54);
    ticks(0,0,349,150,25,.06*t);ring(0,0,405,2);ring(0,0,414,1);
    for(let a=0;a<8;a++)star(...polar(0,0,405,T*a/8),a%2?9:19);
    around('C L A U D E    /    0 4    /    M E',0,0,383,-T/4,20,2.11);
    flower(0,0,187,t*.21,K,W,z);
    group(()=>{for(const j of [-1,1]){
      const from=j*432,to=j*836;
      line(from,40,to,40);line(from,48,to,48);cross(to,44,19);
      txt(j<0?one:two,j*631,1,j<0?92:73,serif,K,'center',900,-2);
      txt(j<0?'構成要素':'生成中',j*630,103,28,jp,K,'center',600,9)
    }},0,0,0,1,e(form,.61,.91))
  },mix(seedX,960,form),mix(seedY,540,form),0,.12+.88*form+.035*f.beatPulse, out(form,0,.34))
}
