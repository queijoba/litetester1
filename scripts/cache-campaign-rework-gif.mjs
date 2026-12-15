import {writeFileSync,readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const target='public/campaign-rework-144.gif';
const expected='91d9cd928f907d2b0a0407a5fb2e53064a3a9820aa9ba430cc6e46116631a29a';
const id='4923615538054646291',bytes=Buffer.alloc(8);bytes.writeBigUInt64BE(BigInt(id));const key=bytes.toString('base64url');
const hash=b=>createHash('sha256').update(b).digest('hex');
function frames(b){if(b.length<14||!/^GIF8[79]a$/.test(b.subarray(0,6).toString()))return 0;let i=13+(b[10]&128?3*2**((b[10]&7)+1):0),n=0;const skip=()=>{while(i<b.length){const size=b[i++];if(!size)return true;i+=size}return false};while(i<b.length){const tag=b[i++];if(tag===0x3b)return n;if(tag===0x21){i++;if(!skip())return 0}else if(tag===0x2c){if(i+9>b.length)return 0;const p=b[i+8];i+=9;if(p&128)i+=3*2**((p&7)+1);i++;if(!skip())return 0;n++}else return 0}return 0}
let best=null;
if(existsSync(target)){const b=readFileSync(target);if(frames(b)>1)best=b}
if(!best||hash(best)!==expected){
 const candidates=[...['AAAAC','AAAAd','AAAAM','AAAAP','AAAAe'].flatMap(s=>['https://media.tenor.com/','https://media1.tenor.com/m/'].map(base=>base+key+s+'/deltarune.gif')))];
 for(const url of candidates){try{const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(4500),headers:{Accept:'image/gif,*/*'}});if(!r.ok)continue;const data=Buffer.from(await r.arrayBuffer());if(data.length>12000000||frames(data)<2)continue;if(hash(data)===expected){best=data;break}if(!best||frames(data)===80&&frames(best)!==80||frames(data)===frames(best)&&data.readUInt16LE(6)>best.readUInt16LE(6))best=data;}catch(e){console.warn('Campanhas: CDN indisponível '+e.message)}}
}
if(best){writeFileSync(target,best);console.log('Campanhas 1.4.4: GIF Tenor ID '+id+' / '+frames(best)+' quadros / '+best.readUInt16LE(6)+'x'+best.readUInt16LE(8)+' / '+(hash(best)===expected?'SHA-256 idêntico ao arquivo enviado':'variante do mesmo ID Tenor; SHA-256 diferente'))}
else console.warn('Campanhas 1.4.4: GIF não recuperado; destaque mantém ilustração alternativa.');
