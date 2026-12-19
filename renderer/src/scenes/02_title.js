// ACT II · 明天还能见面吗？  Score frames [907,1765).
// Stable public shot IDs; "chat-*" are lookup keys shared with the timing sheet.
import {kit,K,W,R,G,L,T,mono,sans,serif,jp,polar,C,mix,ease as e,out} from '../components/engrave.js';
import {menu} from './boot-print.js';
import {portrait,lock,spray,reverse,hills} from './meeting-plates.js';
import {sparkTips} from '../components/motif.js';
export const HANDOFF={cx:960,cy:486,r:300,rot:.26};
const ink='"Yu Gothic","MS Gothic",sans-serif';
const book='"Yu Mincho","SimSun","Yu Gothic",serif';
const labels=['CURSOR','SYSTEM','CHOICE','DIALOGUE','TYPE','CLAUDE','OBJECT','SPACE','MEMORY','ENGINE'];
const question='また明日も、会える？';
const choiceTime=25.0363; // 53.5 beats after the anacrusis
// Hidden from the stage. Only the committed answer changes the relationship.
export const firstChoice=t=>t<choiceTime?null:{affection:5,trust:10,dependency:0};
export function titleShots(env){
  const {features:F,lyrics,art}=env,P=F.period,B=n=>F.barTime(n),H=i=>lyrics.start(i);
  const shot=(id,bar,layout,moment,fn)=>({
    id,at:B(bar),layout,moment,hud:0,palette:'off',state:'ink / orange',enter:{type:'cut'},
    ...(bar===8?{lines:[11,11]}:{}),
    render(ctx,t,f,u){
      Object.assign(ctx.fx,{glow:0,aberration:0,zoom:1,hud:0,bright:1,vignette:0,scan:0,grain:0});
      const g=ctx.g;
      g.save();g.fillStyle=W;g.fillRect(0,0,1920,1080);g.lineJoin='round';
      fn({g,ctx,t,f,u,art,P,B,H,lyric:i=>lyrics.lines[i].text.trim(),...kit(g)});
      g.restore()
    }
  });
  return [
    shot('title',8,'ten permission gates and a title page','The title opens from the pressed button.',title),
    shot('chat-open',9,'reverse stage to the first greeting','A proof on the back of the window takes a breath.',greeting),
    shot('chat-type',12,'calendar escapement and a hidden choice','The page is locked, but the question is not.',stage),
    shot('chat-think',14,'a nod into the twelve points','An immediate yes.',answer)
  ]
}

