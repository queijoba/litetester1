// Public links are immutable copies, not grants to edit a cloud sheet.
const record=v=>v&&typeof v==='object'&&!Array.isArray(v);
export const validShareToken=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
export function shareSnapshot(sheet){
 if(!record(sheet)||sheet.pjLiteBackup||typeof sheet.system!=='string'||!sheet.system.trim()||typeof sheet.type!=='string'||!sheet.type.trim())throw Error('Formato de ficha inválido.');
 const copy=JSON.parse(JSON.stringify(sheet));
 for(const k of ['id','owner_id','local_id','sheet_id','campaignId','groupId','campaign_id','group_id','sharedFrom','cloudId','publicPreviewImage'])delete copy[k];
 if(record(copy.meta))for(const k of ['sharedFrom','campaignId','campanha','groupId','ownerId','owner_id','cloudId','createdAt','updatedAt'])delete copy.meta[k];
 if(new TextEncoder().encode(JSON.stringify(copy)).length>1800000)throw Error('A ficha é grande demais para um link. Reduza as imagens ou baixe o JSON.');
 return copy;
}
export function receivedSheet(sheet,id,now=new Date().toISOString()){const copy=shareSnapshot(sheet);return {...copy,id,meta:{...(record(copy.meta)?copy.meta:{}),createdAt:now,updatedAt:now}}}
export function shareUrl(token,origin){if(!validShareToken(token))throw Error('Link inválido.');return new URL('/compartilhar/ficha/'+token,origin).href}
export function effectiveGroupEdit(direct,group){return !!(direct?.group_can_edit||group?.group_can_edit)}
