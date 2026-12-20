const cuts=[8882,9104,9325,9491,9547,9574,9602,9630,9658,9685,9713,9769,9907,9990,10129,10211,10364,10433,10654]
async function main(){
[front,reach,title,sit,med,fr,modern]=await Promise.all(["front","reach","title","sit","中世纪欧洲","法语","近代欧洲"].map(x=>loadImage(x+".png")));
c=canvas.getContext('2d');c.scale(S,S);let frames=process.argv.slice(2).map(Number),test=frames.length>2;
if(!test)frames=Array.from({length:frames[1]-frames[0]},(_,j)=>frames[0]+j)
for(n of frames){let j=cuts.findIndex(v=>v>n)-1;i=j+60;f=n-cuts[j];t=f/(cuts[j+1]-cuts[j]-1)
group(()=>{box(0,0,W,H,P);if(i<71)control();else reprint()})
if(test)fs.writeFileSync('/tmp/k'+n+'.jpg',canvas.toBuffer('image/jpeg',90));else{let b=canvas.data(),off=0;while(off<b.length)off+=fs.writeSync(1,b,off,b.length-off)}
}}main()