function title(q){
  const {t,g,P,B,group,txt,poly,paint,box,star,ring,corner,line,dot,ticks,flower,cross,around}=q;
  const b=(t-B(8))/P;
  const open=e(b,.05,.77);
  if(open<1)group(()=>{
    const s=1+.045*open*open;
    g.translate(517,595);g.scale(s,s);g.translate(-517,-595);
    menu(q)
  });
  if(!open)return;
  // The orange selection rule becomes the opening in the first plate.
  group(()=>{
    const x=mix(495,960,open),y=mix(595,540,open),w=620+1440*open,h=75+1100*open;
    if(open<1){
      box(x-w/2,y-h/2,w,h,W,R,9);g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();
    }
    const d=e(b,.08,1.96),settle=e(b,1.48,1.98);
    for(const i of [-1,1])for(const j of [-1,1])
      line(960,540,960+i*1300,540+j*790,1.6,G);
    // Rectilinear projection, each lock fixed to a separate frame, far to near.
    for(let i=9;i>=0;i--){
      const depth=1+i*.273-.34*d;
      if(depth<.23)continue;
      const z=.97/depth, r=i*T/10;
      const dx=54*Math.sin(2.6*d+r*.12)*(1-d);
      const dy=39*Math.cos(3*d+r*.12)*(1-d);
      group(()=>{
        box(-830,-454,1660,908,null,i%2?G:K,2.8);
        if(i===9){
          dot(0,0,292,W);ring(0,0,287,5);ticks(0,0,292,72,55,.13*b);
          flower(0,0,222,-.32*b,R)
        }
        box(-816,-440,1632,880,null,i%3?G:R,2);
        for(const a of [-1,1])for(const v of [-1,1])corner(a*810,v*433,-a,-v);
        for(const a of [-1,1]){
          for(let k=0;k<43;k++)line(-630+k*30,411*a,-630+k*30,(411-(k%5?9:19))*a,2,G);
          line(789*a,-340,789*a,340,2,R);
          for(let j=0;j<8;j++)star(788*a,j*77-272,10,K)
        }
        const side=i%2?-1:1;
        dot(side*707,0,73,W);ring(side*707,0,73,2,K);lock(q,side*707,0,.78);
        txt(String(9-i).padStart(2,'0')+'  /  '+labels[i],-672,-363,29,mono,K,'left',700,2);
        txt('P R O T E C T I O N',680,380,24,mono,K,'right',700);
      },960+dx*z,540+dy*z,(1-d)*.021*(i-4),z,1-settle);
    }
    // Inscription is inked on the last sheet, then the camera enters the portrait.
    const a=out(b,1.3,2.12),z=e(b,3.27,4);
    if(a>0)group(()=>{
      g.translate(960,540);
      const sc=.945+.055*a;
      g.scale(sc,sc);g.translate(-960,-540);
      box(-55,-45,2030,1170,W);
      for(const i of [-1,1]){
        const y=540+i*438;
        line(95,y,1825,y,2);line(95,y+i*9,1825,y+i*9,1);
        for(const j of [-1,1]){corner(960+j*857,y,-j,-i);star(960+j*800,y-i*23,13,R)}
      }
      ring(537,432,291,1.5,L);ticks(537,432,291,120,22,b*.06,G);
      for(let j=-3;j<=3;j++) {
        const p=new Path2D();p.ellipse(537,432,Math.abs(j*73)+1,290,-.31,0,T);
        paint(p,null,L,1.35)
      }
      line(122,480,1774,480,1.6,G);line(122,819,1782,819,2);
      txt('M I L I',1699,206,29,mono,K,'right',700,5);
      line(1426,196,1538,196,2);star(1398,196,12,R);
      group(()=>{
        txt('world.',180,451,384,serif,R,'left',900,-18);
      },0,35*(1-a));
      txt('world.',180,451,384,serif,K,'left',900,-18);
      const pr=out(b,1.66,2.3);
      group(()=>txt('execute',150,775,282,serif,K,'left',700,-13,true),-110*(1-pr),0,0,1,pr);
      const fit=e(b,1.65,2.33);
      for(const side of [-1,1]){
        txt(side===-1?'(':')',1352+side*(218+90*(1-fit)),769,345,serif,K,'center',600);
      }
      const fall=out(b,2.18,2.65);
      group(()=>txt(';',1716,756,288,serif,R,'center',900),0,-325*(1-fall),0,1,fall);
      group(()=>{
        dot(1352,620,170,W);ring(1352,620,173,3,K);ticks(1352,620,178,96,14,.19*b);
        g.beginPath();g.arc(1352,620,166,0,T);g.clip();
        portrait(q,1352,641,.32);
        box(1166,664,370,94,K);txt('me',1352,735,113,serif,W,'center',700,-3,true)
      },0,0,0,1,e(b,1.63,2.04));
      txt('FIG.  05',174,905,26,mono,K,'left',600,2);
      line(360,897,873,897);flower(960,897,46,b*.14);line(1047,897,1552,897);
      txt('DAY   /   01',1745,905,25,mono,K,'right',600);
    },0,0,0,1,a)
    // Push through the flower inside the parentheses. Stationary paper
    // around the iris keeps large black glyphs out of the lens.
    if(z>0)group(()=>{
      const x=mix(1421,960,z),y=mix(495,540,z),r=24+572*z;
      dot(x,y,r+8,W);ring(x,y,r+8,2,K);ticks(x,y,r+11,96,19,.12*z);
      g.beginPath();g.arc(x,y,r,0,T);g.clip();
      const s=.32+2.21*z;
      portrait(q,x-217*s,y+458*s,s);
    })
  });
}

