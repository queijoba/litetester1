import {writeFileSync,readFileSync,existsSync} from 'node:fs';
const target='public/frieren-mimic-banner.gif';
const source='https://tenor.com/lOdllP0Idzp.gif';
// The user-supplied short URL resolves to Tenor post 9774470907620230777.
// Use only that post's CDN key and canonical metadata, never a suggested GIF.
const cdn='h6XlgMwYBnk';
const candidates=['https://media1.tenor.com/m/'+cdn+'AAAAd/frieren-sousou-no-frieren.gif','https://media1.tenor.com/m/'+cdn+'AAAAC/frieren-sousou-no-frieren.gif',source,'https://tenor.com/view/frieren-sousou-no-frieren-mimic-stuck-monster-gif-9774470907620230777'];
export function frames(b){
 if(b.length<14||!/^GIF8[79]a$/.test(b.subarray(0,6).toString()))return 0;
 let i=13+(b[10]&128?3*(2**((b[10]&7)+1)):0),n=0;
 const skip=()=>{while(i<b.length){const size=b[i++];if(!size)return true;i+=size;}return false;};
 while(i<b.length){
  const tag=b[i++];
  if(tag===0x3b)return n;
  if(tag===0x21){i++;if(!skip())return 0;}
  else if(tag===0x2c){if(i+9>b.length)return 0;const p=b[i+8];i+=9;if(p&128)i+=3*(2**((p&7)+1));i++;if(!skip())return 0;n++;}
  else return 0;
 }
 return 0;
}

let saved=existsSync(target)&&frames(readFileSync(target))>1;
for(let i=0;!saved&&i<candidates.length&&i<6;i++){
 try{
  const res=await fetch(candidates[i],{redirect:'follow',signal:AbortSignal.timeout(6500),headers:{'User-Agent':'Mozilla/5.0','Accept':'image/gif,text/html;q=0.8,*/*;q=0.5'}});
  if(!res.ok||Number(res.headers.get('content-length')||0)>12000000)continue;
  const data=Buffer.from(await res.arrayBuffer());
  if(data.length>12000000)continue;
  const n=frames(data);
  if(n>1){writeFileSync(target,data);console.log('Frieren: GIF local validado ('+n+' quadros)');saved=true;break;}
  const html=data.toString('utf8').replace(/&amp;/g,'&');
  for(const m of html.matchAll(/https:\/\/media\d*\.tenor\.com\/[^"'\\\s<>]+?\.gif/gi)){if(m[0].includes(cdn)&&!candidates.includes(m[0]))candidates.push(m[0]);}
 }catch(err){console.log('Frieren: '+err.message)}
}
if(!saved)console.warn('Frieren: cache indisponível; banner utiliza CDN e embed do mesmo GIF.');
