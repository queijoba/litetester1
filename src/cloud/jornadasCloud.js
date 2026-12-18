import {readMindmapBoards,packMindmapBoards} from './mindmapBoards.js';
import {initialCampaignCover} from './campaignExtras.js';
import {mindmapStoragePath,mindmapImageExtension} from './mindmapMedia.js';
import {supabase} from './supabaseCloud.js';

const client=()=>{if(!supabase)throw new Error('Nuvem indisponível');return supabase;};
const check=({data,error})=>{if(error)throw error;return data;};
const user=async()=>{const {data,error}=await client().auth.getUser();if(error)throw error;if(!data.user)throw new Error('Entre na Conta Lite para usar Jornadas.');return data.user;};
const BUCKET='pjlite-journeys';
const safeUrl=url=>{let parsed;try{parsed=new URL(String(url||''))}catch{throw new Error('Informe um endereço HTTPS válido.')}if(parsed.protocol!=='https:')throw new Error('Use apenas links HTTPS.');return parsed.href;};
const safeMediaUrl=url=>{
 const raw=String(url||'');
 if(raw.startsWith('storage:')&&/^storage:[0-9a-f-]{36}\/[0-9a-f-]{36}\.(?:png|jpg|jpeg|webp|gif|mp4|webm|pdf)$/i.test(raw))return raw;
 return safeUrl(raw);
};
export async function uploadJourneyMedia(campaignId,file){
 await user();
 if(!file||!file.size)throw new Error('Selecione um arquivo para enviar.');
 if(file.size>25*1024*1024)throw new Error('O arquivo deve ter no máximo 25 MB.');
 const extensions={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm','application/pdf':'pdf'};
 const extension=extensions[file.type];
 if(!extension)throw new Error('Formatos aceitos: PNG, JPG, WEBP, GIF, MP4, WEBM ou PDF.');
 const path=campaignId+'/'+crypto.randomUUID()+'.'+extension;
 const {error}=await client().storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});
 if(error)throw error;
 return 'storage:'+path;
}
const signedRow=async row=>{
 if(!row.url?.startsWith('storage:'))return {...row,displayUrl:row.url||''};
 const path=row.url.slice(8);
 const {data,error}=await client().storage.from(BUCKET).createSignedUrl(path,60*30);
 return {...row,displayUrl:error?'':(data?.signedUrl||'')};
};

export async function setGroupMaster(groupId,enabled){
 await user();
 return check(await client().from('groups').update({is_dm:!!enabled}).eq('id',groupId).select('id,is_dm').single());
}
export async function listJourneys(){
 await user();
 return check(await client().from('campaigns').select('id,group_id,owner_id,name,system,description,notes,board,created_at,updated_at').order('created_at',{ascending:false}))||[];
}
export async function createJourney(groupId,name,system='Livre',cover={}){
 const actor=await user();const clean=String(name||'').trim().slice(0,120);
 if(!clean)throw new Error('Informe um nome para a campanha.');
 const initialCover=initialCampaignCover(cover);
 return check(await client().from('campaigns').insert({group_id:groupId,owner_id:actor.id,name:clean,system:String(system||'Livre').slice(0,70),...(Object.keys(initialCover).length?{board:{round:1,initiative:[],encounter:'',...initialCover}}:{})}).select().single());
}
/**
 * Exclui somente a campanha do mestre autenticado. As referências de campanha
 * (vínculos, chat, materiais e escudo) usam ON DELETE CASCADE no PostgreSQL;
 * as fichas originais em public.sheets e os grupos não são excluídos.
 */
