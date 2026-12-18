// Mind-map attachments are stored as private object references, never signed URLs.
export const MINDMAP_LINK_LIMIT=12;
export const MINDMAP_IMAGE_LIMIT=12*1024*1024;
const UUID='[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const privatePattern=new RegExp('^storage:('+UUID+')/mindmap/('+UUID+')\\.(png|jpg|jpeg|webp|gif)$','i');
export function mindmapHttps(value){
 const s=typeof value==='string'?value.trim():'';
 if(!s||s.length>2048)return '';
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=2048?u.href:''}catch{return ''}
}
export function mindmapStoragePath(campaignId,value){
 const m=typeof value==='string'?value.match(privatePattern):null;
 return m&&m[1].toLowerCase()===String(campaignId).toLowerCase()?value.slice(8):'';
}
export function mindmapImageRef(campaignId,value){
 if(mindmapStoragePath(campaignId,value))return value;
 return mindmapHttps(value);
}
export function mindmapImagePaths(campaignId,nodes){
 return [...new Set((Array.isArray(nodes)?nodes:[]).map(node=>mindmapStoragePath(campaignId,node?.image)).filter(Boolean))].sort();
}
export function mindmapImageExtension(file){
 if(!file||!file.size||file.size>MINDMAP_IMAGE_LIMIT)throw Error('Selecione uma imagem de até 12 MB.');
 const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif'}[file.type];
 if(!ext)throw Error('Use PNG, JPG, WebP ou GIF.');
 return ext;
}
export function cleanMindmapReference(input,id){
 const url=mindmapHttps(input?.url);
 if(!url)throw Error('Informe um link HTTPS válido.');
 const label=String(input?.label||'').trim().slice(0,80)||new URL(url).hostname;
 return {id:String(id),label,url};
}
export function mindmapReferences(node){
 return (Array.isArray(node?.references)?node.references:[]).filter(r=>r&&typeof r.id==='string'&&mindmapHttps(r.url)).slice(0,MINDMAP_LINK_LIMIT).map(r=>cleanMindmapReference(r,r.id));
}
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const percent=v=>Number.isFinite(Number(v))?clamp(Number(v),0,100):20;
export function mindmapCardRect(node,boardWidth,boardHeight,hasImage=false){
 const w=Math.max(1,boardWidth),h=Math.max(1,boardHeight);
 const width=Math.min(w,clamp(w*.19,116,150)),height=Math.min(h,hasImage?158:86);
 return {width,height,x:clamp(w*percent(node?.x)/100,0,Math.max(0,w-width)),y:clamp(h*percent(node?.y)/100,0,Math.max(0,h-height))};
}
