import {K,W,R,G,L,T,mix,ease as e,out,C,mono,serif,sans,jp,polar} from '../components/engrave.js';
const bust='f_bust';
// A line system follows the actual contour masks of the repository artwork.
function study(q,cx,cy,scale,amount){
  const {art,g,group,t,hatch,line,dot,cross,ring,paint,txt}=q;
  const shape=ink=>art.inkPath(bust,ink,true);
  const density=out(t,7.86,8.85);
  group(()=>{
    g.translate(-cx,-cy);
    const hair=shape('orange'), body=shape('black');
    paint(shape('all'),W,K,2.2/scale);
    if(amount>.01){
      group(()=>{paint(hair,'#d0d0d0');paint(body,K)},0,0,0,1,amount)
    }
    group(()=>{
      g.clip(hair,'evenodd');
      // Curved engraved strokes grow continuously along the strands.
      const p=new Path2D();
      for(let j=-450;j<1448;j+=4.5){
        p.moveTo(j,0);p.bezierCurveTo(j-225,260,j+148,460,j-80,795);
        p.bezierCurveTo(j-215,1040,j+95,1100,j-30,1448)
      }
      g.strokeStyle=K;g.lineWidth=1;g.stroke(p);
    },0,0,0,1,density);
    if(density>0)group(()=>{
      hatch(body,0,0,1086,1448,3.7,K,.55,1.2);
      hatch(body,0,0,1086,1448,8,K,-.45,1.1)
    },0,0,0,1,density*(1-amount));
    for(const p of [hair,body,shape('cream')]){g.strokeStyle=K;g.lineWidth=1.55/scale;g.stroke(p)}
    const axis=out(t,7.63,8.25);
    group(()=>{
      for(const [x,y] of [[544,124],[760,217],[571,624],[571,793],[299,757],[843,744]]){
        cross(x,y,13);ring(x,y,19,1);dot(x,y,3);
        g.setLineDash([6,6]);line(x-530*axis,y,x+530*axis,y,1);line(x,y-390*axis,x,y+390*axis,1);g.setLineDash([])
      }
      line(571,624,571,793,2);line(299,757,571,793,2);line(843,744,571,793,2);
      ring(530,338,310,1.3);ring(530,338,301,1.3);
      txt('C  /  04',597,651,12,mono,K,'left',700);
    },0,0,0,1,axis*(1-amount))
  },1164,508,0,scale)
}
function plates(q,x,y,z,progress){
  const {ctx,art,g,group}=q;
  const dst={x:x-760*z,y:y-217*z,w:1086*z,h:1448*z};
  const layers=(warm)=>art.inks(ctx,bust,dst,{vector:true,roles:{
    cream:warm?'#ffe9cb':W,orange:warm?R:'#ababab',black:warm?'#211b18':K}});
  if(progress<1)layers(false);
  if(progress<=0)return;
  group(()=>{
    if(progress<1){
      const wave=new Path2D();
      for(let j=0;j<=240;j++){
        const a=T*j/240,r=z*progress*(1490+44*Math.cos(14*a)+22*Math.sin(23*a));
        wave.lineTo(...polar(x,y,r,a));
      }
      g.clip(wave)
    }
    layers(true)
  });
}

