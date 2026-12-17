import {safeSheetImage} from './sheetVisual.js';
export const COVER_LIMIT=500000;
export function campaignCover(board={}){return safeSheetImage(board?.coverImage,COVER_LIMIT)||safeSheetImage(board?.coverUrl,COVER_LIMIT)||''}
export async function compressCampaignCover(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('Escolha PNG, JPG ou WebP de até 12 MB.');
 const url=URL.createObjectURL(file);
 try{const img=new Image();img.src=url;await img.decode();if(!img.width||!img.height)throw Error('Imagem inválida.');
 const canvas=document.createElement('canvas');
 for(const size of [1200,960,768,512]){
  const ratio=Math.min(1,size/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  for(const q of [.82,.65,.48]){const data=canvas.toDataURL('image/webp',q);if(safeSheetImage(data,COVER_LIMIT))return data}
 }throw Error('Não foi possível compactar o banner.');
 }finally{URL.revokeObjectURL(url)}
}
export const QUEST_STATES=['Disponível','Em andamento','Concluída','Falhou'];
export const QUEST_TYPES=['Principal','Secundária'];
export const emptyQuest=()=>({title:'',description:'',reward:'',type:'Principal',status:'Disponível'});
export function questRows(board){return (Array.isArray(board?.quests)?board.quests:[]).filter(q=>q&&typeof q==='object'&&typeof q.id==='string').map(q=>({...q,title:String(q.title||'Quest sem título'),description:String(q.description||''),reward:String(q.reward||''),type:QUEST_TYPES.includes(q.type)?q.type:'Principal',status:QUEST_STATES.includes(q.status)?q.status:'Disponível'}))}
export function cleanQuest(form,id){return {id,title:String(form.title||'').trim().slice(0,120),description:String(form.description||'').trim().slice(0,4000),reward:String(form.reward||'').trim().slice(0,500),type:QUEST_TYPES.includes(form.type)?form.type:'Principal',status:QUEST_STATES.includes(form.status)?form.status:'Disponível'}}

export function initialCampaignCover(board={}){const rawImage=board?.coverImage||'',rawUrl=board?.coverUrl||'';if(rawImage){const image=safeSheetImage(rawImage,COVER_LIMIT);if(!image||!image.startsWith('data:image/'))throw Error('Banner inválido. Envie a imagem novamente.');return {coverImage:image,...(board.coverLayout?{coverLayout:campaignCoverLayout(board)}:{})}}if(rawUrl){const url=safeSheetImage(rawUrl,COVER_LIMIT);if(!url||!url.startsWith('https://'))throw Error('Informe uma URL HTTPS válida para o banner.');return {coverUrl:url,...(board.coverLayout?{coverLayout:campaignCoverLayout(board)}:{})}}return {}}

const bounded=(value,min,max,fallback)=>typeof value==='number'&&Number.isFinite(value)?Math.min(max,Math.max(min,value)):fallback;
export function campaignCoverLayout(board={}){const f=board?.coverLayout||{};return {fit:f.fit==='contain'?'contain':'cover',x:bounded(f.x,0,100,50),y:bounded(f.y,0,100,50),zoom:bounded(f.zoom,100,200,100),height:['compact','normal','tall'].includes(f.height)?f.height:'normal'}}