function greeting(q){
  const {g,t,B,P,group,ring,ticks,around,line,dot,cross,star,txt}=q;
  const b=(t-B(9))/P;
  if(b<3){reverse(q,b/3);return}
  if(b<5){
    const pan=b<4?0:1,zoom=pan?2.11+.085*(b-4):2.8+.12*(b-3);
    const x=mix(760,571,pan),y=mix(217,793,pan);
    // Two registered landmarks on the same vector plate; no image dissolve.
    group(()=>{
      g.beginPath();g.rect(405,0,1110,1080);g.clip();
      portrait(q,960+(543-x)*zoom,540+(675-y)*zoom,zoom);
    });
    for(const j of [-1,1]){
      const X=960+j*555;
      line(X,0,X,1080,3);line(X+j*11,0,X+j*11,1080,1.25);
      for(let m=1;m<54;m++)line(X+j*11,m*20,X+j*(m%5?22:45),m*20,1.2);
      cross(X+j*79,540,18);star(X+j*179,201,12,R);star(X+j*179,879,12);
    }
    group(()=>{
      txt(b<4?'01':'02',196,520,93,serif,K,'center',900);
      txt(b<4?'髪飾り':'襟元',196,605,35,ink,K,'center',600,3);
      txt(b<4?'FLOWER':'BROOCH',1724,560,30,mono,K,'center',700,3)
    },0,0,0,1,1-4*pan*(1-pan));
    ring(960,540,341,3,W);ring(960,540,345,1.6,K);ticks(960,540,348,96,25,.3*b,K);
    return
  }
  stage(q)
}


// Folded day indicator. The turning corner is clipped to the paper; the
// wheel hits its mechanical stop before the hidden answer is revealed.
function dateWheel(q,b){
  const {t,group,line,paint,box,poly,txt,dot,ring,star,hatch}=q;
  const k=out(b,.92,1.94), spring=e(b,1.97,2.54);
  const theta=Math.max(0,b-2.52), jitter=Math.sin(theta*17)*Math.exp(-theta*3.8);
  const fold=k*(1-spring);
  group(()=>{
    const x=210,y=176;
    group(()=>{
      for(let i=3;i>0;i--)box(-9+i*4,5+i*4,332,220,W,K,2);
      box(-10,0,332,220,W,K,3);
      box(-10,0,332,43,K);
      txt('D A Y',16,31,25,mono,W,'left',600,5);
      for(let i=0;i<5;i++){
        const u=160+i*33;ring(u,17,7,2,W);line(u,-12,u,14,6,K);line(u,-10,u,14,1.8,W);
      }
      const side=319-164*fold;
      if(fold>0)txt('02',230,166,85,serif,R,'center',800);
      const leaf=poly([[-8,44],[320,44],[320,214-142*fold],[side,218],[-8,218]],W,K,2.2);
      group(()=>{
        q.g.clip(leaf);txt('01',148,190,174,serif,K,'center',900,-7);
        star(37,129,10,R);star(271,129,10,R);
      });
      if(fold>.001){
        const turn=poly([[320,214-142*fold],[side,218],[side+18*fold,214-140*fold]],W,K,2.4);
        hatch(turn,side,218-148*fold,166*fold,155*fold,5,K,.48,1.15);
      }
      const h=out(b,.33,.96)-spring;
      box(52,218,217,64,h>.5?R:W,K,2);
      txt('DAY 02',160,262,31,mono,h>.5?W:K,'center',700,4);
      for(const i of [-1,1])star(160+86*i,250,7,h>.5?W:K);
      const show=out(b,1.32,1.96)*(1-e(b,2.71,3.28));
      if(show>0)group(()=>{
        const a=1-e(b,2.02,2.6);line(262,225,383,225,6);
        q.gear(345,218,77,-a*.86,24);
        lock(q,345,213,.86+.2*fold,jitter*.33)
      },0,0,0,1,show)
    },x,y+6*jitter,fold*-.024+.012*jitter,1);
  })
}

