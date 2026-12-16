import {defaultThreatIcon,isThreatAsset} from './threatIcons.js';
// Portable character media: stored in the authorized sheet payload, not a public bucket.
export const MAX_VISUAL_LENGTH=120000;
export function safeSheetImage(value,limit=2000000){
 if(typeof value!=='string'||!value||value.length>limit)return '';
 if(isThreatAsset(value))return value;
 if(/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(value))return value;
 try{const url=new URL(value);return url.protocol==='https:'?url.href:''}catch{return ''}
}
export function sheetVisual(data={}){
 const v=data.meta?.visual||{};
 const original=[data.bio?.imagem,data.bio?.foto,data.imagem,data.retrato,data.portrait,data.bio?.portrait,data.identity?.portrait].map(x=>safeSheetImage(x)).find(Boolean)||'';
 const fallback=v.hideDefaultIcon?'':defaultThreatIcon(data,data.system);
 const portrait=safeSheetImage(v.portrait,MAX_VISUAL_LENGTH)||original||fallback;
 const customToken=safeSheetImage(v.token,MAX_VISUAL_LENGTH);
 const usePortrait=v.usePortrait!==false;
 return {portrait,original,customToken,usePortrait,fallback,token:usePortrait?portrait:customToken||portrait,shape:['circle','square','full'].includes(v.shape)?v.shape:'full',frame:v.frame==='system'?'system':'none',scale:Math.min(1.5,Math.max(.7,Number(v.scale)||1))};
}
export async function compressSheetImage(file){
 if(!file||!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type)||file.size>12*1024*1024)throw Error('Escolha PNG, JPG, WebP ou GIF de até 12 MB.');
 const url=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=url;await image.decode();
  if(!image.width||!image.height)throw Error('Imagem inválida.');
  const canvas=document.createElement('canvas');
  for(const size of [384,320,256,192,128]){
   const ratio=Math.min(1,size/Math.max(image.width,image.height));canvas.width=Math.max(1,Math.round(image.width*ratio));canvas.height=Math.max(1,Math.round(image.height*ratio));
   canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
   for(const quality of [.82,.66,.5]){
    const result=canvas.toDataURL('image/webp',quality);
    if(safeSheetImage(result,MAX_VISUAL_LENGTH))return result;
   }
  }
  throw Error('Não foi possível compactar a imagem. Escolha outra.');
 }finally{URL.revokeObjectURL(url)}
}

export function persistThreatArtwork(data={}){
 if(!data.type||data.type==='pc')return data;
 const v=data.meta?.visual||{},art=sheetVisual(data);
 if(v.hideDefaultIcon||v.portrait||v.token||art.original||!art.fallback||isThreatAsset(art.fallback))return data;
 return {...data,meta:{...(data.meta||{}),visual:{...v,portrait:art.fallback,usePortrait:true}}}
}
