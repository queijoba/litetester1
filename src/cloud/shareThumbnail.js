// Convert only uploaded inline images. External URLs are never proxied or fetched by the server.
export async function createShareThumbnail(image,kind){
 if(typeof image!=='string'||image.length>2000000||!/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(image))return '';
 try{
  const img=new Image();img.src=image;await img.decode();if(!img.naturalWidth||!img.naturalHeight)return '';
  const canvas=document.createElement('canvas');canvas.width=kind==='campanha'?1200:512;canvas.height=kind==='campanha'?630:512;
  const ctx=canvas.getContext('2d');if(!ctx)return '';ctx.fillStyle='#101820';ctx.fillRect(0,0,canvas.width,canvas.height);
  const scale=Math.min(canvas.width/img.naturalWidth,canvas.height/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  ctx.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
  for(const quality of [.82,.68,.52]){const data=canvas.toDataURL('image/jpeg',quality);if(data.length<=500000&&data.startsWith('data:image/jpeg;base64,'))return data;}
 }catch{}
 return '';
}
