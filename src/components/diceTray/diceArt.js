// Animation artwork from the approved PJLite dice preview. No external images or media.
const dice=[4,6,8,10,12,20],tau=Math.PI*2;
export const themes=[
 ['Clássico','Classico','#181329','#392746','#e4bd94','#ffedc9',[224,37,100,271,21,346]],
 ['Arquivo de Agente','Ordem','#101721','#283342','#ceb589','#fae9be',[206,34,210,38,207,36]],
 ['Segredo na Floresta','Floresta','#0a1918','#1c3d32','#c4d57a','#fff1ab',[157,75,119,172,88,48]],
 ['Hexatombe','Hexatombe','#1d0815','#491829','#ff8465','#ffcd95',[343,5,350,328,12,356]],
 ['Segredo na Ilha','Ilha','#071620','#12393e','#6fe3c7','#ffe29f',[190,167,183,203,157,176]]
];
const {sin,cos,round,abs,min,max,floor,sqrt}=Math;
const dot=(a,b)=>a.reduce((t,n,i)=>t+n*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,t)=>a.map(v=>v*t),cross=([x,y,z],[X,Y,Z])=>[y*Z-z*Y,z*X-x*Z,x*Y-y*X],unit=a=>mul(a,1/Math.hypot(...a)),mean=ps=>ps[0].map((_,i)=>ps.reduce((t,p)=>t+p[i],0)/ps.length);
function rotate([x,y,z],a,b,c){
 let v=y*cos(a)-z*sin(a),w=z*cos(a)+y*sin(a),u=x*cos(b)+w*sin(b);
 return [u*cos(c)-v*sin(c),v*cos(c)+u*sin(c),w*cos(b)-x*sin(b)];
}
function makeDie(n){
 const phi=(sqrt(5)+1)/2,V=[],faces=[],seen=new Set(),s=[-1,1];
 const cyc=(x,y,z)=>V.push([x,y,z],[z,x,y],[y,z,x]);
 for(const i of s){
  if(n===8)cyc(i,0,0);
  if(n===10)V.push([0,0,i*1.24]);
  for(const j of s){
   if(n===12)cyc(0,i/phi,j*phi);
   if(n===20)cyc(0,i,j*phi);
   if(n===4)V.push([i,j,i*j]);
   if(n===6||n===12)for(const k of s)V.push([i,j,k]);
  }
 }
 if(n===10)for(let i=0;i<10;i++)V.push([cos(i*tau/10),sin(i*tau/10),(-1)**i*1.24*(1-cos(tau/10))/(1+cos(tau/10))]);
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
  let r=cross(sub(V[j],V[i]),sub(V[k],V[i]));if(Math.hypot(...r)<1e-6)continue;
  let z=unit(r);if(dot(z,V[i])<0)z=mul(z,-1);
  const dist=V.map(p=>dot(sub(p,V[i]),z));if(max(...dist)>1e-5)continue;
  const ids=dist.flatMap((d,p)=>abs(d)<1e-5?[p]:[]);
  const key=ids.join();if(seen.has(key))continue;seen.add(key);
  const center=mean(ids.map(id=>V[id])),x=unit(sub(V[i],center)),y=cross(z,x);
  const angle=q=>Math.atan2(dot(sub(V[q],center),y),dot(sub(V[q],center),x));
  faces.push({ids:ids.sort((a,b)=>angle(a)-angle(b)),normal:z,center});
 }
 if(faces.length!==n)throw Error('d'+n);
 const f=faces[0],z=f.normal,y=unit(sub(V[n===10?0:f.ids[0]],f.center)),x=cross(y,z);
 const basis=p=>[dot(p,x),dot(p,y),dot(p,z)];
 const radius=max(...V.map(p=>Math.hypot(...p)));
 return {v:V.map(p=>mul(basis(p),1/radius)),f:faces.map(f=>({...f,normal:basis(f.normal)}))};
}
const solids=dice.map(makeDie);
function hue(h,s,l){
 let a=s*min(l,1-l),f=n=>{let k=(n+h/30)%12;return round(255*(l-a*max(-1,min(k-3,9-k,1)))).toString(16).padStart(2,'0')};
 return '#'+f(0)+f(8)+f(4);
}
const ink='#0b0919';
let g;
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,u,v,c,t=1){
 let n=max(1,Math.ceil(max(abs(u-x),abs(v-y))));
 for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,t,t,c);
}
function poly(p,col){
 let low=Math.ceil(min(...p.map(a=>a[1]))),high=max(...p.map(a=>a[1]));
 for(let j=low;j<=high;j++){
  let a=1e5,b=-1e5;
  p.forEach(([x,y],i)=>{let [u,v]=p[(i+1)%p.length];if((y<=j&&j<v)||(v<=j&&j<y)){let q=x+(u-x)*(j-y)/(v-y);a=min(a,q);b=max(b,q)}});
  if(b>=a)box(floor(a),j,Math.ceil(b)-floor(a)+1,1,col);
 }
}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let r=round(w*sqrt(1-(j/h)**2));box(x-r,y+j,2*r+1,1,c)}}
function star(x,y,r,c){box(x-r,y,2*r+1,1,c);box(x,y-r,1,2*r+1,c);if(r>2)box(x-1,y-1,3,3,c)}
const glyph=['0e11131519110e','040c040404040e','0e11010204081f','1e01010e01011e','02060a121f0202','1f10101e01011e','0e10101e11110e','1f010204080808','0e11110e11110e','0e11110f01010e','1e11111111111e'].map(s=>s.match(/../g).map(b=>parseInt(b,16)));
function num(value,x,y,size,fill,shade){
 let chars=[...String(value)].map(v=>glyph[v==='D'?10:+v]);
 x=round(x-(chars.length*6-1)*size/2);y=round(y-3.5*size);
 function draw(dx,dy,c){chars.forEach((rows,i)=>rows.forEach((v,j)=>{for(let k=0;k<5;k++)if(v&(16>>k))box(x+i*6*size+k*size+dx,y+j*size+dy,size,size,c)}))}
 if(shade)for(const p of [[0,2],[0,1],[0,-1],[-1,0],[1,0]])draw(...p,shade);draw(0,0,fill);
}
function drawDie(i,x,y,frame,theme,value,plain=false,variant=0){
 let t=min(1,frame/17),spin=(1-min(1,t/.715))**1.55;
 let air=t<.62?sin(Math.PI*t/.62)*10:t<.87?sin(Math.PI*(t-.62)/.25)*3:0;
 let kick=t<.62?0:sin((t-.62)*tau/.38)*(1-t)*.52;
 let [a,b,c]=[[.23,-.60,.15],[.51,.06,.75],[.35,-.20,-.38],[.12,.06,.08],[.12,.06,-.07],[-.10,-.08,-.09]][i];
 a+=spin*(tau*(1.3+i*.12))+kick;b+=spin*(i%2?-1:1)*tau*1.17;c+=spin*(i%2?.76:-.89)*tau+kick;
 let r=[34,33,37,35,34,36][i],centerY=y-round(air)+(i===0?4:0);
 const T=themes[theme],h=(T[6][i]+variant+360)%360,s=[.69,.26,.52,.75,.65][theme];
 const geom=solids[i],tr=p=>rotate(p,a,b,c);
 const points=geom.v.map(p=>{let [u,v,w]=tr(p),d=1/(1-w*.13);return [x+r*u*d,centerY-r*v*d,w]});
 const visible=geom.f.map((f,k)=>({k,n:tr(f.normal),p:f.ids.map(id=>points[id])})).filter(f=>f.n[2]>.0).sort((a,b)=>a.n[2]-b.n[2]);
 const edges=(p,c,w)=>p.forEach(([x,y],j)=>{let [u,v]=p[(j+1)%p.length];line(x-w/2,y-w/2,u-w/2,v-w/2,c,w)});
 for(let {p} of visible)edges(p,ink,4);
 for(let {p,n,k} of visible){
  let light=dot(n,[-.44,.75,.49]),l=max(.12,min(.71,.31+round(light*5)*.078));
  let tone=(v,off=0)=>hue(h+off,s,max(.065,min(.92,l+v)));
  let mid=mean(p);
  poly(p,tone(0));
  let inset=(p,t)=>p.map(a=>[a[0]*(1-t)+mid[0]*t,a[1]*(1-t)+mid[1]*t]);
  let q=inset(p,.14);
  p.forEach((e,j)=>{let u=(j+1)%p.length,top=e[1]+p[u][1]<2*mid[1];
   poly([e,p[u],q[u],q[j]],top?tone(.13,-4):tone(-.09,8));
   line(e[0],e[1],p[u][0],p[u][1],top?tone(.25,-8):tone(-.15,8));
  });
  if(n[2]>.42){
   let k=q.findIndex(a=>a[1]===min(...q.map(b=>b[1]))),p1=q[(k+1)%q.length],p2=q[k];
   line(p2[0],p2[1],p2[0]*.55+p1[0]*.45,p2[1]*.55+p1[1]*.45,tone(.24,-6));
   if(n[2]<.83&&p.length>2)box(mid[0],mid[1],2,1,tone(.12));
  }
 }
 if(frame>=11&&!plain){
  let m=mean(geom.f[0].ids.map(id=>points[id]));if(frame===11){m[0]=(m[0]+x)*.5;m[1]=(m[1]+centerY)*.5}
  let size=(i<3?3:2);
  num(value,m[0],m[1]+(i===5?1:0),size,frame>=12?'#fff9df':T[4],hue(h,.62,.145));
 }
 if(frame>=11&&frame<17){
  let l=frame-11;
  for(let j=0;j<6;j++){
   let angle=(j+.4*i)*tau/6,d=31+2*l,xx=x+cos(angle)*d,yy=y+sin(angle)*d*.85;
   if(theme===3)line(xx,yy,xx+5-l,yy-5+l,T[4]);
   else if(theme===2){line(xx-1,yy+1,xx+1,yy-1,T[4]);box(xx,yy,2,1,T[5])}
   else star(xx,yy,max(0,2-abs(2-l)-(j%2)),j%2?T[4]:T[5]);
  }
 }
}
export const W=390,H=260;
function ring(x,y,r,c,a=0,b=tau){
 for(let t=a;t<b;t+=.65/r)box(x+r*cos(t),y+r*sin(t),1,1,c)
}
function tree(x,y,h,c){
 let k=h/5;
 box(x-1,y-h,2,h,c);
 for(let j=0;j<5;j++){
  let top=y-h+j*.84*k,w=k*(.39+.15*j);
  poly([[x,top],[x-w,top+1.5*k],[x,top+1.11*k],[x+w,top+1.5*k]],c)
 }
}
function stage(theme,f){
 const T=themes[theme],col=T[4],warm=T[5],dark=T[2],shade=T[3],v=sin(f/17*Math.PI);
 let seed=70023;
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 box(0,0,W,H,dark);
 for(let y=0;y<H;y+=5){
  g.globalAlpha=.06+floor(11*sin(Math.PI*y/H))*.075;
  box(0,y,W,5,shade);
 }
 g.globalAlpha=1;
 if(theme===1){
  for(let i=15;i<390;i+=12)line(i,9,i,250,'#2d3b49');
  for(let i=10;i<251;i+=12)line(10,i,380,i,'#2d3b49');
  for(let r of [51,60,64,83])ring(195,130,r,'#495057');
  for(let i=0;i<12;i++){
   let a=i*tau/12;
   line(195+60*cos(a),130+60*sin(a),195+83*cos(a+2.09),130+83*sin(a+2.09),'#474b50');
  }
  for(let y of [19,241])for(let x=25;x<=365;x+=5)box(x,y,1,x%25?2:4,'#73808a');
  if(f>0&&f<17){let y=23+f*12;box(15,y,360,1,'#986e39');box(16,y+2,358,1,'#625026')}
 }
 if(theme===2||theme===0){
  const moonX=theme===0?330:124;
  oval(moonX,36,18,18,shade);oval(moonX,36,13,13,warm);
  if(!theme)oval(moonX-5,33,13,13,shade);
  for(let j=0;j<3;j++)for(let x=0;x<390;x++){
   let y=91+49*j+sin(x*.017+8*j)*24+cos(x*.062+j*5)*12+rand()*2;
   box(x,y,1,260-y,theme?['#193430','#102723','#0c201c'][j]:['#352440','#251d36','#1e172d'][j]);
  }
  for(let x=0;x<400;x+=6+rand()*6)tree(x,225,round(12+rand()*39),theme?'#0a1b17':'#181127');
  if(theme===2){
   for(let x of [17,372,31,345,132,261])tree(x,225,round(90+rand()*68),'#0a1d18');
   for(let x of [5,385,13,378])tree(x,252,206,'#071010');
   for(let x=0;x<W;x+=4)tree(x,264,11+round(rand()*23),'#071412');
  }else{
   for(let x of [16,26,355,361,370]){
    let q=rand()*46+127;box(x-4,q,9,116,dark);poly([[x-7,q],[x+7,q],[x,q-17]],dark);
    for(let j=0;j<3;j++)box(x-1,q+5+j*9,2,4,'#b47a64');
   }
  }
 }
 if(theme===3){
  const cx=195,cy=126;
  for(let j=0;j<3;j++)oval(cx,cy,87-j*10,87-j*10,['#631e29','#992e30','#e75539'][j]);
  oval(cx+1,cy-3,65,65,'#270e19');
  for(let r of [92,101,106])ring(cx,cy,r,'#852f34');
  for(let i=0;i<6;i++){
   let a=tau*i/6;
   line(cx+106*cos(a),cy+106*sin(a),cx+106*cos(a+tau/3),cy+106*sin(a+tau/3),'#8d3530');
  }
  for(let i=0;i<50;i++){
   let x=rand()*390,y=rand()*70;
   poly([[x,260],[x+18,260],[x+rand()*27,255-y]],'#240d19')
  }
  for(let i=0;i<40;i++){let x=rand()*390;line(x,0,x-1,rand()*42,'#160914',2)}
  for(let j=0;j<6;j++)for(let i=0;i<18;i++){
   let x=j%2?388-i*3:i*3,y=50+floor(j/2)*77-i*2.5;
   ring(x,y,3,'#732437');
  }
 }
 if(theme===4){
  for(let i=0;i<38;i++)box(rand()*390,rand()*121,rand()*61,1+rand()*3,'#154145');
  for(let j=0;j<2;j++)for(let x=0;x<W;x++){
   let h=114-18*cos(x*.027+j*4)+sin(.065*x+2*j)*6+rand()*3+j*8;
   box(x,h,1,142-h,j?'#0a2027':'#0d3035');
  }
  box(0,138,W,122,'#0b262e');
  for(let i=0;i<510;i++){
   let y=rand()*117+138,x=rand()*397-13,d=rand()*16;
   box(x,y,d,1,i%5?'#164147':'#226062')
  }
  let x=133;
  poly([[x-14,127],[x-6,58],[x+6,58],[x+14,127]],'#091a21');
  poly([[x+1,121],[x+1,59],[x+5,59],[x+10,121]],'#53726a');
  line(x-5,73,x+7,68,'#0a1d26',4);line(x-7,94,x+8,87,'#0a1d26',6);
  box(x-10,56,21,4,dark);box(x-7,43,15,13,dark);box(x-4,46,9,9,warm);
  poly([[x-10,44],[x+10,44],[x,35]],dark);box(x,32,1,8,dark);
  let y=22+v*75;
  g.globalAlpha=.16;poly([[x,48],[386,y-20],[386,y+21],[x,52]],warm);g.globalAlpha=1;
  star(x,50,6,'#ffffdd');
  poly([[83,142],[110,128],[113,119],[137,111],[157,126],[183,141]],'#071719');
  for(let j=0;j<20;j++)box(x-8+rand()*12,145+j*2,rand()*14,1,'#a99f6c');
  for(let i=0;i<3;i++)for(let x=0;x<390;x++){
   let h=228+i*14+cos(x*.047+i*4)*7+sin(x*.12+i*2)*3+rand()*2;
   box(x,h,1,265-h,['#0b2c30','#0f4044','#081b24'][i]);box(x,h,1,1,i===1?'#4f9693':'#316366')
  }
  for(let i=0;i<3;i++){let u=228+i*14,w=22+cos(i*4)*5;line(u-4,w-2,u,w,dark);line(u,w,u+4,w-3,dark)}
 }
 for(let i=0;i<154;i++){
  const x=rand()*380+5,y=rand()*247+6;
  if(theme===0&&i%10===0)star(x,y,i%3+1,warm);
  else if(theme===3&&i%3===0)line(x,y-v*10,x+1,y-2-v*10,col);
  else if(theme===2&&i%6===0){oval(x+v*4,y-v*9,2,2,'#607448');box(x+v*4,y-v*9,1,1,warm)}
  else box(x,y,1,1,i%4?shade:col);
 }
 for(let x of [7,382])for(let y of [7,252]){
  const u=x<150?1:-1,w=y<150?1:-1;
  line(x,y,x+u*39,y,col);line(x,y,x,y+w*30,col);
  line(x,y+8*w,x+8*u,y,col);star(x+8*u,y+8*w,2,warm)
 }

}

