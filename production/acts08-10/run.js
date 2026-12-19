const cuts=[6224,6376,6445,6611,6653,6778,6889,7040,7110,7304,7484,7539,7719,7871,7996,8218,8439,8550,8660,8840,8882];
async function main(){[front,reach,title]=await Promise.all(['front.png','reach.png','title.png'].map(x=>loadImage(x)));c=canvas.getContext('2d');c.scale(S,S);let frames=process.argv.slice(2).map(Number),test=frames.length>2;if(!test)frames=Array.from({length:frames[1]-frames[0]},(_,j)=>frames[0]+j);
for(n of frames){let j=cuts.findIndex(v=>v>n)-1;i=j+40;f=n-cuts[j];t=f/(cuts[j+1]-cuts[j]-1);group(()=>{box(0,0,W,H,P);if(i<48)act8();else if(i<=50)act9();else act10()});if(test)fs.writeFileSync('/tmp/k'+n+'.jpg',canvas.toBuffer('image/jpeg',85));else{let b=canvas.data(),off=0;while(off<b.length)off+=fs.writeSync(1,b,off,b.length-off)}}
}main()
