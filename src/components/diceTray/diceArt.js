// Animation artwork from the approved PJLite dice preview. No external images or media.
const dice=[4,6,8,10,12,20],tau=Math.PI*2;
export const themes=[
 ['Multicolorido','Classico','#181329','#392746','#e4bd94','#ffedc9',[224,37,100,271,21,346]],
 ['Arquivo de Agente','Ordem','#101721','#283342','#ceb589','#fae9be',[206,34,210,38,207,36]],
 ['Segredo na Floresta','Floresta','#0a1918','#1c3d32','#c4d57a','#fff1ab',[157,75,119,172,88,48]],
 ['Hexatombe','Hexatombe','#1d0815','#491829','#ff8465','#ffcd95',[343,5,350,328,12,356]],
 ['Segredo na Ilha','Ilha','#071620','#12393e','#6fe3c7','#ffe29f',[190,167,183,203,157,176]],
 ['Rubi','Rubi','#221018','#47202c','#e7ab73','#fff0bd',[354,354,354,354,354,354]],
 ['Bronze antigo','Bronze','#171614','#3b2e21','#dabb80','#fff0b3',[38,38,38,38,38,38]],
 ['Ametista','Ametista','#191128','#3f2452','#cca6f8','#f7dfff',[279,279,279,279,279,279]],
 ['Esmeralda','Esmeralda','#102019','#234638','#8be2b1','#e8ffda',[151,151,151,151,151,151]],
 ['Marfim','Marfim','#26201a','#4e4437','#e8d4ae','#fff2cf',[45,45,45,45,45,45]],
 ['Ônix','Onix','#111619','#293037','#a3b3bf','#f5f0ea',[210,210,210,210,210,210]]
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
 const T=themes[theme],h=(T[6][i]+variant+360)%360,s=[.69,.26,.52,.75,.65,.76,.48,.68,.64,.19,.12][theme];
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
export const W=390,H=196;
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
export const trays=[
 ['Feltro verde','#244738','#315b47','#142f26','#986c45','#d4a574'],
 ['Feltro azul','#21394c','#32546a','#142735','#95633e','#d4aa79'],
 ['Veludo roxo','#41304d','#5b406b','#2a2036','#92653c','#d8b17f'],
 ['Couro preto','#272b30','#35383c','#181a1d','#2b2624','#706254'],
 ['Couro castanho','#653e29','#825538','#432a1f','#4a2820','#b27a4e'],
 ['Feltro vinho','#552831','#693541','#381923','#956740','#d9ac79']
];
function physicalStage(index){
 const [_,felt,light,dark,wood,rim]=trays[index]||trays[0];
 box(0,0,W,H,'#10161e');
 const outer=[[40,5],[350,5],[386,39],[386,155],[350,190],[40,190],[4,155],[4,39]];
 const inner=[[51,22],[339,22],[368,49],[368,145],[339,173],[51,173],[22,145],[22,49]];
 const bottom=[[57,30],[333,30],[354,51],[354,140],[332,160],[58,160],[36,140],[36,51]];
 poly(outer.map(([x,y])=>[x,y+4]),'#080b11');poly(outer,wood);poly(outer.map(([x,y])=>[195+(x-195)*.965,98+(y-98)*.965]),rim);
 poly(inner,dark);
 inner.forEach((p,i)=>{let j=(i+1)%inner.length;poly([p,inner[j],bottom[j],bottom[i]],i<3?dark:wood);line(p[0],p[1],inner[j][0],inner[j][1],dark,2)});
 poly(bottom,felt);
 let seed=12313;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 // Repeated seeded flecks suggest fabric, without flicker as the dice move.
 for(let i=0;i<1600;i++){const x=36+random()*318,y=30+random()*130;if((x<58||x>332)&&(y<51||y>140))continue;g.globalAlpha=.12+random()*.15;box(x,y,1,i%3===0?2:1,i%2?light:dark)}
 g.globalAlpha=1;
 for(let x=59;x<337;x+=9){box(x,11,4,2,wood);box(x,180,4,2,wood)}
 for(let y=52;y<145;y+=9){box(11,y,2,3,dark);box(377,y,2,3,dark)}
 if(index>=3&&index<=4)for(const [x,y] of [[43,18],[347,18],[17,49],[373,49],[43,177],[347,177],[17,145],[373,145]]){oval(x,y,3,3,'#312925');oval(x,y-1,2,2,'#c49d73')}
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
export function renderDiceTray(ctx,spriteCtx,theme,roll,frame=17,tray=0,onlyStage=false){
 g=ctx;physicalStage(tray);ctx.imageSmoothingEnabled=false;if(onlyStage)return;
 const T=themes[theme];
 if(!roll){
  // A ghost outline with a narrow highlight; no fabricated rolled result.
  sprite(spriteCtx,20,0,17,theme,true);
  ctx.globalAlpha=.40;ctx.drawImage(spriteCtx.canvas,145,48,100,100);ctx.globalAlpha=1;
  return;
 }
 const v=roll.tokens.slice(0,MAX_VISUAL_TOKENS),count=v.length;
 const columns=count<=5?count:Math.ceil(count/2),rows=Math.ceil(count/columns);
 const width=Math.min(124,Math.floor(310/columns),rows===1?124:78);
 const gap=Math.min(100,Math.floor(306/columns)),pitch=rows===1?0:72;
 const offset=rows===1?99:62;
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