function paperFrame(q,a){
  const {g,t,line,group,box,dot,star,corner,cross,txt}=q;
  if(a<=0)return;
  for(const i of [-1,1])for(const j of [-1,1]){
    const x=960+898*i,y=540+478*j;
    line(x,y,x-898*i*a,y,2.6);line(x,y,x,y-478*j*a,2.6);
    line(x-9*i,y-9*j,x-(9+889*a)*i,y-9*j,1.2);
    line(x-9*i,y-9*j,x-9*i,y-(9+469*a)*j,1.2);
    group(()=>corner(x,y,-i,-j),0,0,0,1,a);
    star(x-46*i,y-46*j,10*a);dot(x-65*i,y-65*j,3*a,R);
    if(a<1){cross(x-898*i*a,y,12);cross(x,y-478*j*a,12)}
  }
}
const label1='よろしくね。',label2='一緒に遊ぼう。';
function choices(q,b){
  const {g,t,group,txt,box,poly,star,line,ring,flower}=q;
  const pressed=firstChoice(t);
  [label1,label2,question].forEach((str,i)=>{
    const r=i===2?out(b,2.76,3.72):out(b,-1.88+i*.25,-1.16+i*.25);
    if(r===0)return;
    const y=326+118*i;
    group(()=>{
      const hot=i===2?e(b,4.14,4.74):0;
      function cell(x,y,w,h,c,k){
        return poly([[x+14,y],[x+w-14,y],[x+w,y+14],[x+w,y+h-14],[x+w-14,y+h],[x+14,y+h],[x,y+h-14],[x,y+14]],c,k,2.4)
      }
      cell(1250,y-42,532,92,K,K);
      const path=cell(1244,y-48,532,92,W,K);
      group(()=>{
        g.clip(path);if(hot>0)box(1243,y-50,535*hot,96,R);
        const drawText=c=>{
          txt('0'+(i+1),1294,y+7,21,mono,c,'center',700);
          line(1332,y-24,1332,y+20,1.6,c);
          txt(str,1354,y+10,i===2?32:35,ink,c,'left',700,1);
          star(1745,y,10,i===2&&hot===0?R:c);
        };
        drawText(K);
        if(hot>0){g.beginPath();g.rect(1243,y-50,535*hot,96);g.clip();drawText(W)}
      });
    },68*(1-r),i===2?(-25*(1-r)+(pressed?4:0)):0,0,1,r)
  });
}

function dialogue(q,b,reply){
  const {g,t,group,txt,box,poly,paint,star,dot,hatch,line,ring,flower,around}=q;
  const draw=out(b,-5.74,-4.64); if(!draw)return;
  const x=196, end=1724, y=792;
  // Each rail starts with a travelling registration mark.
  if(draw<1)for(const j of [-1,1]){
    const v=960+763*draw*j;
    for(const yy of [792,968]){
      line(960,yy,v,yy,2);
      q.cross(v,yy,13);dot(v,yy,4,R);
    }
  }
  // Recessed double rule, cut corners and a folded black name ribbon.
  group(()=>{
    if(draw<1){
      g.beginPath();g.rect(960-788*draw,668,1576*draw,352);g.clip()
    }
    const panel=poly([[x+30,y],[end-30,y],[end,y+30],[end,938],[end-30,968],[x+30,968],[x,938],[x,y+30]],W,K,4);
    poly([[x+34,y+10],[end-34,y+10],[end-10,y+34],[end-10,934],[end-34,958],[x+34,958],[x+10,934],[x+10,y+34]],null,K,1.5);
    for(const i of [-1,1]){
      const X=960+i*721;
      star(X,880,15,K);dot(X,848,3,R);dot(X,912,3,R);
      for(const j of [-1,1]){line(X,880+42*j,X,880+58*j);star(X-18*i,880+54*j,6)}
    }
    poly([[250,795],[220,743],[275,743],[275,795]],R,K,2);
    poly([[676,795],[706,743],[650,743],[650,795]],R,K,2);
    box(257,721,414,77,K);box(264,728,400,63,null,W,1.4);
    const player=b>5.5&&!reply;
    txt(player?'あなた':'クロード',381,773,35,ink,W,'center',700,3);
    line(488,742,488,777,1.2,W);txt(player?'PLAYER':'CLAUDE',575,766,20,mono,W,'center',600,3);
    flower(286,758,13,.05*t,W,K);
    const text=reply?'うん。':b>5.5?question:'はじめまして。クロードです。';
    const n=reply?text.length:Math.floor(out(b,-4.61,-1.81)*(text.length+.1));
    if(text===question)txt(question,960,901,61,ink,K,'center',700,6);
    else txt(text.slice(0,n),316,903,reply?64:50,ink,K,'left',700,4);
    if(reply){
      const bloom=out(b,8,8.83);
      line(551,883,551+154*bloom,883,1.2,R);
      group(()=>{
        flower(752,883,30,.28*(b-8),R,W,bloom);
        ring(752,883,38,1.2,R,null,bloom);
        star(805,883,7,K)
      },0,0,0,1,bloom);
    }
    if(n===text.length){
      group(()=>poly([[0,0],[24,0],[12,15]],R,null),1580,897+5*Math.sin(t*6));
    }
    if(text===question)return;
    line(1233,829,1605,829,1.3,L);
    txt('タイトルへ',1595,868,24,ink,K,'right',500,3);
    poly([[1417,858],[1430,849],[1430,867]],R,null);
    for(let j=0;j<3;j++)star(1190-j*26,829,j===0?7:4,G)
  })
}

