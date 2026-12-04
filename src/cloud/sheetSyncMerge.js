// Mesclagem consistente para TODOS os tipos de ficha (PJ, NPC e ameaça).
// Prefere a versão que foi explicitamente salva por último, não a que chegou
// por último pela rede. Timestamps inválidos não ganham de versões válidas.
export const sheetId=value=>String(value?.id??value?.local_id??value?.payload?.id??'').trim();
const toMs=value=>{const time=Date.parse(value||'');return Number.isFinite(time)?time:0};
export const localSheetStamp=item=>toMs(item?.meta?.updatedAt||item?.updatedAt||item?.meta?.createdAt||item?.createdAt);
export const cloudSheetStamp=row=>
 toMs(row?.client_updated_at)||localSheetStamp(row?.payload)||toMs(row?.updated_at);
export function mergeSheetsByRevision(local=[],rows=[],deletedIds=[]){
 const excluded=new Set([...deletedIds].map(String));
 const map=new Map();
 for(const value of Array.isArray(local)?local:[]){
  const id=sheetId(value);if(id&&!excluded.has(id))map.set(id,value);
 }
 for(const row of Array.isArray(rows)?rows:[]){
  const id=String(row?.local_id||sheetId(row?.payload)||'').trim();
  if(!id||excluded.has(id))continue;
  const payload=row?.payload&&typeof row.payload==='object'?row.payload:null;
  if(!payload)continue;
  const item=payload.id?payload:{...payload,id};
  const current=map.get(id);
  // Em empate mantenha os dados deste dispositivo. Não sobrescreva edições
  // locais somente porque uma resposta da rede chegou mais tarde.
  if(!current||cloudSheetStamp(row)>localSheetStamp(current))map.set(id,item);
 }
 return [...map.values()];
}
export function filterSheetsByIds(items=[],removed=[]){
 const excluded=new Set(removed.map(String));
 return (Array.isArray(items)?items:[]).filter(x=>{
  const id=sheetId(x);return id&&!excluded.has(id);
 });
}
export const sameSheetList=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

/* Conteúdo e revisão são distintos: abrir uma ficha não conta como edição. */
function canonical(value){
 if(Array.isArray(value))return value.map(canonical);
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
 return value;
}
export function sheetContentSignature(item){
 if(!item)return '';
 const {meta,...rest}=item;
 const {updatedAt,createdAt,...fields}=meta||{};
 return JSON.stringify(canonical({...rest,meta:fields}));
}
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
export function mergeEditorDraft(base,draft,latest){
 const conflicts=[];
 function reconcile(b,d,l,path){
  if(eq(b,d))return l;
  if(eq(b,l)||eq(d,l))return d;
  if(object(b)&&object(d)&&object(l)){
   const out={};
   for(const key of new Set([...Object.keys(b),...Object.keys(d),...Object.keys(l)])){
    const v=reconcile(b[key],d[key],l[key],path?path+'.'+key:key);
    if(v!==undefined)out[key]=v;
   }
   return out;
  }
  conflicts.push(path);return d;
 }
 const cleaned=item=>{const {updatedAt,createdAt,...meta}=item.meta||{};return {...item,meta};};
 const value=reconcile(cleaned(base),cleaned(draft),cleaned(latest),'');
 value.meta={...value.meta,createdAt:latest.meta?.createdAt||draft.meta?.createdAt||'',updatedAt:latest.meta?.updatedAt||''};
 return {value,conflicts};
}

/* Sincronização automática nunca elimina uma ficha local. Tombstones
   bloqueiam apenas o recebimento e envio da identidade antiga. */
export function reconcileSheetSync(local=[],rows=[],deletedIds=[],applyDeletions=false){
 const blocked=new Set([...deletedIds].map(String));
 const allowed=rows.filter(row=>!blocked.has(String(row.local_id||sheetId(row.payload))));
 return applyDeletions
  ? mergeSheetsByRevision(local,allowed,[...blocked])
  : mergeSheetsByRevision(local,allowed);
}
/* Um arquivo compartilhado é uma nova ficha, não a identidade do dono
   anterior. ID independente também evita tombstones de exportações antigas. */
export function freshImportedSheetIdentity(item,existingIds=[],idFactory=()=>globalThis.crypto?.randomUUID?.()||'import-'+Date.now()+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2)){
 const used=new Set(existingIds.map(String));
 if(item?.id!=null)used.add(String(item.id));
 let id;
 do{id=String(idFactory())}while(!id||used.has(id));
 const now=new Date().toISOString();
 return {...item,id,meta:{...(item.meta||{}),createdAt:now,updatedAt:now}};
}
