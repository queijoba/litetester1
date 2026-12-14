import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const target='public/ordem-paranormal-banner-140.gif';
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

const data=readFileSync(target);
if(frames(data)!==88||createHash('sha256').update(data).digest('hex')!=='a630d0d5f32b24df0c16bce416794f7996da4036f6661e4445768e7a1ad66ac8')throw Error('GIF de Ordem Paranormal inválido ou alterado.');
console.log('Ordem Paranormal: GIF original 1.4.0, 88 quadros, SHA-256 validado.');
