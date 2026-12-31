import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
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

const asset=readFileSync('public/dnd-jester-banner.gif');
assert.equal(createHash('sha256').update(asset).digest('hex'),'b5987b2dca615336fc852d386d3508a2a65593e53e06e9de2bd7c278e5dbd82e');
assert.equal(frames(asset),32);assert.equal(asset.readUInt16LE(6),220);assert.equal(asset.readUInt16LE(8),124);assert(asset.length<512*1024);
console.log('✓ D&D: GIF Jester original local, 32 quadros, '+asset.length+' bytes.');