function sprite(ctx,sides,value,frame,theme,plain=false,variant=0){
 g=ctx;ctx.clearRect(0,0,100,100);
 drawDie(dice.indexOf(sides),50,51,frame,theme,value,plain,variant);
}
export function renderDiceMark(ctx,spriteCtx,sides,theme){
 ctx.clearRect(0,0,48,30);ctx.imageSmoothingEnabled=false;
 if(sides===100){
  sprite(spriteCtx,10,0,17,theme,true,32);ctx.drawImage(spriteCtx.canvas,-2,0,30,30);
  sprite(spriteCtx,10,0,17,theme,true);ctx.drawImage(spriteCtx.canvas,20,0,30,30);
 }else{
  sprite(spriteCtx,sides,0,17,theme,true);ctx.drawImage(spriteCtx.canvas,5,-3,38,38);
 }
}
export const MAX_VISUAL_TOKENS=10;
export function renderDiceTray(ctx,spriteCtx,theme,roll,frame=17){
 g=ctx;stage(theme,Math.min(frame,17));ctx.imageSmoothingEnabled=false;
 const T=themes[theme];
 if(!roll){
  // A ghost outline with a narrow highlight; no fabricated rolled result.
  sprite(spriteCtx,20,0,17,theme,true);
  ctx.globalAlpha=.40;ctx.drawImage(spriteCtx.canvas,135,67,120,120);ctx.globalAlpha=1;
  return;
 }
 const v=roll.tokens.slice(0,MAX_VISUAL_TOKENS),count=v.length;
 const columns=count<=5?count:Math.ceil(count/2),rows=Math.ceil(count/columns);
 const width=Math.min(148,Math.floor(345/columns),rows===1?148:103);
 const gap=Math.min(108,Math.floor(345/columns)),pitch=rows===1?0:111;
 const offset=rows===1?132:74;
 for(let i=0;i<count;i++){
  const row=Math.floor(i/columns),inRow=Math.min(columns,count-row*columns);
  const x=195+(i%columns-(inRow-1)/2)*gap,y=offset+row*pitch;
  const token=v[i],moving=Math.max(0,Math.min(17,frame-(i%3)));
  // Draw a die onto its own logical pixel canvas; integer-sized blit preserves edges.
  g=ctx;oval(x,y+width*.29,Math.round(width*.29),4,'#060b12');
  if(frame>=19&&token.kept&&roll.mode!=='sum'){
   g.globalAlpha=.88;ring(x,y,Math.round(width*.43),T[4]);g.globalAlpha=1;
  }
  sprite(spriteCtx,token.sides,token.face,frame>=19?17:moving,theme,false,token.variant||0);
  ctx.drawImage(spriteCtx.canvas,Math.round(x-width/2),Math.round(y-width/2),width,width);
 }
}