function selection(q,b,hinge,read){
  const {g,t,group,pointer,ring,line,star,dot,ticks}=q;
  if(b<-2.2||b>6.23)return;
  // A single physical mouse; travel, approach, press, release and constrained recoil.
  const u=e(b,-1.76,.93),v=e(b,2.52,4.85);
  const x=mix(1303,412,u)+93*hinge-82*Math.sin(u*Math.PI)+1297*v-113*Math.sin(v*Math.PI);
  const y=mix(862,421,u)+55*hinge+65*Math.sin(u*Math.PI)+154*v+135*Math.sin(v*Math.PI);
  const tap= Math.sin(Math.PI*e(b,.86,1.19))+Math.sin(Math.PI*e(b,5.36,5.69));
  group(()=>{
    const hit=b>=5.5?5.5:1;
    const m=out(b,hit,hit+.68);
    if(m>0&&m<1)group(()=>{
      ring(x,y,14+77*m,2.5,R);ticks(x,y,18+80*m,28,22,.15,K)
    },0,0,0,1,1-m);
    pointer(x,y,1.01-.22*tap,-.09+.15*Math.sin(v*3.14))
  },0,0,0,1,e(b,-2.18,-1.67)*(1-e(b,5.75,6.2)))
}


// Two linked type planes. The date is behind the cutout, the question in front.
function tomorrow(q,b,front){
  const {t,g,group,line,txt,star,dot,box}=q;
  const a=out(b,front?6.26:5.53,front?7.06:6.27)*(1-e(b,7.85,8.24));
  if(!a)return;
  if(!front){
    group(()=>{
      txt('明',439,568,481,book,R,'center',900);
      txt('日',1460,568,481,book,R,'center',900);
      for(const x of [439,1460]){
        line(x-230,622,x+230,622,2,K);line(x-230,629,x+230,629,1,K);
        star(x,625,16,K)
      }
    },0,(1-a)*230,0,1,a);
  }else{
    group(()=>{
      const x=1274,y=656;
      const s='会える？';
      for(let j=0;j<s.length;j++){
        group(()=>{
          g.font='900 152px '+book;g.textAlign='center';g.lineWidth=14;g.lineJoin='round';
          g.strokeStyle=W;g.textBaseline='alphabetic';g.strokeText(s[j],0,0);
          txt(s[j],0,0,152,book,K,'center',900)
        },1140+j*149,708-20*j+(1-out(b,6.2+j*.14,6.76+j*.14))*133,-.12,1)
      }
      box(260,792,1400,152,W);
      txt(question,960,901,63,ink,K,'center',700,7)
    },110*(1-a),0,0,1,a);
  }
}

