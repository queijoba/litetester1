// Original, high-contrast canvas emblems (no trademark artwork or network dependencies).
function path(ctx,points,close=false){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(close)ctx.closePath();ctx.stroke();
}
const ring=(ctx,x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()};
const box=(ctx,x,y,w,h)=>ctx.strokeRect(x,y,w,h);
export function drawDocumentEmblem(ctx,key,cx,cy,size,ink='#40372a',frame=true){
 ctx.save();ctx.translate(cx,cy);ctx.scale(size/100,size/100);ctx.strokeStyle=ctx.fillStyle=ink;ctx.lineWidth=3.4;ctx.lineJoin='round';ctx.lineCap='round';
 if(frame){ring(ctx,0,0,46);ctx.lineWidth=1.4;ring(ctx,0,0,39);ctx.lineWidth=3.5;}
 if(key==='tavern'){
  path(ctx,[[-22,-23],[16,-23],[12,25],[-18,25],[-22,-23]],true);ctx.beginPath();ctx.arc(19,-2,13,-Math.PI/2,Math.PI/2);ctx.stroke();path(ctx,[[-10,-15],[-8,15]]);path(ctx,[[3,-15],[2,15]]);path(ctx,[[-22,-24],[-17,-31],[-9,-26],[-2,-32],[8,-27],[16,-30],[19,-23]]);
 } else if(key==='smith'){
  ctx.save();ctx.rotate(-.6);box(ctx,-6,-6,12,43);path(ctx,[[-27,-24],[23,-24],[23,-6],[-27,-6]],true);path(ctx,[[-17,-24],[-17,-6]]);ctx.restore();path(ctx,[[-29,30],[29,30]]);
 } else if(key==='alchemy'){
  path(ctx,[[-11,-31],[11,-31],[11,-12],[27,16],[24,29],[-24,29],[-27,16],[-11,-12]],true);path(ctx,[[-11,-24],[11,-24]]);path(ctx,[[-20,8],[0,12],[20,8]]);ring(ctx,-6,19,3);ring(ctx,7,4,3);
 } else if(key==='merchant'){
  path(ctx,[[0,-29],[0,25],[-17,30],[17,30],[0,25]]);path(ctx,[[-27,-18],[27,-18]]);path(ctx,[[-23,-18],[-35,8],[-11,8],[-23,-18]],true);path(ctx,[[23,-18],[11,8],[35,8],[23,-18]],true);ring(ctx,0,-32,3);
 } else if(key==='archive'){
  ctx.beginPath();ctx.moveTo(-26,30);ctx.bezierCurveTo(-5,-12,9,-35,30,-31);ctx.bezierCurveTo(33,-5,11,16,-10,15);ctx.stroke();path(ctx,[[-15,19],[15,-18]]);path(ctx,[[5,-5],[-8,-8]]);path(ctx,[[13,-15],[26,-13]]);path(ctx,[[-30,32],[16,32]]);
 } else if(key==='mechanic'){
  const pts=[];for(let i=0;i<32;i++){const angle=i*Math.PI/16,r=i%4===0||i%4===3?29:35;pts.push([Math.cos(angle)*r,Math.sin(angle)*r])}path(ctx,pts,true);ring(ctx,0,0,14);ring(ctx,0,0,5);
 } else {
  path(ctx,[[-26,-27],[26,-27],[25,2],[15,20],[0,31],[-15,20],[-25,2]],true);path(ctx,[[0,-16],[0,16]]);path(ctx,[[-14,-3],[14,-3]]);path(ctx,[[-20,-19],[-10,-19]]);path(ctx,[[10,-19],[20,-19]]);
 }
 ctx.restore();
}
export function drawDocumentSeal(ctx,style,symbol,label,cx,cy,size,thermal){
 if(!style||style==='none')return;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(style.startsWith('wax')?-.045:-.08);ctx.scale(size/100,size/100);
 const wax=style.startsWith('wax'),ink=thermal?'#151515':style==='waxBlue'?'#244568':style==='waxRed'?'#7b2932':'#453c37',inside=thermal?ink:wax?'#f2d8bd':ink;
 ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineWidth=2.5;
 if(style==='inkRect'){
  ctx.strokeRect(-47,-37,94,74);ctx.lineWidth=1;ctx.strokeRect(-43,-33,86,66);
 }else if(wax&&!thermal){
  const pts=[];for(let i=0;i<=64;i++){const a=i*Math.PI/32,r=44+2.2*Math.sin(a*11)+1.2*Math.cos(a*7);pts.push([Math.cos(a)*r,Math.sin(a)*r])}
  ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.strokeStyle='#e8ba9d';ctx.lineWidth=1.2;ring(ctx,0,0,37);ring(ctx,0,0,34);
 }else{ring(ctx,0,0,45);ctx.lineWidth=1;ring(ctx,0,0,40);}
 drawDocumentEmblem(ctx,symbol||'guild',0,label?-8:0,label?55:66,inside,false);
 if(label){
  ctx.fillStyle=inside;ctx.textBaseline='middle';ctx.textAlign='center';
  let font=10;ctx.font='bold '+font+'px system-ui,sans-serif';while(ctx.measureText(label).width>75&&font>5){font--;ctx.font='bold '+font+'px system-ui,sans-serif'}
  ctx.fillText(label,0,27,75);
 }
 ctx.restore();
}