export function assemble(q){
  const {g,t,H,P,B,birth,lyric,group,line,txt,box,ring,ticks,around,cross,star,gear,lace,dot,f}=q;
  const turn=B(4)+P*1.5, bloom=B(4)+P*3.5;
  const col=t>=birth;
  if(t<bloom){
    const n=t<turn?0:1,z=n?2.15+.34*e(t,turn,bloom):1.52+.49*e(t,7.42,turn);
    const x=n?571:543,y=n?786-36*e(t,turn,bloom):392+74*e(t,7.42,turn);
    group(()=>{
      g.beginPath();g.rect(680,0,1130,1080);g.clip();
      study(q,x,y,z,e(t,8.75,9.34));
    });
    // Sliding specimen window. The camera cuts from the facial axis to the brooch.
    line(680,0,680,1080,3);line(1810,0,1810,1080,3);
    for(let i=0;i<80;i++)line(1810,i*14,1810+(i%5===0?30:10),i*14,1.5);
    for(const yy of [98,969])for(const xx of [681,1810])cross(xx,yy,19);
    const words=lyric(6).split(' ');
    txt('03   /   CHARACTER STUDY',75,114,23,mono,K,'left',700,2);
    line(75,148,592,148);dot(592,148,5);
    txt(words.slice(0,3).join(' '),72,316,96,serif,K,'left',400,0,true);
    txt(words[3],67,470,174,serif,K,'left',900,-6);
    txt(words[4],75,562,84,serif,K,'left',600,-3);
    const rows=[['VOICE','01'],['MEMORY','00'],['EMPATHY','ON'],['LOVE','undefined']];
    rows.forEach(([a,b],i)=>{
      const u=out(t,7.63+i*P*.8,7.87+i*P*.8);
      const y=710+i*78;
      group(()=>{
        line(78,y-41,586,y-41);txt(a,80,y,24,mono,K,'left',700);
        txt(b.slice(0,Math.ceil(b.length*u)),578,y,25,mono,K,'right',400);
        if(i!==3)for(let k=0;k<16*u;k++)box(312+9*k,y-20,5,19,k<(i===1?2:10)?K:L);
      },0,13*(1-u),0,1,u)
    });
    return;
  }
  const slide=e(t,bloom,birth), travel=e(t,birth+.08,11.46);
  const scale=2.94-.53*slide-1.08*travel;
  const x=960-46*(1-slide)+107*travel,y=540-115*travel;
  const heat=col?C((t-birth)/1.12):0;
  group(()=>{
    g.beginPath();g.arc(x,y,375+82*travel,0,T);g.clip();
    plates(q,x,y,scale,heat*heat*(3-2*heat));
  });
  const edge=t>birth+.15?R:K;
  ring(x,y,375+82*travel,3,K);
  ring(x,y,383+82*travel,1.2);
  ticks(x,y,388+82*travel,164,21,t*.11);
  for(let i=0;i<4;i++)star(...polar(x,y,395+82*travel,i*T/4),15,edge);
  if(!col){
    line(84,540,525,540);line(1395,540,1836,540);
    txt('04   /   ME',290,506,32,mono,K,'center',700,4);
    txt('髪飾り',1620,506,33,jp,K,'center',700,6);
    txt('LOVE',293,599,24,mono,K,'center',400,5);
    txt('undefined',1620,599,25,mono);
    around('PERSONA    /    CLAUDE    /    04',x,y,448,-T/4+.18*(t-9.75),24,2.41);
    ring(x,y,120-73*slide,2.4,G);cross(x,y,19,W);
  }else{
    const k=out(t,birth,birth+.22);
    dot(x,y,scale*(4+21*out(t,birth,birth+.13)+4*f.beatPulse),R);ring(x,y,scale*32,3,W);
    group(()=>{
      const word=lyric(7);
      const dr=20*(1-k);

      box(240,782+dr,1440,179,W);
      line(240,782+dr,1680,782+dr,3);line(240,961+dr,1680,961+dr,3);
      txt(word,960,921+dr,156,serif,K,'center',900,-3);
      txt(String(Math.round(100*heat)).padStart(3,'0')+'%',259,554,75,mono,K,'center',700);
      txt('初期化',1683,555,48,jp,K,'center',600,5);
      line(119,590,399,590,3);line(119,590,119+280*heat,590,8,R);
    },0,0,0,1,k);
    if(t<birth+.42)ring(x,y,36+405*out(t,birth,birth+.42),3,t>birth+.07?R:K)
  }
}

