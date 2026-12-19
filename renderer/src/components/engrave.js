// Flat ink drawing in 1920 x 1080 score coordinates. All hatching is clipped to its object.
export const K='#181818',W='#ffffff',R='#e55e23',G='#727272',L='#bababa';
export const serif='"Source Serif 4",Georgia,serif', mono='"JetBrains Mono",monospace',
  sans='Inter,Arial,sans-serif', jp='"Yu Mincho","Yu Gothic","MS Gothic",serif';
export const T=Math.PI*2, C=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k;
export const ease=(t,a,b)=>{const x=C((t-a)/(b-a));return x*x*(3-2*x)};
export const out=(t,a,b)=>1-(1-C((t-a)/(b-a)))**3;
export const polar=(x,y,r,a)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
export function kit(g){
  function group(fn,x=0,y=0,rot=0,z=1,a=1){
    if(a<=0||z===0)return;
    g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(z,z);g.globalAlpha*=C(a);fn();g.restore();
  }
  function paint(p,fill=K,stroke=null,w=1.8){
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(stroke&&w>0){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
  }
  function poly(points,fill=null,stroke=K,w=2,close=true){
    const p=new Path2D();p.moveTo(...points[0]);for(let i=1;i<points.length;i++)p.lineTo(...points[i]);if(close)p.closePath();
    paint(p,fill,stroke,w);return p;
  }
  function line(x,y,u,v,w=1.7,c=K){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
  function box(x,y,w,h,fill=K,stroke=null,lw=2){const p=new Path2D();p.rect(x,y,w,h);paint(p,fill,stroke,lw);return p}
  function ring(x,y,r,width=2,c=K,fill=null,k=1,start=-T/4){
    if(k<=0||r<=0)return;const p=new Path2D();p.arc(x,y,r,start,start+T*C(k));paint(p,fill,c,width);return p
  }
  const dot=(x,y,r,c=K)=>ring(x,y,r,0,null,c);
  function txt(s,x,y,h,face=mono,c=K,align='center',weight=500,space=0,italic=false) {
    g.font=(italic?'italic ':'')+weight+' '+h+'px '+face;g.textAlign=align;
    g.textBaseline='alphabetic';g.fillStyle=c;g.letterSpacing=space+'px';g.fillText(s,x,y);
    return g.measureText(s).width;
  }
  function around(s,x,y,r,angle,size,span,c=K,font=mono,bold=500){
    const letters=Array.from(s);
    letters.forEach((v,j)=>{const a=angle+span*(j/(letters.length-1)-.5);
      group(()=>txt(v,0,0,size,font,c,'center',bold),...polar(x,y,r,a),a+(span<0?-1:1)*T/4)});
  }
  function ticks(x,y,r,n,len,turn=0,c=K,k=1){
    const marks=new Path2D();
    for(let i=0;i<n*k;i++){
      const a=turn+i*T/n, d=i%10===0?len:i%5===0?len*.64:len*.27;
      marks.moveTo(...polar(x,y,r,a));marks.lineTo(...polar(x,y,r+d,a))
    }paint(marks,null,c,1.65)
  }
  function hatch(p,x,y,w,h,step=7,color=K,slope=-.55,weight=1.5){
    group(()=>{g.clip(p,'evenodd');const strokes=new Path2D();
      for(let i=-h;i<=w+h;i+=step){strokes.moveTo(x+i,y);strokes.lineTo(x+i+h*slope,y+h)}
      paint(strokes,null,color,weight);
    });
  }
  function star(x,y,r,c=K,n=4){
    poly(Array.from({length:2*n},(_,i)=>polar(x,y,i%2?r*.24:r,i*T/(2*n))),c,null)
  }
  function cross(x,y,r=13,c=K){
    line(x-r,y,x+r,y,1.7,c);line(x,y-r,x,y+r,1.7,c);ring(x,y,r*.58,1.3,c)
  }
  function pointer(x,y,s=1,a=0,c=K){
    group(()=>{const q=[[0,0],[5,61],[20,45],[33,73],[46,67],[33,40],[56,39]];
      poly(q,c,W,7);poly(q,c,K,2);line(6,12,9,43,1.6,W)},x,y,a,s)
  }
  function flower(x,y,r,turn=0,color=K,bg=W,k=1){
    group(()=>{
      for(let i=0;i<14;i++){
        const u=C(k*2-i/14);if(!u)continue;
        group(()=>{const p=new Path2D('M 0 -14 C -13 -31 -13 -73 0 -100 C 13 -73 13 -31 0 -14 Z');
          paint(p,color,bg,1.4);line(0,-24,0,-72,1.3,bg)},0,0,T*i/14,u)
      }
      dot(0,0,22,bg);ring(0,0,18,3,color);dot(0,0,10,color)
    },x,y,turn,r/100)
  }
  function gear(x,y,r,turn,n=36,c=K){
    group(()=>{
      const p=Array.from({length:n*4},(_,i)=>polar(0,0,r*([1,1,.935,.935][i%4]),i*T/(n*4)));
      poly(p,c,null);dot(0,0,.866*r,W);ring(0,0,.83*r,1.8,c);ticks(0,0,.866*r,n*2,.052*r,0,W)
    },x,y,turn)
  }
  // Fine security-print curves, derived from the radius of a rolling circle.
  function lace(x,y,r,depth,lobes,turn,c=K,reps=7){
    group(()=>{
      for(let i=0;i<reps;i++){
        const p=new Path2D();
        for(let j=0;j<=600;j++){
          const a=j*T/600,b=lobes*a+i*.22;
          p.lineTo((r+depth*Math.sin(b))*Math.cos(a)-depth*.75*Math.cos(b)*Math.sin(a),
            (r+depth*Math.sin(b))*Math.sin(a)+depth*.75*Math.cos(b)*Math.cos(a));
        }paint(p,null,c,1.15)
      }
    },x,y,turn);
  }
  function corner(x,y,dx=1,dy=1,c=K){
    group(()=>{g.scale(dx,dy);line(-14,0,75,0,2,c);line(0,-14,0,75,2,c);
      poly([[9,9],[48,9],[9,48]],c,null);star(31,31,9,c)},x,y)
  }
  return {group,paint,poly,line,box,ring,dot,txt,around,ticks,hatch,star,cross,pointer,flower,gear,lace,corner};
}
