import * as React from 'react';
import {SheetQuickView,CharacterPortrait,CharacterMiniSheet} from './SheetQuickView.jsx';
import {getJourneySheetSummary} from './journeySheetSummary.js';
import {safeSheetImage} from './sheetVisual.js';
const withLinkedTokenImages=(board,rows)=>{if(!board?.combatScene?.tokens)return board;const map=new Map(rows.filter(r=>r.sheets).map(r=>[r.sheet_id,getJourneySheetSummary(r)]));return {...board,combatScene:{...board.combatScene,tokens:board.combatScene.tokens.map(t=>{const s=map.get(t.sheetId);return s?{...t,image:'',sharedImage:safeSheetImage(s.token||s.portrait,120000),tokenShape:s.tokenShape,tokenFrame:s.tokenFrame,tokenScale:s.tokenScale}:t})}}};
import {navigateLite} from '../appRoutes.js';
import {allowedPage,campaignPath,campaignSections,createAtTable,joinedCampaigns,readInvite} from './campaignFlow.js';
import {CampaignControls,InviteActions,RoomIcon} from './CampaignControls.jsx';
import {setGroupMaster} from './jornadasCloud.js';
import {createGroup,pushSheets} from './supabaseCloud.js';
import {
 listJourneys,createJourney,saveJourney,deleteJourney,listJourneyMessages,sendJourneyMessage,deleteJourneyMessage,
 listJourneyResources,addJourneyResource,removeJourneyResource,uploadJourneyMedia,
 getMyCloudSheets,listJourneySheets,linkMySheet,setMasterSheetEdit,editGroupSheetAccess,unlinkMySheet,saveJourneySheet,
 listJourneyDmSheets,linkDmSheet,unlinkDmSheet
} from './jornadasCloud.js';
import './jornadas.css';
import {SocialIdentity} from './GroupRoom.jsx';
import PublicPlayerCard from './PublicPlayerCard.jsx';
import {CampaignLibrary,CampaignMindmap,CampaignRecords,CampaignNotes,CampaignContributions,CampaignShield,CampaignSectionBoundary} from './CampaignWorkspace.jsx';
import AdventurePanel from './adventures/AdventurePanel.jsx';
import OrdemCampaign from './ordemCampaign/OrdemCampaign.jsx';
import CombatArena from './CombatArena.jsx';
import {CampaignCoverArt,CampaignRoomBanner,CampaignBannerEditor,CampaignQuests} from './CampaignExtras.jsx';