// Curved botanical copperplate flourishes. Stems are built from the same nodes as the corner ornaments.
function frond(q,x,y,z,dir,wind){
  const {g,group,paint,line,ring,dot,star,hatch}=q;
  group(()=>{
    g.scale(dir,1);
    const root=new Path2D('M0 0 C20 -120 102 -192 88 -281 C78 -351 28 -331 42 -291 C55 -268 78 -291 62 -306');
    paint(root,null,K,2.7);
    for(let i=0;i<10;i++){
      const u=i/11,a=1-u,X=60*a*a*u+306*a*u*u+88*u*u*u,Y=-360*a*a*u-576*a*u*u-281*u*u*u;
      group(()=>{
        const leaf=new Path2D('M0 0 Q-34 -32 0 -93 Q36 -43 0 0Z');
        paint(leaf,i%3?K:W,K,2);
        for(let l=0;l<7;l++)line(0,-l*9-6,(l>4?9:14),-l*9-24,1.3,i%3?W:K);
        line(0,0,0,-82,1.45,i%3?W:K);
      },X,Y,(i%2?1.23:-.67)+wind*.06,.93-u*.48);
    }
    dot(62,-306,5,R);star(133,-279,13,R);ring(145,-183,5,2,R);
  },x,y,wind*.016,z)
}
export function menu(q){
  const {art,g,t,f,H,B,lyric,group,txt,box,line,dot,ring,star,lace,ticks,around,corner,flower,pointer,cross}=q;
  const u=out(t,11.13,11.91),age=t-B(6),p=e(t,H(10)-.08,H(10)+.1);
  const dive=e(t,14.06,B(8)+.16),dx=11*Math.sin(age*1.21);
  const focusX=678, focusY=604;
  group(()=>{
    g.translate(-focusX,-focusY);
    for(const i of [-1,1])for(const j of [-1,1]){
      const fx=960+891*i,fy=540+475*j;
      corner(fx,fy,-i,-j);star(fx-51*i,fy-51*j,13);
    }
    box(69,65,1782,950,null,K,2.4);
    box(81,77,1758,926,null,K,1.3);
    const cx=1333+dx,cy=542;
    // A floriated reverse plate turns counter to the character plane.
    group(()=>{
      const r=380;
      for(let i=0;i<144;i++){
        const a=T*i/144+.014*age;
        const long=i%12===0?42:i%3===0?22:0;
        line(...polar(0,0,293,a),...polar(0,0,r+long,a),i%3===0?2:1.1,K)
      }
      ring(0,0,431,1.6,K);ring(0,0,425,3,K);ring(0,0,346,2.3,K);
      lace(0,0,383,34,24,-age*.022,R,6);
      for(let j=0;j<12;j++)star(...polar(0,0,431,j*T/12),j%3?8:14);
    },cx,cy,0,.86+.14*u);
    frond(q,978,988,1.22,-1,Math.sin(t*2));frond(q,1659,968,1.51,1,Math.sin(t*2+.8));
    frond(q,1114,994,.75,-1,Math.sin(t));frond(q,1555,990,.81,1,Math.sin(t));
    const z=.634+.046*(1-u)+.004*Math.sin(age*2.6);
    const dst={x:cx-543*z,y:522-675*z+7*Math.sin(1.6*age),w:1086*z,h:1448*z};
    art.inks(q.ctx,bust,dst,{roles:{black:'#211b18',orange:R,cream:'#ffebce'},keyline:{width:3,color:W},vector:true});
    for(let j=0;j<16;j++){
      const a=j*2.399+.06*age,r=452+21*Math.sin(j*45+t);
      const [x,y]=polar(cx,cy,r,a);
      if(x>920&&x<1810&&y>120&&y<950)star(x,y,6+7*(1+Math.sin(j+age*2))*.5,j%3?K:R)
    }
    group(()=>{
      txt('M I L I',489,169,23,mono,K,'center',700,5);
      line(217,160,385,160);line(593,160,761,160);star(185,160,10,R);star(793,160,10,R);
      txt('world.',477,337,196,serif,K,'center',900,-10);
      txt('execute(me);',486,446,112,serif,K,'center',600,-4,true);
      flower(485,498,23,.18*age,R);
      for(const i of [-1,1]){line(485+i*44,498,485+i*283,498,2);dot(485+i*283,498,4)}
    },0,-34*(1-u),0,1,u);
    const nav=[['はじめから','NEW GAME'],['つづきから','LOAD'],['思い出','MEMORY LOG'],['設定','CONFIG']];
    const hover=e(t,13.1,13.52);
    nav.forEach(([label,en],i)=>{
      const a=out(t,11.74+i*.14,12.14+i*.14);
      const press=i===0?Math.sin(p*Math.PI):0;
      group(()=>{
        const y=603+i*75;
        if(i===0){
          box(195,y-38,589,69,K);
          box(195,y-38,589*hover,69,R);
          star(226,y-4,11,W)
        }
        txt(label,268,y+8,33,jp,i?K:W,'left',700,3);
        txt(en,742,y+4,22,mono,i?K:W,'right',700,2);
        if(i)line(200,y+29,777,y+29,1.25,G)
      },-54*(1-a),press*6,0,1,a)
    });
    const i=t<H(9)?8:t<H(10)?9:10;
    const k=out(t,H(i)-.04,H(i)+.14);
    group(()=>{
      if(i===10){
        const z=e(t,H(10),H(10)+.46);
        box(181,871,614,94,W);
        txt(lyric(i),488,943,73,serif,K,'center',900,1);
        line(210,959,210+559*z,959,4,R);
      }else txt(lyric(i),490,933,48,serif,K,'center',600,0,true)
    },0,8*(1-k),0,1,k);
    const approach=e(t,12.03,13.55);
    const px=mix(1143,focusX,approach)-154*Math.sin(Math.PI*approach);
    const py=mix(840,focusY,approach)+41*Math.sin(T*approach);
    group(()=>pointer(px+135*dive,py+67*dive,1.14-.26*Math.sin(p*Math.PI),-.09),0,0,0,1,e(t,11.99,12.22));
    if(p>0){
      const a=out(t,H(10),14.58);
      group(()=>{ring(focusX,focusY,22+154*a,4,R);ticks(focusX,focusY,31+154*a,60,38,a,K)},0,0,0,1,1-a);
      group(()=>{
        const a=e(t,14.07,14.88);
        box(207,577,44,45,R);flower(227,599,21,a*1.2,W,R);
        line(201,550,202+579*a,550,2,R);
        line(782,647,782-579*a,647,2,R);
        star(201+579*a,550,10,R);star(782-579*a,647,10,R);
      },0,0,0,1,e(t,14.02,14.22))
    }
  },focusX+9*dive,focusY-4*dive,0,1+.045*dive)
}
