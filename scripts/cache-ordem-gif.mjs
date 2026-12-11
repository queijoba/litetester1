import {writeFileSync,readFileSync,existsSync} from 'node:fs';
const target='public/ordem-paranormal-banner-139.gif';
const source='https://tenor.com/lKgBVsPPCof.gif';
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

const candidates=[source,'https://tenor.com/lKgBVsPPCof','https://www.tenor.com/lKgBVsPPCof.gif','https://tenor.com/oembed?url='+encodeURIComponent(source)];
const seen=new Set();
const approved=u=>{try{const x=new URL(u);return x.protocol==='https:'&&(x.hostname==='tenor.com'||x.hostname.endsWith('.tenor.com'));}catch{return false}};
const add=u=>{if(approved(u)&&!seen.has(u)&&!candidates.includes(u))candidates.push(u)};
const addId=id=>{try{const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(id));const k=b.toString('base64url');add('https://media1.tenor.com/m/'+k+'AAAAd/ordem-paranormal.gif');add('https://media.tenor.com/'+k+'AAAAC/ordem-paranormal.gif');}catch{}};
let saved=existsSync(target)&&frames(readFileSync(target))>1;
if(saved)console.log('Ordem Paranormal: GIF local já validado.');
for(let i=0;!saved&&i<candidates.length&&i<14;i++){
 const url=candidates[i];if(seen.has(url))continue;seen.add(url);
 try{
  const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(6500),headers:{'User-Agent':'Mozilla/5.0','Accept':'image/gif,text/html,application/json;q=0.8,*/*;q=0.5'}});
  console.log('Ordem Paranormal: HTTP '+res.status+' '+res.url);
  if(!res.ok)continue;
  if(Number(res.headers.get('content-length')||0)>12000000)continue;
  const data=Buffer.from(await res.arrayBuffer());if(data.length>12000000)continue;
  const n=frames(data);
  if(n>1){writeFileSync(target,data);console.log('Ordem Paranormal: GIF animado salvo localmente ('+n+' quadros, '+data.length+' bytes), '+data.readUInt16LE(6)+'x'+data.readUInt16LE(8));saved=true;break;}
  const redirectId=res.url.match(/-gif-(\d{5,})|\/view\/(\d{5,})|\/embed\/(\d{5,})/);if(redirectId)addId(redirectId.slice(1).find(Boolean));
  const body=data.toString('utf8').replace(/\\u002F/gi,'/').replace(/\\\//g,'/').replace(/&amp;/g,'&');
  for(const m of body.matchAll(/https:\/\/(?:media\d*|media)\.tenor\.com\/[^"'\\\s<>]+?\.gif(?:\?[^"'\\\s<>]*)?/gi))add(m[0]);
  // Only identify this post from canonical or og URL, not recommendations.
  for(const m of body.matchAll(/https:\/\/tenor\.com\/view\/[^"'\\\s<>]*?-gif-(\d{5,})/g)){addId(m[1]);break;}
 }catch(err){console.log('Ordem Paranormal: tentativa indisponível: '+err.message);}
}
if(!saved)console.warn('Ordem Paranormal: arquivo animado não obtido; banner mantém alternativa visual.');