function stage(q){
  const {t,g,B,P,group,line,box,paint,txt,ring,dot,ticks,star,around,lace,corner,cross}=q;
  const b=(t-B(12))/P;
  const reply=b>=8;
  const intro=1-e(b,-7,-5.38), real=out(b,-7,-5.5),ui=out(b,-6.67,-5.13);
  const hinge=e(b,-.35,1.05)*(1-e(b,2.06,3.53));
  const read=e(b,2.32,3.67)*(1-e(b,5.4,6.35));
  const hit=out(b,5.49,6.13)*(1-e(b,7.8,8.36));
  const bounce=b>2?Math.sin(17*(b-2))*Math.exp(-3.05*(b-2)):0;
  const shy=Math.sin(Math.PI*e(b,-5.28,-3.41)), nod=Math.sin(Math.PI*e(b,8,9.39));
  const cycle=Math.sin(2.47*t);
  const z=.756+.005*cycle+.02*hit;
  const cx=916+6*Math.sin(1.49*t)-13*shy+13*nod;
  const cy=603+6*cycle+43*shy+54*nod;
  const angle=-.006+.006*Math.sin(t*1.6)-.063*shy+.073*nod;
  // Aim through the flower centre in the portrait's own local coordinates.
  const X=cx+z*(217*Math.cos(angle)+458*Math.sin(angle));
  const Y=cy+z*(217*Math.sin(angle)-458*Math.cos(angle));
  const dive=e(b,9.25,11.97);
  const camZ=(1+.215*intro+.081*hinge+.035*read+.021*hit+.054*nod)*Math.pow(1.55,dive);
  const camX=mix(960-33*hinge+17*read, X, dive);
  const camY=mix(540+16*intro-10*hinge-14*read, Y, dive);
  group(()=>{
    g.translate(960,540-54*dive);g.scale(camZ,camZ);g.translate(-camX,-camY);
    // The backplate moves more slowly than the paper proscenium.
    const parallax=(960-camX)*.11;
    group(()=>{
      g.beginPath();g.rect(73,73,1774,934);g.clip();
      group(()=>{
        const r=418;
        ring(0,0,r,1.3,G);ring(0,0,r-7,2.1,K);
        ticks(0,0,384,144,23,.042*t,G);
        for(let j=0;j<72;j++){
          const a=j*T/72+t*.018;
          line(...polar(0,0,254,a),...polar(0,0,(j%3===0?375:326)+4*Math.sin(t*3+j),a),1.3,j%6?L:R);
          if(j%6===0)star(...polar(0,0,435,a),8,R)
        }
        lace(0,0,348,24,16,-t*.031,R,4);
      },927+parallax,515,0,.82+.18*real,1-hit);
      group(()=>hills(q,parallax*.37),0,62*(1-ui),0,1,ui*(1-hit));
      for(let j=0;j<13;j++){
        const s=j%2?-1:1, x=950+s*(310+185*Math.sin(j*73+t*.4));
        star(x,174+35*j+7*Math.sin(t*3+j),4+(j%4)*2,j%3?K:R)
      }
      tomorrow(q,b,false);

      portrait(q,cx,cy,z,angle,false,1-e(b,-6.68,-5.32));
      // foreground botanical wings mask the portrait's lower cut edge
      for(const side of [-1,1]){
        const u=out(b,-6.4,-4.2), wind=.021*Math.sin(3*t)+bounce*.12;
        spray(q,960+side*427+parallax*.07,842,.79,side,u,wind);
        spray(q,960+side*716,998,1.05,side,u,wind*.7);
        spray(q,960+side*778,997,.69,-side,u,-wind);
      }
      if(!reply)group(()=>dateWheel(q,b),-20*hinge,-42*hinge,-.021*hinge,1+.26*hinge,ui*(1-e(b,2.76,3.43)));
      if(!reply)group(()=>choices(q,b),-148*read+100*e(b,-.18,.55)*(1-e(b,2.32,3.34)),bounce*8-48*read,0,1+.088*read,(1-e(b,5.56,6.16))*(1-e(b,-.24,.32)+e(b,2.4,3.1)));
      // Slide the dialogue apron out before the close-up; never crop a sentence.
      const leave=e(b,-.48,.34)*(1-e(b,5.62,6.27));
      if(leave<1)group(()=>dialogue(q,b,reply),0,335*leave);
      if(!reply)tomorrow(q,b,true);
      selection(q,b,hinge,read)
    });
    group(()=>paperFrame(q,ui),0,0,0,1,1-e(b,9.14,10.25));
  });
}