export async function deleteJourney(campaignId){
 const actor=await user();
 if(!campaignId)throw new Error('Escolha a campanha que deseja excluir.');
 const {data:removed,error}=await client().from('campaigns')
  .delete().eq('id',campaignId).eq('owner_id',actor.id)
  .select('id,name');
 if(error)throw error;
 if(!removed?.length)throw new Error('Não foi possível excluir: você não é o mestre responsável ou a campanha não existe mais.');
 if(removed.length!==1)throw new Error('A exclusão retornou um resultado inesperado. Atualize a lista de campanhas.');
 return removed[0];
}
export async function saveJourney(journey,patch){
 await user();
 if(!journey?.id||!journey?.updated_at)throw new Error('Atualize a campanha antes de salvar.');
 const valid={};
 for(const key of ['name','system','description','notes','board'])if(Object.prototype.hasOwnProperty.call(patch,key))valid[key]=patch[key];
 valid.updated_at=new Date().toISOString();
 // Controle de versão: impedir que outra aba sobrescreva um salvamento recente.
 const saved=check(await client().from('campaigns').update(valid)
  .eq('id',journey.id).eq('updated_at',journey.updated_at).select().maybeSingle());
 if(!saved)throw new Error('Esta campanha mudou em outra aba ou dispositivo. Copie suas anotações e atualize a sala antes de tentar novamente.');
 return saved;
}
export async function listJourneyMessages(campaignId,{before=null,limit=100}={}){
 await user();
 // As mensagens novas vêm primeiro; o resultado é invertido para exibição cronológica.
 let query=client().from('campaign_messages')
  .select('id,campaign_id,author_id,kind,body,url,created_at')
  .eq('campaign_id',campaignId).order('created_at',{ascending:false})
  .order('id',{ascending:false}).limit(Math.min(100,Math.max(1,Number(limit)||100)));
 if(before?.created_at){
  const stamp=String(before.created_at).replace(/"/g,'');
  const id=String(before.id||'').replace(/[^a-f0-9-]/gi,'');
  if(id)query=query.or(`created_at.lt.${stamp},and(created_at.eq.${stamp},id.lt.${id})`);
  else query=query.lt('created_at',stamp);
 }
 const rows=check(await query)||[];
 return Promise.all([...rows].reverse().map(signedRow));
}
export async function sendJourneyMessage(campaignId,kind,body='',url=''){
 const actor=await user();
 const type=['text','image','video','youtube','link'].includes(kind)?kind:'text';
 const href=type==='text'?'':safeMediaUrl(url);
 const text=String(body||'').trim().slice(0,8000);
 if(!text&&!href)throw new Error('Escreva uma mensagem ou informe o link.');
 return check(await client().from('campaign_messages').insert({campaign_id:campaignId,author_id:actor.id,kind:type,body:text,url:href}).select().single());
}
export async function listJourneyResources(campaignId){
 await user();
 const rows=check(await client().from('campaign_resources').select('id,campaign_id,owner_id,title,kind,url,visible_to_players,description,category,created_at').eq('campaign_id',campaignId).order('created_at',{ascending:false}))||[];return Promise.all(rows.map(signedRow));
}
export async function addJourneyResource(campaignId,title,kind,url,opts={}){
 const actor=await user();
 const clean=String(title||'').trim().slice(0,160);
 if(!clean)throw new Error('Dê um título ao material.');
 return check(await client().from('campaign_resources').insert({campaign_id:campaignId,owner_id:actor.id,title:clean,kind:kind||'link',url:safeMediaUrl(url),visible_to_players:opts.visible_to_players!==false,category:String(opts.category||'documento').slice(0,60),description:String(opts.description||'').slice(0,650)}).select().single());
}
export async function removeJourneyResource(resourceId){
 await user();
 const item=check(await client().from('campaign_resources').select('id,url').eq('id',resourceId).maybeSingle());
 if(!item)throw new Error('Material não encontrado ou sem permissão.');
 const removed=check(await client().from('campaign_resources').delete().eq('id',resourceId).select('id'))||[];
 if(!removed.length)throw new Error('Não foi possível remover o material.');
 // Excluir primeiro a referência: falha do Storage jamais deve impedir a exclusão confirmada.
 if(item.url?.startsWith('storage:')){
  const {error}=await client().storage.from(BUCKET).remove([item.url.slice(8)]);
  if(error)console.warn('A limpeza do arquivo ficou pendente:',error.message);
 }
 return removed;
}
export async function getMyCloudSheets(){
 const actor=await user();
 return check(await client().from('sheets').select('id,local_id,name,sheet_type,system,owner_id').eq('owner_id',actor.id).order('updated_at',{ascending:false}))||[];
}
const SHEET_COLUMNS='id,local_id,name,sheet_type,system,owner_id,payload,client_updated_at,updated_at';
async function getLinkedSheetRows(table,campaignId){
 await user();
 const rows=check(await client().from(table).select('*').eq('campaign_id',campaignId))||[];
 if(!rows.length)return [];
 const ids=[...new Set(rows.map(row=>row.sheet_id))];
 // Busca separada evita que falhas de relacionamento do PostgREST escondam todos
 // os personagens. A leitura de 'sheets' ainda respeita RLS e consentimento.
 const sheets=check(await client().from('sheets').select(SHEET_COLUMNS).in('id',ids))||[];
 const byId=new Map(sheets.map(item=>[item.id,item]));
 return rows.map(row=>({...row,sheets:byId.get(row.sheet_id)||null}));
}
export async function listJourneySheets(campaignId){
 const direct=await getLinkedSheetRows('campaign_sheet_links',campaignId);
 const room=check(await client().from('campaigns').select('group_id,system').eq('id',campaignId).maybeSingle());
 if(!room)return direct;const shared=await listGroupSheets(room.group_id);const byId=new Map(shared.map(r=>[r.sheet_id,r]));return [...direct.map(r=>({...r,effectiveGroupEdit:!!(r.group_can_edit||byId.get(r.sheet_id)?.group_can_edit),alsoGroup:!!byId.get(r.sheet_id)})),...shared.filter(r=>r.sheets&&!direct.some(d=>d.sheet_id===r.sheet_id)&&(r.sheets.system===room.system||room.system==='Livre')).map(r=>({...r,campaign_id:campaignId,source:'group'}))];
}
export async function listJourneyDmSheets(campaignId){
 return getLinkedSheetRows('campaign_dm_sheets',campaignId);
}
export async function linkDmSheet(campaignId,sheetId){
 const actor=await user();
 if(!campaignId||!sheetId)throw new Error('Escolha a campanha e a ficha de NPC ou ameaça.');
 const owned=check(await client().from('sheets').select('id,sheet_type').eq('id',sheetId).eq('owner_id',actor.id).maybeSingle());
 if(!owned||owned.sheet_type==='pc')throw new Error('Somente ameaças e NPCs seus podem ser adicionados nesta área.');
 const {data,error}=await client().from('campaign_dm_sheets')
  .insert({campaign_id:campaignId,sheet_id:sheetId,owner_id:actor.id})
  .select('campaign_id,sheet_id').single();
 if(!error)return data;
 if(error.code==='23505'){
  const existing=check(await client().from('campaign_dm_sheets').select('campaign_id,sheet_id')
   .eq('campaign_id',campaignId).eq('sheet_id',sheetId).maybeSingle());
  if(existing)return existing;
 }
 if(error.code==='42501')throw new Error('Somente o mestre responsável por esta campanha pode incluir NPCs e ameaças.');
 throw error;
}
export async function unlinkDmSheet(campaignId,sheetId){
 const actor=await user();
 const removed=check(await client().from('campaign_dm_sheets').delete()
  .eq('campaign_id',campaignId).eq('sheet_id',sheetId).eq('owner_id',actor.id).select('sheet_id'))||[];
 if(!removed.length)throw new Error('Não foi possível remover esta ficha da campanha.');
 return removed;
}
export async function linkMySheet(campaignId,sheetId){
 const actor=await user();
 if(!campaignId||!sheetId)throw new Error('Selecione uma campanha e uma ficha sincronizada.');
 const mine=check(await client().from('sheets').select('id,sheet_type').eq('id',sheetId).eq('owner_id',actor.id).maybeSingle());
 if(!mine||mine.sheet_type!=='pc')throw new Error('Selecione uma ficha de personagem da sua Conta Lite. NPCs e ameaças possuem uma área exclusiva do mestre.');
 // Inserção simples: upsert podia atualizar um vínculo existente e redefinir
 // consentimentos (dm_can_edit). Nunca modificar permissão ao vincular.
 const {data,error}=await client().from('campaign_sheet_links')
  .insert({campaign_id:campaignId,sheet_id:sheetId,owner_id:actor.id})
  .select('campaign_id,sheet_id,owner_id,dm_can_edit').single();
 if(!error)return data;
 if(error.code==='23505'){
  const {data:existing,error:readError}=await client().from('campaign_sheet_links')
   .select('campaign_id,sheet_id,owner_id,dm_can_edit')
   .eq('campaign_id',campaignId).eq('sheet_id',sheetId).maybeSingle();
  if(readError)throw readError;
  if(existing?.owner_id===actor.id)return existing;
 }
 if(error.code==='42501')throw new Error('Não foi possível vincular: confirme que sua Conta Lite é membro deste grupo e que a ficha pertence à sua conta.');
 if(error.code==='23503')throw new Error('A ficha ou a campanha não está mais disponível. Atualize a página.');
 throw error;
}
export async function setMasterSheetEdit(campaignId,sheetId,enabled){
 const actor=await user();
 return check(await client().from('campaign_sheet_links').update({group_can_edit:!!enabled}).eq('campaign_id',campaignId).eq('sheet_id',sheetId).eq('owner_id',actor.id).select().single());
}
export async function unlinkMySheet(campaignId,sheetId){
 const actor=await user();
 const deleted=check(await client().from('campaign_sheet_links').delete()
  .eq('campaign_id',campaignId).eq('sheet_id',sheetId).eq('owner_id',actor.id)
  .select('campaign_id,sheet_id'))||[];
 if(!deleted.length)throw new Error('Esta ficha não está vinculada à campanha ou você não é seu proprietário.');
 return deleted[0];
}
// Edição visual da ficha existente usando o editor padrão do PJLite.
// A validação no cliente melhora o UX; o UPDATE é revalidado pelas políticas RLS.
export async function getJourneyEditableSheet(sheetId,campaignId){
 const actor=await user();
 if(!sheetId||!campaignId)throw new Error('Ficha ou campanha não informada.');
 const sheet=check(await client().from('sheets')
  .select('id,local_id,owner_id,name,system,sheet_type,payload,updated_at,client_updated_at')
  .eq('id',sheetId).maybeSingle());
 if(!sheet?.payload||typeof sheet.payload!=='object')throw new Error('Ficha não encontrada ou indisponível para sua Conta Lite.');
 if(campaignId.startsWith('group:')){const gid=campaignId.slice(6),group=check(await client().from('groups').select('id,owner_id,is_dm').eq('id',gid).maybeSingle()),link=check(await client().from('pjlite_group_sheet_links').select('*').eq('group_id',gid).eq('sheet_id',sheetId).maybeSingle());if(!group||!link||!(sheet.owner_id===actor.id||(group.owner_id===actor.id&&group.is_dm)||link.group_can_edit))throw Error('Sem permissão de edição no grupo.');return {...sheet,canEdit:true,isOwner:sheet.owner_id===actor.id};}
 const campaign=check(await client().from('campaigns')
  .select('id,owner_id,group_id').eq('id',campaignId).maybeSingle());
 if(!campaign)throw new Error('Você não tem acesso à campanha.');
 const groupLink=sheet.sheet_type==='pc'?check(await client().from('pjlite_group_sheet_links').select('*').eq('group_id',campaign.group_id).eq('sheet_id',sheetId).maybeSingle()):null;
 if(sheet.owner_id===actor.id){
  const ownLink=sheet.sheet_type==='pc'
   ?check(await client().from('campaign_sheet_links').select('sheet_id').eq('campaign_id',campaignId).eq('sheet_id',sheetId).maybeSingle())
   :check(await client().from('campaign_dm_sheets').select('sheet_id').eq('campaign_id',campaignId).eq('sheet_id',sheetId).maybeSingle());
  if(!ownLink&&!groupLink)throw new Error('A ficha não está mais vinculada a esta campanha.');
  return {...sheet,canEdit:true,isOwner:true};
 }
 if(sheet.sheet_type!=='pc')throw new Error('Ficha indisponível para edição compartilhada.');
 const link=check(await client().from('campaign_sheet_links')
  .select('sheet_id,group_can_edit').eq('campaign_id',campaignId).eq('sheet_id',sheetId).maybeSingle());
 if(!(link||groupLink)||!(campaign.owner_id===actor.id||link?.group_can_edit||groupLink?.group_can_edit))throw new Error('Sem permissão de edição.');
 return {...sheet,canEdit:true,isOwner:false};
}
export async function saveJourneySheet(sheetId,payload,expectedRevision=null,contextId=null){
 await user();
 const original=contextId?await getJourneyEditableSheet(sheetId,contextId):check(await client().from('sheets').select('payload,updated_at,owner_id').eq('id',sheetId).maybeSingle());
 if(!original)throw Error('Ficha indisponível.');
 if(expectedRevision&&original.updated_at!==expectedRevision)throw Error('A ficha mudou em outro dispositivo. Copie suas alterações antes de sair e reabra a ficha atualizada.');
 const name=String(payload?.bio?.nome||payload?.nome||'Ficha de RPG').slice(0,120);
 const now=new Date().toISOString();
 const safePayload={...payload,meta:{...(payload.meta||{}),updatedAt:now}};
 for(const key of ['id','system','type']){if(Object.hasOwn(original.payload,key))safePayload[key]=original.payload[key];else delete safePayload[key];}
 // Identidade e propriedade nunca são alteradas; RLS autoriza o mestre e os membros autorizados.
 const saved=check(await client().from('sheets').update({name,payload:safePayload,client_updated_at:now}).eq('id',sheetId).eq('updated_at',expectedRevision||original.updated_at).select('id,name,updated_at,client_updated_at').maybeSingle());
 if(!saved)throw Error('A ficha mudou ou sua permissão de edição foi revogada. Nenhuma alteração foi sobrescrita.');return saved;
}

export async function setJourneyResourceVisibility(resourceId,visible){
 const actor=await user();
 return check(await client().from('campaign_resources')
  .update({visible_to_players:!!visible}).eq('id',resourceId).eq('owner_id',actor.id).select('id,visible_to_players').single());
}
// Uploads do mural têm pasta própria, sem entrada em materiais ou mensagens.
async function assertMindmapOwner(campaignId){
 const actor=await user();
 const row=check(await client().from('campaigns').select('id').eq('id',campaignId).eq('owner_id',actor.id).maybeSingle());
 if(!row)throw Error('Somente o mestre pode acessar imagens privadas do mapa.');
}
export async function uploadDmMindmapImage(campaignId,file){
 const extension=mindmapImageExtension(file);
 await assertMindmapOwner(campaignId);
 const path=campaignId+'/mindmap/'+crypto.randomUUID()+'.'+extension;
 if(!mindmapStoragePath(campaignId,'storage:'+path))throw Error('Campanha inválida.');
 const {error}=await client().storage.from(BUCKET).upload(path,file,{contentType:file.type,upsert:false});
 if(error)throw error;
 return 'storage:'+path;
}
export async function getDmMindmapImageUrls(campaignId,refs){
 const paths=[...new Set(refs.map(ref=>mindmapStoragePath(campaignId,ref)).filter(Boolean))];
 if(!paths.length)return {};
 await assertMindmapOwner(campaignId);
 const rows=check(await client().storage.from(BUCKET).createSignedUrls(paths,30*60))||[];
 return Object.fromEntries(rows.filter(row=>row.signedUrl&&paths.includes(row.path)).map(row=>['storage:'+row.path,row.signedUrl]));
}
export async function removeDmMindmapImages(campaignId,refs){
 const paths=[...new Set(refs.map(ref=>mindmapStoragePath(campaignId,ref)).filter(Boolean))];
 if(!paths.length)return;
 await assertMindmapOwner(campaignId);
 check(await client().storage.from(BUCKET).remove(paths));
}

export async function getDmMindmap(campaignId){
 const actor=await user();
 const {data,error}=await client().from('campaign_dm_mindmaps')
  .select('campaign_id,owner_id,nodes,links,main_title,boards,updated_at').eq('campaign_id',campaignId).maybeSingle();
 if(error)throw error;
 return data||{campaign_id:campaignId,owner_id:actor.id,nodes:[],links:[],main_title:'Mapa principal',boards:[]};
}
export async function saveDmMindmap(campaignId,nodes,links,expectedRevision=null,tabState=null){
 const actor=await user();
 if(!Array.isArray(nodes)||nodes.length>200||!Array.isArray(links)||links.length>400)
  throw new Error('O mapa mental aceita até 200 cartões e 400 ligações.');
 if(new TextEncoder().encode(JSON.stringify(nodes)+JSON.stringify(links)).length>250000)throw new Error('O mapa atingiu o limite de texto e links. Reduza as anotações ou a quantidade de referências.');
 const values={...(tabState?packMindmapBoards(readMindmapBoards({nodes,links,main_title:tabState.main_title,boards:tabState.boards})):{nodes,links}),updated_at:new Date().toISOString()};
 if(!expectedRevision){
  const {data,error}=await client().from('campaign_dm_mindmaps')
   .insert({campaign_id:campaignId,owner_id:actor.id,...values})
   .select('campaign_id,owner_id,nodes,links,main_title,boards,updated_at').single();
  if(error?.code==='23505')throw new Error('O mapa mental foi criado em outra aba. Atualize antes de salvar.');
  return check({data,error});
 }
 const saved=check(await client().from('campaign_dm_mindmaps').update(values)
  .eq('campaign_id',campaignId).eq('owner_id',actor.id).eq('updated_at',expectedRevision)
  .select('campaign_id,owner_id,nodes,links,main_title,boards,updated_at').maybeSingle());
 if(!saved)throw new Error('O mapa mental mudou em outra aba. Copie suas anotações e atualize antes de salvar.');
 return saved;
}

export async function getDmPrivateNotes(campaignId){
 const actor=await user();
 const note=check(await client().from('campaign_dm_notes').select('campaign_id,owner_id,notes,updated_at')
  .eq('campaign_id',campaignId).maybeSingle());
 return note||{campaign_id:campaignId,owner_id:actor.id,notes:'',updated_at:null};
}
export async function saveDmPrivateNotes(campaignId,notes,expectedRevision=null){
 const actor=await user();
 const value=String(notes||'').slice(0,50000);
 const now=new Date().toISOString();
 if(!expectedRevision){
  const {data,error}=await client().from('campaign_dm_notes')
   .insert({campaign_id:campaignId,owner_id:actor.id,notes:value,updated_at:now})
   .select('campaign_id,owner_id,notes,updated_at').single();
  if(error?.code==='23505')throw new Error('As notas privadas foram criadas em outra aba. Atualize antes de salvar.');
  return check({data,error});
 }
 const saved=check(await client().from('campaign_dm_notes').update({notes:value,updated_at:now})
  .eq('campaign_id',campaignId).eq('owner_id',actor.id).eq('updated_at',expectedRevision)
  .select('campaign_id,owner_id,notes,updated_at').maybeSingle());
 if(!saved)throw new Error('Notas privadas alteradas em outra aba. Copie o conteúdo e atualize antes de salvar.');
 return saved;
}

export async function listCampaignContributions(campaignId,section){
 await user();return check(await client().from('campaign_contributions').select('id,author_id,title,body,created_at').eq('campaign_id',campaignId).eq('section',section).order('created_at',{ascending:false}).limit(100))||[];
}
export async function publishCampaignContribution(campaignId,section,title,body){
 const actor=await user();return check(await client().from('campaign_contributions').insert({campaign_id:campaignId,author_id:actor.id,section,title,body}).select('id,author_id,title,body,created_at').single());
}

export async function deleteJourneyMessage(campaignId,id){await user();const rows=check(await client().from('campaign_messages').delete().eq('id',id).eq('campaign_id',campaignId).select('id'));if(!rows?.length)throw Error('Sem permissão ou mensagem inexistente.');}

export async function deleteCampaignContribution(campaignId,id){await user();const rows=check(await client().from('campaign_contributions').delete().eq('id',id).eq('campaign_id',campaignId).select('id'));if(!rows?.length)throw Error('Sem permissão ou postagem inexistente.');}

export async function updateGroupDetails(id,form){await user();const https=v=>{if(!v)return '';const u=new URL(v);if(u.protocol!=='https:')throw Error('Use links HTTPS.');return u.href};return check(await client().from('groups').update({description:String(form.description||'').slice(0,2000),system:String(form.system||'').slice(0,70),discord_url:https(form.discord_url),whatsapp_url:https(form.whatsapp_url)}).eq('id',id).select('id').single())}
export async function listGroupSheets(id){await user();const rows=check(await client().from('pjlite_group_sheet_links').select('*').eq('group_id',id))||[];if(!rows.length)return [];const sheets=check(await client().from('sheets').select(SHEET_COLUMNS).in('id',rows.map(r=>r.sheet_id)))||[];return rows.map(r=>({...r,sheets:sheets.find(s=>s.id===r.sheet_id)}))}
export async function linkGroupSheet(id,sheetId){await user();return check(await client().from('pjlite_group_sheet_links').insert({group_id:id,sheet_id:sheetId}).select().single())}
export async function editGroupSheetAccess(id,sheetId,enabled){await user();return check(await client().from('pjlite_group_sheet_links').update({group_can_edit:!!enabled}).eq('group_id',id).eq('sheet_id',sheetId).select().single())}
export async function unlinkGroupSheet(id,sheetId){await user();return check(await client().from('pjlite_group_sheet_links').delete().eq('group_id',id).eq('sheet_id',sheetId).select())}
