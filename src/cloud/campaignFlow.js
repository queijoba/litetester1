import {initialCampaignCover} from './campaignExtras.js';
import {validShareToken} from './shareSnapshot.js';
// Only the navigation is derived here. Cloud permissions remain authoritative.
const sheet=['minha','Minha ficha'];
const library=['biblioteca','Materiais'];
const tables=['tabelas','Dados e tabelas'];
export function campaignSections(isDm,system){
 const op=system==='ordemParanormal';
 const extras=[
  ...(op?[['ordem-operacoes','Central OP']]:[]),
  ...(isDm&&system==='dnd5e'?[['oficina','Oficina de lojas e documentos']]:[]),
  ['anotacoes','Anotações'],['investigacao','Investigação'],['relatorios','Relatórios'],
  ...(isDm?[['mapamental','Mapa mental']]:[library,tables]),['resumo','Configurações']
 ];
 const table={id:'mesa',label:'Mesa',pages:[['fichas','Personagens'],['quests','Quests'],['jogadores','Jogadores']]};
 const fight={id:'luta',label:system==='guardioesLimbo'?'Roteiro':'Combate',pages:[['combate',system==='guardioesLimbo'?'Sonhos e desafios':'Iniciativa'],...(isDm?[['npcs','NPCs/Ameaças']]:[])]};
 const personal={id:'perfil',label:'Minha ficha',pages:[sheet]};
 const master={id:'mestre',label:'Mestre',pages:[['escudo','Escudo'],library,tables]};
 return [table,...(isDm?[fight,master]:[personal,fight]),
  {id:'conversa',label:'Chat',pages:[['chat','Chat']]},
  {id:'mais',label:'Mais',pages:[['mais','Mais'],...extras]}];
}
export function selectedSection(sections,page){
 return sections.find(group=>group.pages.some(([key])=>key===page))||sections[0];
}
export function allowedPage(sections,key){
 if(['quest','missoes','missao','missions'].includes(key))key='quests';
 return sections.some(group=>group.pages.some(([id])=>id===key))?key:'fichas';
}
const validId=s=>typeof s==='string'&&/^[a-z0-9_-]{1,96}$/i.test(s);
export function campaignPath(id,page){
 if(!validId(id))return '/campanhas';
 const query=new URLSearchParams({mesa:id});
 if(validId(page)&&page!=='fichas')query.set('secao',page);
 return '/campanhas?'+query;
}
export function campaignInvite(origin,code,id,previewToken=''){
 const url=new URL(validShareToken(previewToken)?'/compartilhar/campanha/'+previewToken:'/campanhas',origin);
 // A fragment keeps the invitation out of HTTP request paths and referrers.
 url.hash=new URLSearchParams({convite:code,mesa:id}).toString();
 return url.href;
}
export function readInvite(value,origin){
 let code=String(value||'').trim(),id='';
 if(!code)return null;
 if(/^https?:\/\//i.test(code)){
  let url;
  try{url=new URL(code)}catch{return null}
  if(url.origin!==origin||!(['/campanhas','/grupos'].includes(url.pathname.replace(/\/$/,''))||(/^\/compartilhar\/campanha\//.test(url.pathname)&&validShareToken(url.pathname.split('/').pop()))))return null;
  const params=new URLSearchParams(url.hash.slice(1));
  code=(params.get('convite')||'').trim();
  id=params.get('mesa')||'';
 }
 if(!/^[a-z0-9_-]{1,40}$/i.test(code))return null;
 return {code:code.toUpperCase(),id:validId(id)?id:''};
}
const inviteKey='pjlite:campaign-invite:v1';
export function pendingInvite(){
 if(typeof window==='undefined'||!/^\/campanhas\/?$/.test(window.location.pathname))return '';
 const url=window.location.href;
 if(readInvite(url,window.location.origin))return url;
 try{
  const cached=JSON.parse(sessionStorage.getItem(inviteKey));
  if(cached?.expires>Date.now()&&readInvite(cached.url,window.location.origin))return cached.url;
 }catch{}
 return '';
}
export function rememberInvite(url){
 try{
  if(url)sessionStorage.setItem(inviteKey,JSON.stringify({url,expires:Date.now()+30*60000}));
  else sessionStorage.removeItem(inviteKey);
 }catch{}
}
export function joinedCampaigns(result,groups,rows,invite){
 const joinedId=typeof result==='string'?result:result?.group_id||result?.id;
 const group=groups.find(g=>g.id===joinedId)||groups.find(g=>g.invite_code?.toUpperCase()===invite.code);
 if(!group)return {group:null,rows:[],target:null};
 const matches=rows.filter(c=>c.group_id===group.id);
 return {group,rows:matches,target:invite.id?matches.find(c=>c.id===invite.id)||null:matches.length===1?matches[0]:null};
}
// Keep a successfully created group on retry if activation or campaign creation fails.
export async function createAtTable({name,system,groupId,groups,retry,cover},api){
 const initialCover=initialCampaignCover(cover);
 const clean=name.trim();
 if(!clean)throw new Error('Dê um nome à campanha.');
 let selected=groupId;
 if(selected){
  if(!groups.some(g=>g.id===selected&&g.isOwner&&g.is_dm))throw new Error('Escolha um grupo de mestre disponível.');
 }else{
  const group=retry.current||await api.createGroup(Array.from(clean).slice(0,80).join(''));
  retry.current=group;
  if(!group.is_dm)await api.setGroupMaster(group.id,true);
  selected=group.id;
 }
 const created=await api.createJourney(selected,clean,system,initialCover);
 retry.current=null;
 return created;
}