function answer(q){
  const {t,g,B,P,group,line,ring,ticks,txt,star,paint,dot,around,lace,cross,gear}=q;
  const b=(t-B(14))/P;
  const wipe=e(b,3.72,4.61);
  if(wipe<1)stage(q);
  if(b<3.21)return;
  const {cx,cy,r,rot}=HANDOFF;
  const settle=e(b,5.31,6.86);
  const grown=out(b,3.83,5.72);
  const phase=rot-.87*(1-grown);
  const radius=mix(125,348,grown)-48*settle;
  const tips=sparkTips(0,0,radius,phase);
  group(()=>{
    // A white margin is cut from the original flower rather than a full-frame fade.
    if(wipe<1){
      const mask=new Path2D();
      for(let j=0;j<360;j++){
        const a=T*j/360;
        mask.lineTo(...polar(0,0,(1280+96*Math.cos(a*12))*wipe,a))
      }
      g.clip(mask);
    }
    q.box(-1000,-600,2000,1200,W);
    const guide=1-settle;
    // A compass opens from the pin, scribing the last twelve coordinates.
    const scribe=e(b,4.29,5.92);
    for(let j=0;j<12;j++){
      const a=phase+j*T/12-T/4;
      const r1=388+20*Math.sin(j*1.27);
      const rr=11+15*Math.sin(Math.PI*scribe);
      const [X,Y]=polar(0,0,r1-13,a);
      group(()=>{
        cross(X,Y,rr,K);
        dot(X,Y,4,R)
      },0,0,0,1,guide*e(b,4.32+j*.077,4.52+j*.077))
    }
    group(()=>{
      const r1=354+66*grown;
      ring(0,0,r1,2.3);ring(0,0,r1+8,1.4);ticks(0,0,r1-35,144,31,-.08*b);
      lace(0,0,r1-40,19,12,.12*b,K,4);
      around('D A Y   0 1    /    C L A U D E',0,0,r1+38,-T/4,21,1.85,K);
      for(let i of [-1,1]){
        line(455*i,0,860*i,0);line(455*i,7,860*i,7);star(i*455,3,11,R);cross(872*i,4,12);
        txt(i<0?'FIG. 08':'12 PTS',i*657,-39,35,mono,K,'center',600,3);
        txt(i<0?'髪飾り':'座標',i*657,80,36,ink,K,'center',600,8)
      }
      for(let i=0;i<12;i++)line(...tips[i],...tips[(i+5)%12],1.35,G);
      q.poly(tips,null,K,1.7);
    },0,0,0,1,guide);
    for(let j=0;j<12;j++){
      const [x,y]=tips[j], len=Math.hypot(x,y);
      const w=(.145-.048*settle)*radius;
      group(()=>{
        const path=new Path2D();
        path.moveTo(0,-16);path.bezierCurveTo(-w,-.31*len,-w,-.84*len,0,-len);
        path.bezierCurveTo(w,-.84*len,w,-.31*len,0,-16);
        paint(path,j%2?'rgb('+[24+205*settle,24+70*settle,24+11*settle].map(Math.round).join(',')+')':R,W,3);
        group(()=>{
          for(let m=-1;m<=1;m++)line(m*6,-52,m*13,-len*.82,1.5,W);
        },0,0,0,1,guide);
        ring(0,-len,6+8*(1-settle),1.9,K,W);
        dot(0,-len,4.8,R)
      },0,0,Math.atan2(y,x)+T/4);
    }
    dot(0,0,radius*.16,W);ring(0,0,radius*.135,2,K);dot(0,0,radius*.1,R)
  },cx,cy)
}
