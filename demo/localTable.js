import {initialCampaignCover} from '../src/cloud/campaignExtras.js';
// Only synthetic records. The account client is excluded by the demo build.
import {player} from './navigation.js';
const key='pjlite:demo:table:v1';
const host='demo-mestre',hero='demo-jogador',friend='demo-aliada';
export const account=player?{id:hero,name:'Nina'}:{id:host,name:'Mestre'};
const members=[{userId:host,name:'Mestre'},{userId:hero,name:'Nina'},{userId:friend,name:'Caio'}];
const system='ordemParanormal';
const uid=()=>crypto.randomUUID();
const now=()=>new Date().toISOString();
const copy=x=>structuredClone(x);
function card(id,owner_id,name,classe,values,life,defesa,equipamentos,pericias,sheet_type='pc'){
 const [agi,forca,int,pre,vig]=values;
 return {id,owner_id,name,sheet_type,system,payload:{
  id,system,type:sheet_type,bio:{nome:name,classe},atributos:{agi,for:forca,int,pre,vig},
  status:{pvAtual:life[0],pvMax:life[1],defesa,iniciativa:agi+5,deslocamento:'9 m',
   ...(sheet_type==='pc'?{sanidadeAtual:15,sanidadeMax:20}:{})},equipamentos,pericias
 }};
}
function initial(){
 const sheets=[
  card('lina',hero,'Lina Torres','Especialista',[3,1,3,1,1],[15,18],16,['Gravador de fita','Lanterna','Caderno de campo'],['Investigação','Tecnologia','Percepção']),
  card('davi',friend,'Davi Vale','Ocultista',[1,1,3,3,1],[12,14],12,['Bússola','Fotografias antigas'],['Ocultismo','Vontade','Intuição']),
  card('ines',hero,'Inês Mar','Combatente',[2,3,1,1,2],[22,22],15,['Corda','Kit de primeiros socorros'],['Atletismo','Fortitude']),
  card('eco',host,'O Eco','Entidade da estação',[3,2,1,2,3],[30,30],15,[],['Imita o último som ouvido'],'ameaca'),
  card('zelador',host,'Orlando','Zelador aposentado',[1,1,2,2,1],[10,10],11,['Molho de chaves'],['Conhece os túneis'],'npc')
 ];
 const id='estacao';
 const group={id:'porto',name:'Equipe Farol',is_dm:true,owner_id:host,invite_code:'DEMO-FAROL',members};
 const opening='Uma estação de rádio abandonada voltou a transmitir. A voz no ar é de uma agente desaparecida há oito anos.';
 const scene='A equipe desceu à sala de transmissão. O gravador continua girando, mesmo sem energia.';
 const room={id,owner_id:host,group_id:group.id,name:'Frequência Fantasma',description:opening,system,notes:scene,
  board:{round:1,encounter:scene,combatScene:{mode:'retro',title:'Frequência Fantasma',round:1,cols:12,rows:8,grid:'square',scale:1.5,activeId:'a',tokens:[{id:'a',sheetId:'lina',name:'Lina Torres',side:'ally',initiative:17,x:2,y:2},{id:'b',sheetId:'eco',name:'O Eco',side:'enemy',initiative:13,x:9,y:3,hp:{current:30,max:30}},{id:'c',sheetId:'davi',name:'Davi Vale',side:'ally',initiative:9,x:2,y:4}],log:[{id:'opening',round:1,text:'O Eco surgiu na sala de transmissão.'}]},initiative:[{id:'a',name:'Lina Torres',score:17},{id:'b',name:'O Eco',score:13},{id:'c',name:'Davi Vale',score:9}],
   cases:[{id:'caso',title:'A fita 07',summary:opening,goal:'Descobrir a origem do sinal.',questions:'Quem ligou o transmissor?',status:'Em andamento'}],
   reports:[{id:'r1',title:'Primeiro contato',team:'Equipe Farol',participants:'Lina e Davi',clues:'Fita 07',summary:scene,losses:''}],
   tables:[{id:'sons',name:'Ruídos no corredor',entries:['Três batidas na parede','Uma chamada pelo seu nome','Um rádio fora de sintonia','Passos que param junto à porta']}]},
  created_at:now(),updated_at:now()};
 const messages=['A transmissão voltou. Vocês também estão ouvindo?','Achei uma fita com a data de amanhã.','[PJLite • Central OP] Fita 07\nNa etiqueta, alguém escreveu “não volte sozinho”.'].map((body,i)=>({
  id:'recado'+i,author_id:i===1?hero:host,campaign_id:id,body,kind:'text',created_at:new Date(Date.now()-60000*(3-i)).toISOString()
 }));
 return {groups:[group],rooms:[room],sheets,links:['lina','davi','eco'].map(sheet_id=>({campaign_id:id,sheet_id,dm_can_edit:false})),
  messages,files:[],secrets:[{id,notes:'A voz responde com oito segundos de atraso. O sinal vem do túnel sob a estação.'}],
  maps:[{id,nodes:[{id:'f',type:'pista',title:'Fita 07',note:'Gravada amanhã',x:8,y:18},{id:'s',type:'local',title:'Estação',note:'A porta está aberta',x:49,y:55}],links:[{id:'a',from:'f',to:'s'}]}]};
}
function seedDragonbane(db){
 if(db.adventureDemoSeeded)return db;
 const id='castelo-demo',sys='dragonbane',group={id:'db-expedicao',name:'Expedição Dragonbane',is_dm:true,owner_id:host,invite_code:'DEMO-CASTELO',members};
 const build=(id,owner_id,name,type,bio,status,extra)=>({id,owner_id,name,sheet_type:type,system:sys,payload:{id,system:sys,type,nome:name,bio:{nome:name,...bio},status,...extra}});
 const sample=[
  build('db-heroi',hero,'Nina, exploradora','pc',{profissao:'Caçadora'},{pv:{atual:12,max:12},pd:{atual:10,max:10}},{atributos:{for:12,con:12,agl:14,int:11,von:10,car:10},pericias:[{nome:'Percepção',valor:14},{nome:'Furtividade',valor:12}],equipamentos:['Corda','Tocha']}),
  build('db-viajante',host,'Viajante da estrada','pnj',{profissao:'Mercador'},{pv:{atual:9,max:9},pd:{atual:10,max:10}},{categoria:'NPC',movimento:'10',armaduraTipica:{nome:'Sem armadura',valor:'0'},armas:[{nome:'Bastão',pericia:9,dano:'D8'}],pericias:[{nome:'Persuasão',valor:12},{nome:'Percepção',valor:10}],notas:'NPC original de demonstração. Pode trocar informações por ajuda.'}),
  build('db-sentinela',host,'Sentinela de bronze','ameaca',{classe:'Construto'},{pv:{atual:18,max:18}},{ferocidade:1,movimento:'8',armadura:'2',categoria:'Monstro',ataques:[{descricao:'1–2: Golpe de braço · 2D6 contundente.'},{descricao:'3–4: Empurrão · teste de AGL para evitar cair.'},{descricao:'5–6: Pausa defensiva · não ataca neste turno.'}],notas:'Ameaça original de demonstração, não é um encontro oficial do livro.'})
 ];
 db.groups.push(group);db.rooms.push({id,owner_id:host,group_id:group.id,name:'Castelo — teste de aventura',description:'Dragonbane · preparação de aventura e exemplo de roteiro privado.',system:sys,board:{round:1,initiative:[]},created_at:now(),updated_at:now()});
 db.sheets.push(...sample);
 db.links.push(...sample.map(s=>({campaign_id:id,sheet_id:s.id,dm_can_edit:false})));
 db.adventureDemoSeeded=true;
 return db;
}
function restore(){
 try{const db=JSON.parse(sessionStorage.getItem(key));if(Array.isArray(db?.rooms)&&db.rooms.length)return db}catch{}
 return initial();
}
const db=seedDragonbane(restore());
persist();
function persist(){
 try{sessionStorage.setItem(key,JSON.stringify(db))}catch{}
}
export function resetDemo(){
 try{sessionStorage.removeItem(key);for(const k of Object.keys(sessionStorage)){if(k.startsWith('pjlite:demo:adventure:v1:'))sessionStorage.removeItem(k)}}catch{}
 try{
  for(const k of Object.keys(localStorage)){
   if(k.startsWith('pjlite:tools:demo-mestre:')||k.startsWith('pjlite:op-case:v1:demo-mestre:'))localStorage.removeItem(k);
  }
 }catch{}
}
export function getGroups(){
 return copy(db.groups.map(g=>({...g,isOwner:g.owner_id===account.id})));
}
export const firstRoom=()=>db.rooms[0]?.id;
export const listJourneys=async()=>copy(db.rooms);
export async function createGroup(name){
 const id=uid(),group={id,name,owner_id:account.id,is_dm:true,members,invite_code:'DEMO-'+id.slice(0,6).toUpperCase()};
 db.groups.push(group);persist();return copy(group);
}
export async function setGroupMaster(id,flag){
 db.groups.find(g=>g.id===id).is_dm=flag;persist();
}
export async function joinGroupByCode(code){
 const group=db.groups.find(g=>g.invite_code===code);
 if(!group)throw new Error('Use DEMO-FAROL ou um convite gerado nesta demonstração.');
 return copy(group);
}
export async function createJourney(group_id,name,system,cover={}){
 const room={id:uid(),group_id,name,system,owner_id:account.id,board:{round:1,initiative:[],...initialCampaignCover(cover)},created_at:now(),updated_at:now()};
 db.rooms.unshift(room);persist();return copy(room);
}
export async function saveJourney(room,patch){
 const saved=db.rooms.find(r=>r.id===room.id&&r.owner_id===account.id);
 if(!saved)throw new Error('Somente o mestre desta campanha pode salvar.');
 Object.assign(saved,copy(patch),{updated_at:now()});persist();return copy(saved);
}
export async function deleteJourney(id){
 const item=db.rooms.find(r=>r.id===id&&r.owner_id===account.id);
 if(!item)throw new Error('Apenas o mestre pode excluir.');
 db.rooms=db.rooms.filter(r=>r.id!==id);
 for(const k of ['links','files','messages'])db[k]=db[k].filter(r=>r.campaign_id!==id);
 persist();return copy(item);
}
export async function listJourneyMessages(id,{before,limit=100}={}){
 return copy(db.messages.filter(m=>m.campaign_id===id&&(!before||m.created_at<before.created_at)).slice(-limit));
}
export async function sendJourneyMessage(id,kind,body,url=''){
 const m={id:uid(),author_id:account.id,campaign_id:id,kind,body,displayUrl:url,url,created_at:now()};
 db.messages.push(m);persist();return copy(m);
}
const isOwner=id=>db.rooms.some(r=>r.id===id&&r.owner_id===account.id);
export const listJourneyResources=async id=>copy(db.files.filter(f=>f.campaign_id===id&&(f.visible_to_players||isOwner(id))));
export async function addJourneyResource(id,title,kind,url,options={}){
 if(!isOwner(id)||!/^https:\/\//i.test(url))throw new Error('Use um link HTTPS válido.');
 db.files.push({id:uid(),campaign_id:id,title,kind,url,displayUrl:url,visible_to_players:true,...options});persist();
}
export async function removeJourneyResource(id){db.files=db.files.filter(f=>f.id!==id);persist()}
export async function setJourneyResourceVisibility(id,value){db.files.find(f=>f.id===id).visible_to_players=value;persist()}
export async function uploadJourneyMedia(){throw new Error('Arquivos ficam desativados neste teste. Você pode usar um link HTTPS.')}
export async function pushSheets(){throw new Error('Esta mesa usa apenas as fichas de exemplo.')}
export const getMyCloudSheets=async()=>copy(db.sheets.filter(s=>s.owner_id===account.id));
function linked(id,pc){
 return copy(db.links.filter(r=>r.campaign_id===id).map(row=>{
  const sheet=db.sheets.find(s=>s.id===row.sheet_id);
  return {...row,owner_id:sheet.owner_id,sheets:sheet};
 }).filter(row=>(row.sheets.sheet_type==='pc')===pc));
}
export const listJourneySheets=async id=>linked(id,true);
export const listJourneyDmSheets=async id=>isOwner(id)?linked(id,false):[];
export async function linkMySheet(campaign_id,sheet_id){
 if(!db.sheets.some(s=>s.id===sheet_id&&s.owner_id===account.id))throw new Error('Selecione uma ficha sua.');
 if(!db.links.some(r=>r.campaign_id===campaign_id&&r.sheet_id===sheet_id))db.links.push({campaign_id,sheet_id,dm_can_edit:false});
 persist();
}
export const linkDmSheet=linkMySheet;
export async function importAdventureModel(campaign_id,model){
 if(!isOwner(campaign_id)||!db.rooms.some(r=>r.id===campaign_id&&r.system==='dragonbane')||model?.system!=='dragonbane'||!['pnj','ameaca'].includes(model.type))throw Error('Modelo indisponível nesta campanha.');
 const id=uid(),name=String(model.nome||'Ficha de exemplo').slice(0,120),payload={...copy(model),id,nome:name,bio:{...(model.bio||{}),nome:name}};
 db.sheets.push({id,owner_id:account.id,name,system:'dragonbane',sheet_type:model.type,payload});
 db.links.push({campaign_id,sheet_id:id,dm_can_edit:false});persist();return id;
}
export async function unlinkMySheet(id,sid){
 db.links=db.links.filter(r=>r.campaign_id!==id||r.sheet_id!==sid);persist();
}
export const unlinkDmSheet=unlinkMySheet;
export async function setMasterSheetEdit(id,sid,value){
 db.links.find(r=>r.campaign_id===id&&r.sheet_id===sid).group_can_edit=value;persist();
}
export async function saveJourneySheet(id,payload){
 const sheet=db.sheets.find(s=>s.id===id);
 sheet.name=payload.bio?.nome||payload.nome||sheet.name;sheet.payload=copy(payload);sheet.updated_at=now();sheet.client_updated_at=sheet.updated_at;persist();return copy(sheet);
}
function writeEntry(rows,id,fields){
 const entry={id,...copy(fields),updated_at:now()};
 const at=rows.findIndex(r=>r.id===id);
 if(at===-1)rows.push(entry);else rows[at]=entry;
 persist();return copy(entry);
}
export const getDmMindmap=async id=>copy(db.maps.find(m=>m.id===id)||{nodes:[],links:[]});
export const saveDmMindmap=async (id,nodes,links,_revision,tabState=null)=>writeEntry(db.maps,id,{nodes,links,...(tabState?{main_title:tabState.main_title,boards:tabState.boards}:{})});
// A demonstração não envia arquivos para a nuvem; referências HTTPS continuam disponíveis.
export async function uploadDmMindmapImage(){throw new Error('O envio de arquivos está disponível na campanha conectada. Nesta demonstração, use o endereço HTTPS direto de uma imagem.')}
export const getDmMindmapImageUrls=async()=>({});
export const removeDmMindmapImages=async()=>{};
export const getDmPrivateNotes=async id=>copy(db.secrets.find(s=>s.id===id)||{notes:''});
export const saveDmPrivateNotes=async (id,notes)=>writeEntry(db.secrets,id,{notes});

export async function listCampaignContributions(campaignId,section){return copy((db.contributions||[]).filter(row=>row.campaign_id===campaignId&&row.section===section).slice().reverse().slice(0,100))}
export async function publishCampaignContribution(campaignId,section,title,body){if(!db.rooms.some(room=>room.id===campaignId))throw new Error('Campanha indisponível.');const row={id:uid(),campaign_id:campaignId,section,author_id:account.id,title,body,created_at:now()};(db.contributions??=[]).push(row);persist();return copy(row)}

// The demo remains isolated: never use a real cloud session or client.
export const supabase=null;
export const getSession=async()=>null;
export async function deleteJourneyMessage(campaignId,id){const item=db.messages.find(m=>m.id===id&&m.campaign_id===campaignId);if(!item||(!isOwner(campaignId)&&item.author_id!==account.id))throw Error('Sem permissão.');db.messages=db.messages.filter(m=>m.id!==id);persist()}
export async function deleteCampaignContribution(campaignId,id){const item=(db.contributions||[]).find(m=>m.id===id&&m.campaign_id===campaignId);if(!item||(!isOwner(campaignId)&&item.author_id!==account.id))throw Error('Sem permissão.');db.contributions=db.contributions.filter(m=>m.id!==id);persist()}

export const listGroupSheets=async()=>[];export const updateGroupDetails=async()=>{throw Error('Disponível apenas na Conta Lite')};export const linkGroupSheet=updateGroupDetails,editGroupSheetAccess=updateGroupDetails,unlinkGroupSheet=updateGroupDetails;