const systemLabel={cyberpunkRed:'Cyberpunk RED',dragonbane:'Dragonbane',dnd5e:'D&D 5.5e',fabula:'Fábula Última',ordemParanormal:'Ordem Paranormal',skyfall:'Skyfall',somdas6:'O Som das Seis','3det':'3D&T Victory',rotaZero:'Rota Zero'};
const cleanBoard=v=>({round:1,initiative:[],encounter:'',...(v&&typeof v==='object'&&!Array.isArray(v)?v:{})});
const validHttp=value=>{try{return new URL(value).protocol==='https:'}catch{return false}};
const sheetName=s=>s?.name||s?.payload?.bio?.nome||s?.payload?.nome||'Ficha sem nome';
const previewField=(p,k)=>p?.status?.[k]??p?.[k]??'';
const mergeChatMessages=(previous,incoming,campaignId,latest=false)=>{
 const byId=new Map();
 for(const item of [...(latest?(incoming.length>=100?previous.filter(p=>p.created_at<incoming[0].created_at):[]):previous),...incoming])if(item?.campaign_id===campaignId)byId.set(item.id,item);
 return [...byId.values()].sort((a,b)=>a.created_at.localeCompare(b.created_at)||a.id.localeCompare(b.id));
};
const levels={cyberpunkRed:'Iniciativa: REF + 1d10. Acompanhe PV, SP, ferimentos, munição e Humanidade; consulte o manual para efeitos especiais.',fabula:'Crise = metade do PV máximo; pontos de Fabula/Ultima dependem da criatura.',dragonbane:'Ferocidade indica quantas ações do monstro ocorrem por rodada. Na tabela de ataques, role 1d6.',dnd5e:'A iniciativa determina a ordem dos turnos; cada rodada reúne os turnos de todos os participantes.',ordemParanormal:'Compare Defesa e os testes de ataque; acompanhe PV e condições.',skyfall:'Acompanhe os recursos do personagem e efeitos narrativos da Sombra.',somdas6:'Acompanhe a iniciativa, a munição e as ações do turno.','3det':'Calcule FA e FD de acordo com o sistema; acompanhe PV, PM e PA.'};
export default function JornadasPanel({account,groups,onRefreshGroups,onJoin,inviteUrl,clearInvite,night,localPreview=null}){
 const [journeys,setJourneys]=React.useState([]),[loading,setLoading]=React.useState(true);
 const [route,setRoute]=React.useState(()=>window.location.search);
 const params=new URLSearchParams(route);
 const active=params.get('mesa')||'';
 const [panel,setPanel]=React.useState(inviteUrl?'join':'');
 const [invitation,setInvitation]=React.useState(inviteUrl||'');
 const [groupFilter,setGroupFilter]=React.useState('');
 const [sheetsLoading,setSheetsLoading]=React.useState(false);
 const retryGroup=React.useRef(null),loadId=React.useRef(0);
 const anchor=React.useRef(null);
 React.useEffect(()=>{
  const sync=()=>setRoute(window.location.search);
  window.addEventListener('popstate',sync);window.addEventListener('pjlite:navigate',sync);
  return ()=>{window.removeEventListener('popstate',sync);window.removeEventListener('pjlite:navigate',sync)};
 },[]);
 React.useEffect(()=>{if(inviteUrl){setInvitation(inviteUrl);setPanel('join');if(active)navigateLite('/campanhas',{replace:true})}},[inviteUrl]);
 const enter=(id,page='fichas')=>{setStatus('');setPanel('');clearInvite();setInvitation('');navigateLite(campaignPath(id,page))};
 const leave=()=>{setStatus('');setGroupFilter('');navigateLite('/campanhas',{replace:true})};

 const [campaignName,setCampaignName]=React.useState(''),[groupId,setGroupId]=React.useState(''),[system,setSystem]=React.useState(''),[busy,setBusy]=React.useState(false);
 const [newCover,setNewCover]=React.useState({}),[coverLoading,setCoverLoading]=React.useState(false);
 const [draft,setDraft]=React.useState(null),[messages,setMessages]=React.useState([]),[resources,setResources]=React.useState([]),[links,setLinks]=React.useState([]),[dmLinks,setDmLinks]=React.useState([]),[mySheets,setMySheets]=React.useState([]);
 const [message,setMessage]=React.useState(''),[messageKind,setMessageKind]=React.useState('text'),[messageUrl,setMessageUrl]=React.useState('');
 const [resourceTitle,setResourceTitle]=React.useState(''),[resourceKind,setResourceKind]=React.useState('map'),[resourceUrl,setResourceUrl]=React.useState('');
 const [chatFile,setChatFile]=React.useState(null),[resourceFile,setResourceFile]=React.useState(null);
 const [editSheet,setEditSheet]=React.useState(null),[sheetDraft,setSheetDraft]=React.useState('');
 const [playerCard,setPlayerCard]=React.useState(null);
 const [previewSheet,setPreviewSheet]=React.useState(null),[sheetError,setSheetError]=React.useState('');
 const [initiativeName,setInitiativeName]=React.useState(''),[initiativeScore,setInitiativeScore]=React.useState(''),[status,setStatus]=React.useState('');
 const [tableTitle,setTableTitle]=React.useState(''),[tableEntries,setTableEntries]=React.useState(''),[rollResult,setRollResult]=React.useState('');
 const [activeResource,setActiveResource]=React.useState('');
 const [hasOlderMessages,setHasOlderMessages]=React.useState(false);
 const [deleteTarget,setDeleteTarget]=React.useState(null),[deleteName,setDeleteName]=React.useState('');
 const activeCampaignRef=React.useRef(active);activeCampaignRef.current=active;
 const current=journeys.find(c=>c.id===active);
 const group=groups.find(g=>g.id===current?.group_id);
 const members=Array.isArray(group?.members)?group.members:[];
 const ownerId=group?.owner_id;
 const memberName=id=>id===account?.id
   ? (account?.name||'Você')
   : (members.find(m=>m.userId===id)?.name||'Jogador');
 const isDm=!!current&&current.owner_id===account?.id&&!!group?.is_dm;
 const dmGroups=groups.filter(g=>g.isOwner&&g.is_dm);
 const [adventureMapId,setAdventureMapId]=React.useState('');
 const sections=campaignSections(isDm,current?.system,!!localPreview?.importAdventureModel);
 const tab=allowedPage(sections,params.get('secao')||'fichas');
 const setTab=key=>{
  setPlayerCard(null);setPreviewSheet(null);setEditSheet(null);setStatus('');
  navigateLite(campaignPath(active,allowedPage(sections,key)),{replace:true});
  requestAnimationFrame(()=>anchor.current?.scrollIntoView({block:'start'}));
 };
 const myLinks=links.filter(row=>row.owner_id===account.id);
 const shownSheets=tab==='minha'?myLinks:links;
 const visibleJourneys=groupFilter?journeys.filter(c=>c.group_id===groupFilter):journeys;
 const pending=readInvite(invitation,window.location.origin);

 const playerSheets=mySheets.filter(s=>s.sheet_type==='pc');
 const dmSheets=mySheets.filter(s=>s.sheet_type!=='pc');
 const notify=text=>setStatus(text);
 const load=React.useCallback(async()=>{
  const seq=++loadId.current;
  try{
   const rows=await listJourneys();
   if(seq===loadId.current)setJourneys(rows);
   return rows;
  }finally{if(seq===loadId.current)setLoading(false)}
 },[account?.id]);
 React.useEffect(()=>{load().catch(()=>setStatus('Não foi possível carregar as campanhas. Tente atualizar.'))},[load]);
 React.useEffect(()=>{
  setPlayerCard(null);setPreviewSheet(null);setEditSheet(null);setMessages([]);setHasOlderMessages(false);
  setMessage('');setMessageUrl('');setChatFile(null);setMessageKind('text');setRollResult('');
  setInitiativeName('');setInitiativeScore('');setTableTitle('');setTableEntries('');
  setResources([]);setResourceFile(null);setActiveResource('');
  if(!current){setDraft(null);return;}
  setDraft({...current,board:cleanBoard(current.board)});
 },[current?.id]);
 const refresh=async()=>{if(!current)return;
  // Chat ou PDF indisponível não pode impedir a lista de fichas de carregar.
  const results=await Promise.allSettled([
   listJourneyMessages(current.id),listJourneyResources(current.id),
   listJourneySheets(current.id),getMyCloudSheets(),
   isDm?listJourneyDmSheets(current.id):Promise.resolve([])
  ]);
  if(activeCampaignRef.current!==current.id)return results;
  const setters=[null,setResources,setLinks,setMySheets,setDmLinks];
  results.forEach((result,index)=>{
   if(result.status==='fulfilled'){
    if(index===0){
     const recent=result.value||[];
     setMessages(prev=>mergeChatMessages(prev,recent,current.id,true));
     if(!messages.length)setHasOlderMessages(recent.length>=100);
    }else setters[index](result.value||[]);
   }else console.error('Jornadas: carregar '+['chat','biblioteca','personagens','minhas fichas','NPCs/ameaças'][index],result.reason);
  });
  const problems=[];
  if(results[2].status==='rejected')problems.push('fichas vinculadas: '+(results[2].reason?.message||'falha ao consultar'));
  if(results[3].status==='rejected')problems.push('minhas fichas na nuvem: '+(results[3].reason?.message||'falha ao consultar'));
  if(results[4].status==='rejected')problems.push('NPCs/ameaças: '+(results[4].reason?.message||'falha ao consultar'));
  setSheetError(problems.length?'Erro ao carregar '+problems.join(' / '):'');
  return results;
 };
 const refreshRoom=()=>run(async()=>{
  const [results,refreshed]=await Promise.all([refresh(),onRefreshGroups?.()]);
  const failed=results.map((r,index)=>r.status==='rejected'?['chat','biblioteca','fichas vinculadas','minhas fichas','NPCs/ameaças'][index]:null).filter(Boolean);
  if(!refreshed)failed.push('grupos');
  if(failed.length)throw new Error('Atualização parcial: falha em '+failed.join(', ')+'. Tente novamente.');
 },'Campanha e fichas atualizadas.');
 React.useEffect(()=>{
  if(!current)return;
  let live=true;
  setSheetsLoading(true);setSheetError('');setLinks([]);setDmLinks([]);setMySheets([]);
  refresh().catch(error=>{if(live)setSheetError(error?.message||'Falha de conexão com a nuvem.')})
   .finally(()=>{if(live)setSheetsLoading(false)});
  return ()=>{live=false};
 },[current?.id,isDm]);
 React.useEffect(()=>{
  if(!current)return;
  const timer=setInterval(()=>{
   if(['fichas','minha','jogadores','combate','escudo'].includes(tab)){listJourneySheets(current.id).then(rows=>{if(activeCampaignRef.current!==current.id)return;setLinks(rows);setPreviewSheet(prev=>prev?(rows.find(row=>row.sheet_id===prev.sheet_id)||(prev.sheets?.sheet_type!=='pc'?prev:null)):null)}).catch(()=>{});}
   if(tab==='chat')listJourneyMessages(current.id).then(rows=>{
    if(activeCampaignRef.current!==current.id)return;
    setMessages(prev=>mergeChatMessages(prev,rows,current.id,true));
   }).catch(()=>{});
   // Qualquer mudança da campanha deve chegar aos jogadores, não apenas combate.
   if(!isDm)listJourneys().then(rows=>{
    const latest=rows.find(c=>c.id===current.id);
    if(activeCampaignRef.current!==current.id)return;
    if(latest){setDraft({...latest,board:cleanBoard(latest.board)});
     setJourneys(prev=>prev.map(entry=>entry.id===latest.id?latest:entry));}
   }).catch(()=>{});
  },12000);
  return()=>clearInterval(timer);
 },[current?.id,tab,isDm]);
 const run=async(action,success)=>{if(busy)return;setStatus('');setBusy(true);try{const result=await action();if(success)notify(success);return result;}catch(error){console.error('Jornadas',error);notify(error?.message||'Não foi possível concluir a operação.')}finally{setBusy(false)}};
 const newCampaign=()=>{if(coverLoading)return;return run(async()=>{
  if(!system)throw new Error('Escolha o sistema da campanha.');
  const created=await createAtTable({name:campaignName,groupId,system,groups,retry:retryGroup,cover:newCover},
   {createGroup,setGroupMaster,createJourney});
  ++loadId.current;
  setLoading(false);setJourneys(rows=>[created,...rows.filter(c=>c.id!==created.id)]);
  setCampaignName('');setSystem('');setGroupId('');setNewCover({});retryGroup.current=null;
  if(!groupId){
   const updated=await onRefreshGroups();
   if(!updated?.some(g=>g.id===created.group_id)){
    setPanel('');throw new Error('Campanha criada. Atualize os grupos antes de abrir a mesa.');
   }
  }
  enter(created.id);
 },'Campanha criada. Use Convidar para compartilhar a mesa.');};
 const joinCampaign=()=>run(async()=>{
  if(!pending)throw new Error('Confira o código ou cole o link completo deste PJLite.');
  const existing=groups.find(g=>g.invite_code?.toUpperCase()===pending.code);
  const result=existing||await onJoin(pending.code);
  const [updated,rows]=await Promise.all([onRefreshGroups(),load()]);
  if(!updated)throw new Error('Entrada registrada. Atualize os grupos para continuar.');
  const match=joinedCampaigns(result,updated,rows,pending);
  setInvitation('');clearInvite();setPanel('');
  if(match.target){
   enter(match.target.id,match.target.owner_id===account.id?'fichas':'minha');
   notify('Você entrou no grupo. Escolha sua ficha ou continue sem vincular.');
  }else{
   setGroupFilter(match.group?.id||'');
   notify(!match.group?'Grupo atualizado. Escolha a campanha na lista.':!match.rows.length?
    'Você entrou no grupo. O mestre ainda não criou uma campanha.':'Escolha a campanha deste grupo para vincular sua ficha.');
  }
 });
 const save=()=>{if(coverLoading)return;return run(async()=>{
  const next=await saveJourney(draft,{name:draft.name,system:draft.system,description:draft.description,notes:draft.notes,board:withLinkedTokenImages(draft.board,[...links,...dmLinks])});
  setJourneys(old=>old.map(c=>c.id===next.id?next:c));if(activeCampaignRef.current===next.id)setDraft({...next,board:cleanBoard(next.board)});
 },'Anotações e mesa salvas para o grupo.');};
 const requestDelete=campaign=>{
  if(busy||!campaign||campaign.owner_id!==account?.id||
     !groups.some(g=>g.id===campaign.group_id&&g.isOwner&&g.is_dm))return;
  setDeleteName('');setDeleteTarget({id:campaign.id,name:campaign.name,owner_id:campaign.owner_id});
 };
 const cancelDelete=()=>{if(busy)return;setDeleteTarget(null);setDeleteName('')};
 const confirmDelete=()=>{
  if(busy||!deleteTarget||deleteName!==deleteTarget.name||deleteTarget.owner_id!==account?.id)return;
  const campaignId=deleteTarget.id;
  return run(async()=>{
   const deleted=await deleteJourney(campaignId);
   setJourneys(previous=>previous.filter(c=>c.id!==deleted.id));
   if(active===deleted.id){
    leave();setDraft(null);setPreviewSheet(null);setEditSheet(null);
    setLinks([]);setDmLinks([]);setMessages([]);setResources([]);
   }
   setDeleteTarget(null);setDeleteName('');
   await load();
  },'Campanha excluída. Suas fichas originais foram preservadas.');
 };
 const setBoard=patch=>setDraft(x=>({...x,board:{...cleanBoard(x.board),...patch}}));
 const addInitiative=()=>{const name=initiativeName.trim();if(!name)return;setBoard({initiative:[...(draft.board.initiative||[]),{id:Date.now().toString(36),name,score:Number(initiativeScore)||0}].sort((a,b)=>b.score-a.score)});setInitiativeName('');setInitiativeScore('')};
 const loadOlderMessages=()=>run(async()=>{
  if(!current||!messages.length)return;
  const older=await listJourneyMessages(current.id,{before:messages[0],limit:100});
  if(activeCampaignRef.current!==current.id)return;
  setMessages(prev=>mergeChatMessages(prev,older,current.id));
  setHasOlderMessages(older.length===100);
 },'Histórico anterior carregado.');
 const post=()=>run(async()=>{
  const media=chatFile?await uploadJourneyMedia(current.id,chatFile):'';
  const kind=chatFile?(chatFile.type.startsWith('image/')?'image':chatFile.type.startsWith('video/')?'video':'link'):messageKind;
  await sendJourneyMessage(current.id,kind,message,media||messageUrl);
  setMessage('');setMessageUrl('');setChatFile(null);await refresh();
 },'Mensagem enviada.');
 const addResource=()=>run(async()=>{
  const media=resourceFile?await uploadJourneyMedia(current.id,resourceFile):'';
  const kind=resourceFile?(resourceFile.type==='application/pdf'?'pdf':resourceFile.type.startsWith('image/')?'image':'video'):resourceKind;
  await addJourneyResource(current.id,resourceTitle||resourceFile?.name||'',kind,media||resourceUrl);
  setResourceTitle('');setResourceUrl('');setResourceFile(null);await refresh();
 },'Material incluído na campanha.');
 const addLinkFrom=id=>{if(!localPreview&&!confirm('Ao vincular esta ficha, o mestre terá permissão para editá-la. Continuar?'))return;return run(async()=>{
  if(!current?.id||!id)throw new Error('Selecione uma ficha sincronizada.');
  await linkMySheet(current.id,id);
  // Só declarar sucesso quando a ficha estiver realmente visível na campanha.
  const confirmed=await listJourneySheets(current.id);
  if(!confirmed.some(row=>row.sheet_id===id))throw new Error('Não foi possível confirmar o vínculo na nuvem. Verifique sua conta e tente atualizar a sala.');
  if(activeCampaignRef.current!==current.id)return;
  setLinks(confirmed);setSheetError('');
  await refresh();
 },'Ficha vinculada e disponível na campanha.');};
 const addDmLink=id=>run(async()=>{
  if(!isDm||!current?.id||!id)throw new Error('Abra sua campanha como mestre e escolha uma ameaça ou NPC sincronizado.');
  await linkDmSheet(current.id,id);
  const confirmed=await listJourneyDmSheets(current.id);
  if(!confirmed.some(row=>row.sheet_id===id&&row.sheets))throw new Error('O NPC foi enviado, mas não foi possível confirmar a ficha. Atualize a sala.');
  if(activeCampaignRef.current!==current.id)return;
  setDmLinks(confirmed);await refresh();return id;
 },'NPC ou ameaça adicionado à área privada do mestre.');
 const importAdventureModel=model=>run(async()=>{
  if(!isDm||!localPreview?.importAdventureModel||current.system!=='dragonbane')throw Error('Disponível apenas na demonstração Dragonbane.');
  const id=await localPreview.importAdventureModel(current.id,model);
  const confirmed=await listJourneyDmSheets(current.id);
  if(!confirmed.some(r=>r.sheet_id===id))throw Error('Não foi possível confirmar a ficha.');
  await refresh();return id;
 },'Cópia criada e vinculada à campanha.');
 const removeDmLink=id=>run(async()=>{
  if(!isDm)throw new Error('Área exclusiva do mestre.');
  await unlinkDmSheet(current.id,id);setPreviewSheet(null);await refresh();
 },'NPC ou ameaça removido da campanha. Sua ficha original foi preservada.');
 const syncLocal=()=>run(async()=>{
  if(localPreview)return;
  const read=(key)=>{try{const rows=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(rows)?rows.filter(x=>x&&typeof x==='object'&&x.id):[]}catch{return []}};
  const chars=read('dragonbane_saved_characters');
  const threats=read('dragonbane_saved_threats');
  if(!chars.length&&!threats.length)throw new Error('Não há fichas salvas neste dispositivo. Crie ou importe uma ficha na Home primeiro.');
  await pushSheets(chars,threats);
  await refresh();
 },'Fichas deste dispositivo enviadas à Conta Lite. Escolha quais vincular à campanha.');
 const openSheet=row=>{setEditSheet(null);setPreviewSheet(row)};
 const openNativeEditor=row=>{
  if(!row?.sheet_id||!current?.id)return;
  if(localPreview){setPreviewSheet(null);localPreview.edit(row);return}
  const params=new URLSearchParams({editSheet:row.sheet_id,campaignId:current.id});
  params.set('secao',tab);
  window.location.assign('/?'+params.toString());
 };
 const unlinkOwnSheet=row=>{
  if(row?.owner_id!==account.id)return;
  if(!window.confirm('Remover "'+sheetName(row.sheets)+'" desta campanha?'+(localPreview?'':' A ficha continuará salva na Conta Lite.')))return;
  run(async()=>{await unlinkMySheet(current.id,row.sheet_id);setPreviewSheet(null);await refresh();},
   'Ficha removida da campanha. Ela continua salva na sua conta.');
 };

 const startSheetEdit=row=>{setEditSheet(row);setSheetDraft(JSON.stringify(row.sheets?.payload||{},null,2))};
 const applySheetEdit=()=>run(async()=>{
  let payload;try{payload=JSON.parse(sheetDraft)}catch{throw new Error('A ficha precisa conter JSON válido.')}
  const original=editSheet.sheets?.payload||{};
  // Protege identidade da ficha, inclusive nas edições com permissão do mestre.
  payload.id=original.id;payload.system=original.system;payload.type=original.type;
  await saveJourneySheet(editSheet.sheet_id,payload,editSheet.sheets?.updated_at,current.id);setEditSheet(null);await refresh();
 },'Ficha atualizada na nuvem. O jogador deve sincronizar antes de continuar editando.');
 if(!account)return <p className="pjlite-jornadas-empty">Entre na Conta Lite para acessar Jornadas.</p>;
 return <div className="pjlite-jornadas">
  {status&&<div className="pjlite-jornadas-status jl-line" role="status"><span>{status}</span><button type="button" aria-label="Dispensar aviso" className="jl-action" onClick={()=>setStatus('')}>×</button></div>}
  {!current?<>{active&&!loading&&<div role="alert" className="jl-line">Campanha indisponível para esta conta.<button className="jl-action" type="button" onClick={leave}>Ver campanhas</button></div>}
   <div className={localPreview?.player?"jl-line":"jl-lobby-actions"}>
    {!localPreview?.player&&<button type="button" className="jl-action jl-main" disabled={busy} aria-expanded={panel==='create'} onClick={()=>{setPanel(panel==='create'?'':'create');setStatus('');clearInvite();setInvitation('')}}>＋ Nova campanha</button>}
    <button type="button" className="jl-action" disabled={busy} aria-expanded={panel==='join'} onClick={()=>{if(panel==='join'){clearInvite();setInvitation('')}setPanel(panel==='join'?'':'join');setStatus('')}}><RoomIcon name="invite"/>Entrar com convite</button>
    <button type="button" className="jl-action jl-reload" disabled={busy||loading} aria-label="Atualizar campanhas e grupos" title="Atualizar campanhas e grupos" onClick={()=>run(async()=>{await Promise.all([load(),onRefreshGroups()])})}><RoomIcon name="refresh"/></button>
   </div>
   {panel==='create'&&<form className="jl-form" id="jornadas-create-form" onSubmit={e=>{e.preventDefault();newCampaign()}}>
    <label>Nome da campanha<input required autoFocus maxLength={120} placeholder="Ex. Sepulcro" value={campaignName} onChange={e=>setCampaignName(e.target.value)}/></label>
    <label>Sistema<select required value={system} onChange={e=>setSystem(e.target.value)}>
     <option value="">Escolha um sistema</option><option value="Livre">Sistema livre</option>
     {Object.entries(systemLabel).map(([key,title])=><option key={key} value={key}>{title}</option>)}
    </select></label>
    <CampaignBannerEditor board={newCover} isDm={true} busy={busy} onPatch={patch=>setNewCover(prev=>({...prev,...patch}))} onLoadingChange={setCoverLoading} creating/>
    {dmGroups.length>0&&<label>Grupo<select value={groupId} onChange={e=>setGroupId(e.target.value)}>
     <option value="">Novo grupo com o nome da campanha</option>
     {dmGroups.map(g=><option value={g.id} key={g.id}>{g.name}</option>)}
    </select></label>}
    <p>{groupId?'Todos os membros desse grupo terão acesso.':retryGroup.current?'O grupo já foi criado. Tente novamente para concluir a campanha.':'Vamos criar um grupo com o mesmo nome. Depois, é só convidar os jogadores.'}</p>
    <button type="submit" className="jl-action jl-main" disabled={busy||coverLoading}>{coverLoading?'Preparando banner…':busy?'Criando…':'Criar campanha'}</button>
   </form>}
   {panel==='join'&&<form className="jl-form" onSubmit={e=>{e.preventDefault();joinCampaign()}}>
    <label>Código ou link de convite<input required value={invitation} maxLength={512} autoComplete="off" spellCheck={false} placeholder="Cole o convite do mestre" onChange={e=>setInvitation(e.target.value)}/></label>
    <p>{localPreview?'Use o código DEMO-FAROL para experimentar a entrada na mesa.':'Ao confirmar, você entra no grupo do mestre. Você escolhe qual ficha compartilhar na campanha.'}</p>
    <div className="jl-line"><button type="submit" disabled={busy||!invitation.trim()} className="jl-action jl-main">{busy?'Entrando…':'Entrar no grupo'}</button>
    <button type="button" className="jl-action" disabled={busy} onClick={()=>{setInvitation('');setPanel('');clearInvite();setStatus('')}}>Cancelar</button></div>
   </form>}
   {groupFilter&&<div className="jl-line"><strong>{groups.find(g=>g.id===groupFilter)?.name}</strong><button type="button" className="jl-action" onClick={()=>setGroupFilter('')}>Ver todas</button></div>}
   {loading&&<p role="status">Carregando campanhas…</p>}
   <div className="pjlite-jornadas-cards">{visibleJourneys.map(c=><div className="jornadas-campaign-tile" key={c.id}><button className="pjlite-jornadas-card jornadas-campaign-card" type="button" disabled={busy} onClick={()=>enter(c.id,groupFilter&&c.owner_id!==account.id?'minha':'fichas')}><div className="jornadas-campaign-cover"><CampaignCoverArt board={c.board}/><span className="jornadas-campaign-role">{c.owner_id===account.id?'🛡 Mestre':'👤 Jogador'}</span></div><div className="jornadas-campaign-details"><strong>{c.name}</strong><small>{systemLabel[c.system]||c.system} · {groups.find(g=>g.id===c.group_id)?.name||'Grupo'}</small><small>👥 {groups.find(g=>g.id===c.group_id)?.members?.length||1} {(groups.find(g=>g.id===c.group_id)?.members?.length||1)===1?'participante':'participantes'}</small><span>Entrar na campanha →</span></div></button>
    {c.owner_id===account.id&&groups.some(g=>g.id===c.group_id&&g.isOwner&&g.is_dm)&&
     <button type="button" className="jornadas-campaign-delete-shortcut" aria-label={'Excluir campanha '+c.name}
       title="Excluir campanha" disabled={busy} onClick={()=>requestDelete(c)}>🗑 Excluir</button>}
    </div>)}{!loading&&visibleJourneys.length===0&&<p className="pjlite-jornadas-empty">Ainda não há campanhas nos seus grupos.</p>}</div>
  </>:draft?.id===current.id&&<div className="pjlite-jornadas-room" ref={anchor} key={current.id}>
   <div className="jl-room-head">
    <button type="button" className="jl-action jl-icon" title="Voltar às campanhas" aria-label="Voltar às campanhas" disabled={busy} onClick={leave}><RoomIcon name="back"/></button>
    <div className="jl-title"><strong>{current.name}</strong><small>{systemLabel[current.system]||current.system} · {isDm?'Mestre':'Jogador'}</small></div>
    {isDm&&group?.invite_code&&<InviteActions id={current.id} code={group.invite_code} image={current.board?.coverImage||current.board?.coverUrl}/>}
    <button type="button" className="jl-action jl-icon" title="Atualizar mesa" aria-label="Atualizar mesa" disabled={busy} onClick={refreshRoom}><RoomIcon name="refresh"/></button>
   </div>
   <CampaignRoomBanner board={draft.board} name={draft.name} isDm={isDm} onEdit={()=>setTab('resumo')}/>
   <CampaignControls key={current.id+':'+isDm} sections={sections} tab={tab} go={setTab} isDm={isDm} night={night}
    storeKey={'pjlite:tools:'+account.id+':'+current.id} aria-label="Seções da campanha"/>
   {tab==='resumo'&&<section className="pjlite-jornadas-box"><h4>📜 A campanha</h4><label>Nome<input value={draft.name||''} disabled={!isDm} onChange={e=>setDraft(x=>({...x,name:e.target.value}))}/></label><CampaignBannerEditor board={draft.board} isDm={isDm} busy={busy} onPatch={setBoard} onLoadingChange={setCoverLoading}/><label>Sinopse<textarea rows={3} value={draft.description||''} disabled={!isDm} onChange={e=>setDraft(x=>({...x,description:e.target.value}))}/></label><label>Anotações gerais — visíveis a todos<textarea rows={7} value={draft.notes||''} disabled={!isDm} onChange={e=>setDraft(x=>({...x,notes:e.target.value}))}/></label>{isDm&&<button className="pjlite-jornadas-primary" disabled={busy||coverLoading} onClick={save}>Salvar configurações da campanha</button>}
     {isDm&&<div className="jornadas-campaign-danger-zone">
       <strong>Excluir campanha</strong>
       <p>Exclui os dados desta campanha, incluindo chat, registros, materiais e vínculos. As fichas originais dos jogadores, as ameaças e o grupo permanecem salvos na Conta Lite.</p>
       <button type="button" disabled={busy} onClick={()=>requestDelete(current)}>🗑 Excluir esta campanha</button>
     </div>}<aside><b>Regras rápidas do sistema</b><p>{levels[draft.system]||'Consulte o livro básico do sistema para regras de combate, testes e condições.'}</p><small>Este resumo é um lembrete, não substitui o livro.</small></aside></section>}
   {tab==='quests'&&<CampaignQuests key={current.id} board={draft.board} isDm={isDm} busy={busy} onPatch={setBoard} onSave={save}/>}
   {tab==='ordem-operacoes'&&current.system==='ordemParanormal'&&<CampaignSectionBoundary resetKey={current.id+':'+tab} onTab={setTab}><OrdemCampaign key={current.id} campaignId={current.id} accountId={account.id} campaignName={current.name} isDm={isDm}/></CampaignSectionBoundary>}
   {tab==='aventura'&&isDm&&current.system==='dragonbane'&&localPreview?.importAdventureModel&&<CampaignSectionBoundary resetKey={current.id+':'+tab} onTab={setTab}><AdventurePanel key={current.id} campaignId={current.id} dmLinks={dmLinks} dmSheets={dmSheets} onLink={addDmLink} onOpenSheet={openSheet} onImport={importAdventureModel} onMap={id=>{setAdventureMapId(id);setTab('mapamental')}} onTab={setTab} busy={busy}/></CampaignSectionBoundary>}
   {tab==='biblioteca'&&<CampaignLibrary campaignId={current.id} system={current.system} isDm={isDm} notify={notify}/>}
   {tab==='mapamental'&&isDm&&<CampaignMindmap campaignId={current.id} isDm={isDm} key={current.id} initialBoardId={adventureMapId}/>}
   {tab==='investigacao'&&<CampaignRecords mode="investigacao" draft={draft} setDraft={setDraft} isDm={isDm} onSave={save} busy={busy}/>}
   {tab==='relatorios'&&<CampaignRecords mode="relatorios" draft={draft} setDraft={setDraft} isDm={isDm} onSave={save} busy={busy}/>}
   {tab==='anotacoes'&&<CampaignNotes campaignId={current.id} draft={draft} setDraft={setDraft} isDm={isDm} onSave={save} busy={busy}/>}
   {['anotacoes','investigacao','relatorios'].includes(tab)&&<CampaignContributions key={current.id+':'+tab} campaignId={current.id} section={tab} accountId={account.id} ownerId={ownerId} memberName={memberName}/>}
   {tab==='escudo'&&isDm&&<CampaignSectionBoundary resetKey={current.id+':'+tab} onTab={setTab}><CampaignShield draft={draft} onPatch={setBoard} onSave={save} busy={busy} links={links} dmLinks={dmLinks} isDm={isDm} onTab={setTab} onOpenSheet={openSheet}/></CampaignSectionBoundary>}
   {tab==='combate'&&<CampaignSectionBoundary resetKey={current.id+':combate'} onTab={setTab}><CombatArena key={current.id} board={draft.board} system={draft.system||current.system} links={links} dmLinks={dmLinks} isDm={isDm} busy={busy} onChange={setBoard} onSave={save} onOpenSheet={openSheet} onPlayerAction={async text=>{const entry=await sendJourneyMessage(current.id,'text','[Combate] '+text);setMessages(prev=>mergeChatMessages(prev,[entry],current.id));notify('Ação enviada ao chat da campanha.')}}/></CampaignSectionBoundary>}
   {tab==='chat'&&<section className="pjlite-jornadas-box"><h4>💬 Chat da mesa</h4><p>{localPreview?'Envie uma mensagem e troque de perfil para ler o chat na mesma aba. Anexos estão desativados.':'Converse com seu grupo e envie fotos, vídeos curtos ou links de músicas. Arquivos privados ficam no armazenamento protegido da campanha (até 25 MB).'}</p><div className="pjlite-jornadas-chat">{hasOlderMessages&&<button type="button" className="secondary" disabled={busy} onClick={loadOlderMessages}>↑ Carregar mensagens anteriores</button>}{messages.map(m=><article key={m.id}><SocialIdentity name={memberName(m.author_id)} avatar={m.author_id===account.id?account.avatar:members.find(p=>p.userId===m.author_id)?.avatar}><small>{new Date(m.created_at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small></SocialIdentity>{!localPreview&&(m.author_id===account.id||ownerId===account.id)&&<button type="button" disabled={busy} onClick={()=>{if(confirm('Apagar esta mensagem para todos?'))run(async()=>{await deleteJourneyMessage(current.id,m.id);setMessages(prev=>prev.filter(x=>x.id!==m.id))},'Mensagem apagada.')}}>Apagar mensagem</button>}{m.body&&<p>{m.body}</p>}{validHttp(m.displayUrl)&&<>{m.kind==='image'&&<img src={m.displayUrl} alt={m.body||'Imagem enviada'} className="pjlite-jornadas-chat-media" loading="lazy"/>}{m.kind==='video'&&m.url?.startsWith('storage:')&&<video className="pjlite-jornadas-chat-media" controls preload="metadata" src={m.displayUrl}/>}<a href={m.displayUrl} target="_blank" rel="noopener noreferrer">{m.kind==='youtube'?'▶ Abrir música no YouTube':m.kind==='image'?'🖼 Abrir imagem':m.kind==='video'?'🎞 Abrir vídeo':'Abrir link ↗'}</a></>}</article>)}</div><textarea rows={3} placeholder="Mensagem para o grupo..." value={message} onChange={e=>setMessage(e.target.value)}/><div className="pjlite-jornadas-fields"><label className="pjlite-jornadas-file-label">📎 Foto, vídeo ou PDF<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,application/pdf" onChange={e=>setChatFile(e.target.files?.[0]||null)}/></label>{chatFile&&<small>{chatFile.name}</small>}<select value={messageKind} aria-label="Tipo de mensagem" onChange={e=>setMessageKind(e.target.value)}><option value="text">Mensagem</option><option value="image">Imagem (link)</option><option value="video">Vídeo (link)</option><option value="youtube">YouTube (link)</option><option value="link">Outro link</option></select>{messageKind!=='text'&&<input placeholder="https://..." value={messageUrl} onChange={e=>setMessageUrl(e.target.value)}/>}<button disabled={busy||(!message.trim()&&!messageUrl.trim()&&!chatFile)} className="pjlite-jornadas-primary" onClick={post}>Enviar</button></div></section>}
   {tab==='materiais'&&<section className="pjlite-jornadas-box"><h4>🗺 Mapas, tabelas e documentos</h4><p>O mestre organiza mapas, tabelas, fotos, vídeos e PDFs autorizados. Os uploads privados ficam restritos ao grupo (até 25 MB); links HTTPS também são aceitos.</p>{isDm&&<div className="pjlite-jornadas-fields"><input placeholder="Título do recurso" maxLength={160} value={resourceTitle} onChange={e=>setResourceTitle(e.target.value)}/><select value={resourceKind} onChange={e=>setResourceKind(e.target.value)}><option value="map">Mapa</option><option value="image">Imagem</option><option value="pdf">PDF (link)</option><option value="table">Tabela</option><option value="youtube">YouTube</option><option value="video">Vídeo</option><option value="link">Link</option></select><input placeholder="https://..." value={resourceUrl} onChange={e=>setResourceUrl(e.target.value)}/><label className="pjlite-jornadas-file-label">📎 Enviar arquivo<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,application/pdf" onChange={e=>setResourceFile(e.target.files?.[0]||null)}/></label>{resourceFile&&<small>{resourceFile.name}</small>}<button disabled={busy||(!resourceFile&&!resourceUrl.trim())} className="pjlite-jornadas-primary" onClick={addResource}>Adicionar</button></div>}<div className="pjlite-jornadas-resources">{resources.map(r=><article key={r.id}><span>{({map:'🗺️',image:'🖼️',pdf:'📄',table:'🎲',youtube:'♫',video:'🎞️'})[r.kind]||'🔗'}</span><a href={validHttp(r.displayUrl)?r.displayUrl:'#'} target="_blank" rel="noopener noreferrer">{r.title}</a>{['image','map'].includes(r.kind)&&validHttp(r.displayUrl)&&<button type="button" className="pjlite-jornadas-resource-preview-button" onClick={()=>setActiveResource(activeResource===r.id?'':r.id)}><img src={r.displayUrl} alt={r.title} className="pjlite-jornadas-resource-thumb" loading="lazy"/></button>}{isDm&&<button type="button" title="Remover material" onClick={()=>run(async()=>{await removeJourneyResource(r.id);await refresh()},'Material removido.')}>×</button>}</article>)}</div>{resources.filter(r=>r.id===activeResource&&validHttp(r.displayUrl)).map(r=><div key={r.id} className="pjlite-jornadas-expanded-map"><strong>{r.title}</strong><img src={r.displayUrl} alt={r.title} loading="lazy"/></div>)}</section>}
   {tab==='tabelas'&&<section className="pjlite-jornadas-box"><h4>🎲 Tabelas da Jornada</h4><p>Crie tabelas de encontros, acontecimentos e tesouros. Um resultado é sorteado entre as linhas preenchidas.</p>{isDm&&<div className="pjlite-jornadas-fields"><input placeholder="Título da tabela" value={tableTitle} onChange={e=>setTableTitle(e.target.value)}/><textarea rows={5} value={tableEntries} onChange={e=>setTableEntries(e.target.value)} placeholder={'Um evento por linha\nExemplo: Nevoeiro\nRuídos no corredor\nCriatura curiosa'}/><button type="button" onClick={()=>{const values=tableEntries.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!values.length||!tableTitle.trim())return;setBoard({tables:[...(draft.board.tables||[]),{id:Date.now().toString(36),name:tableTitle.trim(),entries:values}]});setTableTitle('');setTableEntries('')}}>+ Criar tabela</button></div>}{(draft.board.tables||[]).map(table=><article className="pjlite-jornadas-table" key={table.id}><strong>{table.name}</strong><small>{table.entries?.length||0} resultados possíveis</small><div className="pjlite-jornadas-fields"><button type="button" onClick={()=>{const list=table.entries||[];if(list.length)setRollResult(table.name+' → '+list[Math.floor(Math.random()*list.length)])}}>🎲 Rolar na tabela</button>{isDm&&<button type="button" onClick={()=>setBoard({tables:(draft.board.tables||[]).filter(t=>t.id!==table.id)})}>Remover</button>}</div></article>)}{rollResult&&<div className="pjlite-jornadas-roll" role="status">{rollResult}</div>}{isDm&&<button className="pjlite-jornadas-primary" disabled={busy} onClick={save}>Salvar tabelas</button>}</section>}
   {tab==='jogadores'&&<section className="pjlite-jornadas-box journeys-compact-panel">
    <div className="journeys-panel-heading"><h4>👥 Jogadores na mesa ({members.length||1})</h4><small>Membros reais do grupo · fichas vinculadas à campanha</small></div>
    <div className="journeys-roster-grid">{(members.length?members:[{userId:account.id,name:account.name||'Você',role:'owner',avatar:account.avatar||''}]).map(m=>{
      const owned=links.filter(link=>link.owner_id===m.userId),name=m.userId===account.id?(account.name||'Você'):(m.name||'Jogador');
      return <article className="journeys-player-card" key={m.userId}>
       <button type="button" className="pc-player-profile-button" aria-label={'Ver perfil de '+name} onClick={()=>setPlayerCard(m)}><CharacterPortrait name={name} url={m.userId===account.id?account.avatar:m.avatar}/></button>
       <div className="journeys-player-info"><strong>{name}</strong><small>{m.userId===ownerId?'🛡 Mestre':'Jogador'}{m.userId===account.id?' · Você':''}</small>
        {owned.length?<div className="sv-roster-characters">{owned.map(link=>{const s=getJourneySheetSummary(link);return <button type="button" key={link.sheet_id} onClick={()=>openSheet(link)}><CharacterPortrait name={s.name} url={s.token||s.portrait} shape={s.tokenShape} frame={s.tokenFrame} scale={s.tokenScale}/><span>{s.name}</span></button>})}</div>:<span>Sem ficha vinculada</span>}</div>
       <button type="button" onClick={()=>setPlayerCard(m)}>Ver perfil</button>{owned.length>0&&<button type="button" onClick={()=>{setTab('fichas');setPreviewSheet(owned[0]);}} aria-label={'Ver ficha de '+name}>Ver ficha →</button>}
      </article>;
     })}</div>
    {members.length===0&&<small>Não foi possível carregar os demais perfis. Atualize a seção Grupos e convites para sincronizar os membros.</small>}
   </section>}
   {(tab==='fichas'||tab==='minha')&&<section className="pjlite-jornadas-box journeys-compact-panel">
    <div className="journeys-panel-heading"><h4>{tab==='minha'?'Minha ficha':'Personagens da mesa ('+links.length+')'}</h4>
     {tab==='minha'&&!myLinks.length&&<button type="button" className="jl-action" onClick={()=>setTab('fichas')}>Ir para a mesa</button>}
    </div>
    {sheetError&&<div className="journeys-sheet-error" role="alert"><strong>Não foi possível carregar todas as fichas.</strong><p>{sheetError}</p><button type="button" onClick={refreshRoom}>↻ Tentar novamente</button></div>}
    {sheetsLoading?<p role="status">Carregando fichas…</p>:<>
     {shownSheets.length>0?<div className="journeys-character-grid">{shownSheets.map(row=>
      <CharacterMiniSheet key={row.sheet_id} row={row} ownerLabel={memberName(row.owner_id)} onView={()=>openSheet(row)}/>
     )}</div>:!sheetError&&<div className="journeys-empty-sheets">
      <strong>{tab==='minha'?'Escolha seu personagem':'Ainda não há personagens nesta mesa.'}</strong>
      {tab==='fichas'&&!isDm&&<button type="button" className="jl-action" onClick={()=>setTab('minha')}>Vincular minha ficha</button>}
     </div>}
     {((isDm&&!localPreview)||tab==='minha')&&<details className="journeys-link-sheet" open={myLinks.length===0&&(!isDm||!links.length)}>
      <summary>{myLinks.length?'Gerenciar minhas fichas':'Vincular personagem'}</summary>
      <p>O mestre sempre pode editar fichas vinculadas. Você decide se os demais membros podem editar. Fichas compartilhadas com o grupo e do mesmo sistema também aparecem aqui.</p>
      {myLinks.map(row=><div key={row.sheet_id} className="journeys-link-sheet__row"><span>{sheetName(row.sheets)}{row.source==='group'?' · Grupo':''}</span>
       <label className="pjlite-jornadas-check"><input type="checkbox" disabled={busy} checked={!!row.group_can_edit} onChange={e=>run(async()=>{if(row.source==='group')await editGroupSheetAccess(group.id,row.sheet_id,e.target.checked);else await setMasterSheetEdit(current.id,row.sheet_id,e.target.checked);await refresh()},'Permissão atualizada.')}/> Permitir edição pelos outros membros (o mestre sempre pode editar)</label>{row.alsoGroup&&<small>Esta ficha também está vinculada ao grupo. A permissão do grupo continua valendo; gerencie-a em Grupos.</small>}
       {row.source==='group'?<a href={'/grupos?grupo='+group.id}>Gerenciar no grupo</a>:<button type="button" disabled={busy} onClick={()=>unlinkOwnSheet(row)}>Desvincular</button>}</div>)}
      {playerSheets.length>0?<div className="journeys-link-sheet__available">
       <strong>{localPreview?'Personagens de exemplo':'Meus personagens na Conta Lite'}</strong>
       {playerSheets.filter(s=>!links.some(row=>row.sheet_id===s.id)).sort((a,b)=>Number(b.system===current.system)-Number(a.system===current.system)).map(s=><div key={s.id} className="journeys-link-sheet__row">
        <span>{s.name||'Ficha sem nome'} · {systemLabel[s.system]||s.system}</span>
        <button type="button" disabled={busy} onClick={()=>addLinkFrom(s.id)}>Vincular à campanha</button></div>)}
       {playerSheets.every(s=>links.some(row=>row.sheet_id===s.id))&&<small>Todas as suas fichas já estão vinculadas.</small>}
      </div>:<p>{localPreview?'Troque para Jogador e abra Minha ficha para vincular um personagem.':'Envie as fichas salvas neste dispositivo ou crie um personagem em Fichas.'}</p>}
      {!localPreview&&<button type="button" className="journeys-threat-create" disabled={busy} onClick={syncLocal}>Enviar fichas deste dispositivo para a Conta Lite</button>}
     </details>}
    </>}
    {editSheet&&<div className="pjlite-jornadas-sheet-editor"><h4>Edição avançada · {sheetName(editSheet.sheets)}</h4><p>A edição em JSON pode alterar todos os campos. Use somente se conhecer a estrutura desta ficha.</p><textarea spellCheck={false} rows={14} value={sheetDraft} disabled={!(editSheet.owner_id===account.id||(isDm||editSheet.effectiveGroupEdit||editSheet.group_can_edit))} onChange={e=>setSheetDraft(e.target.value)}/><div className="pjlite-jornadas-fields"><button type="button" onClick={()=>setEditSheet(null)}>Fechar</button>{(editSheet.owner_id===account.id||(isDm||editSheet.group_can_edit))&&<button className="pjlite-jornadas-primary" onClick={applySheetEdit} disabled={busy}>Salvar ficha na nuvem</button>}</div></div>}
   </section>}

   {tab==='npcs'&&isDm&&<section className="pjlite-jornadas-box journeys-compact-panel">
     <div className="journeys-panel-heading"><h4>☠ NPCs e Ameaças do Mestre ({dmLinks.length})</h4><small>Área privada: somente o mestre pode consultar ou gerenciar estas fichas</small></div>
     {sheetError&&<div className="journeys-sheet-error" role="alert"><p>{sheetError}</p><button type="button" onClick={refreshRoom}>↻ Atualizar</button></div>}
     {dmLinks.length>0?<div className="journeys-character-grid">{dmLinks.map(row=><div key={row.sheet_id} className="journeys-dm-card">
       <CharacterMiniSheet row={row} ownerLabel="Mestre" onView={()=>openSheet(row)}/>
       <button type="button" className="journeys-dm-card__remove" disabled={busy} onClick={()=>removeDmLink(row.sheet_id)}>Remover da campanha</button>
     </div>)}</div>:<div className="journeys-empty-sheets"><strong>Esta campanha ainda não tem NPCs ou ameaças.</strong><p>Escolha uma ficha sua abaixo para deixá-la à mão durante a sessão. Os jogadores não verão esta seção.</p></div>}
     <div className="journeys-link-sheet__available">
       <strong>{localPreview?'NPCs e ameaças de exemplo':'NPCs e ameaças disponíveis na sua Conta Lite'}</strong>
       {dmSheets.filter(sheet=>!dmLinks.some(row=>row.sheet_id===sheet.id)).map(sheet=><div className="journeys-link-sheet__row" key={sheet.id}>
         <span>{sheet.name||'Sem nome'} · {systemLabel[sheet.system]||sheet.system} · {sheet.sheet_type==='ameaca'?'Ameaça':sheet.sheet_type}</span>
         <button type="button" disabled={busy} onClick={()=>addDmLink(sheet.id)}>+ Adicionar à campanha</button>
       </div>)}
       {!dmSheets.length&&<p>Não há ameaças ou NPCs sincronizados nesta conta. Envie suas fichas do dispositivo ou crie uma na Home.</p>}
     </div>
     {!localPreview&&<button type="button" disabled={busy} className="journeys-threat-create" onClick={syncLocal}>☁ Enviar NPCs e ameaças deste dispositivo</button>}
     {!localPreview&&<a href="/" className="journeys-threat-create">＋ Criar NPC ou ameaça na Home →</a>}
     {editSheet&&<div className="pjlite-jornadas-sheet-editor"><h4>Edição avançada · {sheetName(editSheet.sheets)}</h4><p>Edite somente se conhecer a estrutura JSON desta ficha.</p>
       <textarea spellCheck={false} rows={12} value={sheetDraft} disabled={!isDm||editSheet.owner_id!==account.id} onChange={e=>setSheetDraft(e.target.value)}/>
       <div className="pjlite-jornadas-fields"><button type="button" onClick={()=>setEditSheet(null)}>Fechar</button><button type="button" className="pjlite-jornadas-primary" disabled={busy||editSheet.owner_id!==account.id} onClick={applySheetEdit}>Salvar ficha</button></div>
     </div>}
   </section>}
   {playerCard&&<PublicPlayerCard key={playerCard.userId} userId={playerCard.userId} account={account} localPreview={!!localPreview} fallback={playerCard} onClose={()=>setPlayerCard(null)}/>}
   {previewSheet&&<SheetQuickView row={previewSheet} ownerLabel={memberName(previewSheet.owner_id)} onClose={()=>setPreviewSheet(null)}
      canEdit={previewSheet.owner_id===account.id||(isDm||previewSheet.effectiveGroupEdit||previewSheet.group_can_edit)}
      canUnlink={previewSheet.source!=='group'&&previewSheet.owner_id===account.id&&!dmLinks.some(row=>row.sheet_id===previewSheet.sheet_id)}
      onUnlink={()=>unlinkOwnSheet(previewSheet)}
      canShare={previewSheet.owner_id===account.id} onEdit={()=>openNativeEditor(previewSheet)}/>}

  </div>}
   {deleteTarget&&<div className="jornadas-delete-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)cancelDelete()}}>
    <section className="jornadas-delete-dialog" role="dialog" aria-modal="true" aria-labelledby="jornadas-delete-title"
      onKeyDown={event=>{if(event.key==='Escape')cancelDelete()}}>
      <h3 id="jornadas-delete-title">🗑 Excluir campanha definitivamente?</h3>
      <p>Você está prestes a excluir <strong>{deleteTarget.name}</strong>. Os membros perderão acesso à campanha e às suas mensagens, anotações, relatórios, materiais compartilhados e vínculos.</p>
      <p><strong>As fichas originais dos jogadores e suas ameaças NÃO serão apagadas.</strong> O grupo também continuará existindo.</p>
      <label htmlFor="jornadas-delete-name">Digite o nome exato da campanha para confirmar:</label>
      <input id="jornadas-delete-name" autoFocus type="text" autoComplete="off" maxLength={120}
        value={deleteName} disabled={busy} onChange={event=>setDeleteName(event.target.value)}
        placeholder={deleteTarget.name}/>
      <div className="jornadas-delete-dialog__actions">
       <button type="button" onClick={cancelDelete} disabled={busy}>Cancelar</button>
       <button type="button" className="jornadas-delete-confirm" disabled={busy||deleteName!==deleteTarget.name}
        onClick={confirmDelete}>{busy?'Excluindo...':'Excluir definitivamente'}</button>
      </div>
    </section>
   </div>}
 </div>;
}
