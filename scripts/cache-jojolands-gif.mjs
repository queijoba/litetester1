import {writeFileSync,readFileSync,existsSync} from 'node:fs';
const post=10533304000351417303n;
const bytes=Buffer.alloc(8);bytes.writeBigUInt64BE(post);
const key=bytes.toString('base64url');
const target='public/jojolands-banner.gif';
// Parse GIF blocks, not just the extension: verify multiple image frames.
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
if(existsSync(target)&&frames(readFileSync(target))>1){console.log('JOJOLands: GIF local já validado.');}
else{
 const urls=[
  'https://media1.tenor.com/m/'+key+'AAAAd/jojo-bizarre-adventure-jojolands.gif',
  'https://media.tenor.com/'+key+'AAAAC/jojo-bizarre-adventure.gif',
  'https://tenor.com/mIgN5YwQqDb.gif'
 ];
 let saved=false;
 for(const url of urls){
  try{
   const response=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(6500),headers:{'Accept':'image/gif','User-Agent':'Mozilla/5.0'}});
   if(!response.ok)throw Error('HTTP '+response.status);
   const declared=Number(response.headers.get('content-length')||0);
   if(declared>12000000)throw Error('GIF acima de 12 MB');
   const data=Buffer.from(await response.arrayBuffer());
   const count=frames(data);
   if(data.length>12000000||count<2)throw Error('resposta não é GIF animado válido');
   writeFileSync(target,data);console.log('JOJOLands: GIF animado salvo localmente ('+count+' quadros, '+data.length+' bytes).');saved=true;break;
  }catch(error){console.log('JOJOLands: tentativa de mídia indisponível: '+error.message);}
 }
 if(!saved)console.warn('JOJOLands: sem arquivo local; frontend usa CDN e incorporação do post.');
}
