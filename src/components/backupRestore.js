// Non-destructive local import. Existing IDs are never overwritten silently.
const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const safeId=x=>typeof x==='string'&&x.trim()!==''&&!['__proto__','constructor','prototype'].includes(x);
export function readBackupCurrent(storage,keys){
 const [characters,threats,history]=keys.map((key,i)=>{
  const raw=storage.getItem(key);return raw===null?(i===2?{}:[]):JSON.parse(raw);
 });
 if(!Array.isArray(characters)||!Array.isArray(threats)||!object(history)||[...characters,...threats].some(x=>!object(x)||!safeId(x.id)))throw Error('Os dados locais precisam de revisão antes da importação. Nenhum dado foi alterado.');
 return {characters,threats,history};
}
export function planBackupRestore(payload,current,normalize=x=>x){
 if(!object(payload)||payload.pjLiteBackup!==true||!Array.isArray(payload.characters)||!Array.isArray(payload.threats))throw Error('Backup inválido');
 const from=[...payload.characters,...payload.threats];
 if(from.some(x=>!object(x)||!safeId(x.id)))throw Error('O backup contém ficha sem identificação válida.');
 if(new Set(from.map(x=>x.id)).size!==from.length)throw Error('O backup contém identificadores duplicados.');
 if(payload.history!=null&&(!object(payload.history)||Object.entries(payload.history).some(([key,rows])=>!safeId(key)||!Array.isArray(rows)||rows.some(x=>!object(x)||!object(x.data)||typeof x.at!=='string'))))throw Error('Histórico inválido.');
 const occupied=new Set([...current.characters,...current.threats].map(x=>x.id));
 const fresh=from.filter(x=>!occupied.has(x.id)),addedIds=new Set(fresh.map(x=>x.id));
 const characters=payload.characters.filter(x=>addedIds.has(x.id)).map(normalize);
 const threats=payload.threats.filter(x=>addedIds.has(x.id)).map(normalize);
 const history=Object.fromEntries(Object.entries(object(current.history)?current.history:{}));
 for(const [id,rows] of Object.entries(payload.history||{}))if(addedIds.has(id)&&!Object.hasOwn(history,id))history[id]=rows.slice(0,5);
 return {characters:[...current.characters,...characters],threats:[...current.threats,...threats],history,
  newCharacters:characters.length,newThreats:threats.length,conflicts:from.length-fresh.length};
}
// Serialize before writing, and restore only keys actually written if storage fails.
export function commitBackupRestore(storage,keys,plan){
 const values=[plan.characters,plan.threats,plan.history].map(x=>JSON.stringify(x));
 const previous=keys.map(k=>storage.getItem(k));let applied=0;
 try{for(let i=0;i<keys.length;i++){storage.setItem(keys[i],values[i]);applied++}}
 catch(error){
  let rollbackFailed=false;
  for(let i=applied-1;i>=0;i--)try{previous[i]===null?storage.removeItem(keys[i]):storage.setItem(keys[i],previous[i])}catch{rollbackFailed=true}
  throw Error(rollbackFailed?'Falha ao restaurar o backup e reverter os dados. Não sincronize; guarde o arquivo original.':'Sem espaço ou acesso ao armazenamento. Nenhuma ficha existente foi substituída.');
 }
}
