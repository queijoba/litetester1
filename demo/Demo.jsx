import * as React from 'react';
import {createRoot} from 'react-dom/client';
import JornadasPanel from '../src/cloud/JornadasPanel.jsx';
import {account,getGroups,firstRoom,joinGroupByCode,resetDemo,saveJourneySheet} from './localTable.js';
import {screen,player,demoSystem,navigateLite} from './navigation.js';
import {readInvite} from './flow.js';
import '../src/cloud/jornadas-hub.css';
import '../src/cloud/jornadas-clean.css';
import '../src/cloud/jornadas-cris.css';
import '../src/cloud/jornadas-night.css';
import '../src/cloud/campaign-room.css';
import './demo.css';
import '../src/cloud/campaign-theme-unified.css';
import '../src/theme-audit.css';
import {installLiveContrast} from '../src/live-contrast.js';
installLiveContrast();

const initial=new URLSearchParams(location.search);
const invitation=readInvite(location.href,location.origin)?location.href:'';
if(!invitation&&!initial.has('lista')&&!initial.has('mesa')&&firstRoom()){
 navigateLite('/campanhas?mesa='+encodeURIComponent(firstRoom())+(player?'&secao=minha':demoSystem==='dnd5e'?'&secao=escudo':''),{replace:true});
}
function switchRole(next){
 const room=new URLSearchParams(location.search).get('mesa');
 const query=new URLSearchParams({perfil:next});
 if(demoSystem==='dnd5e')query.set('sistema','dnd5e');
 if(room){
  query.set('mesa',room);
  if(next==='jogador')query.set('secao','minha');
 }else query.set('lista','1');
 location.assign(screen+'?'+query);
}
function SampleEditor({row,finish}){
 const dialog=React.useRef(null);
 const [draft,edit]=React.useState(()=>structuredClone(row.sheets.payload));
 const [error,warn]=React.useState('');
 React.useEffect(()=>{dialog.current.showModal()},[]);
 const save=async event=>{
  event.preventDefault();
  if(!draft.bio.nome.trim()){warn('Digite um nome.');return}
  try{
   await saveJourneySheet(row.sheet_id,draft);
   finish(true);
  }catch{warn('Não foi possível atualizar a ficha de exemplo.')}
 };
 return <dialog ref={dialog} className="demo-dialog" onCancel={()=>finish(false)} aria-labelledby="edit-title">
  <form onSubmit={save}>
   <h2 id="edit-title">Editar ficha de exemplo</h2>
   <label>Nome<input required value={draft.bio.nome} maxLength={60} onChange={e=>edit({...draft,bio:{...draft.bio,nome:e.target.value}})}/></label>
   {Object.entries({pvAtual:'Vida atual',pvMax:'Vida máxima',defesa:'Defesa',sanidadeAtual:'Sanidade atual'}).filter(([key])=>key in draft.status).map(([key,title])=>
    <label key={key}>{title}<input required type="number" min="0" max="999" value={draft.status[key]} onChange={e=>edit({...draft,status:{...draft.status,[key]:e.target.value===''?'':Number(e.target.value)}})}/></label>
   )}
   {error&&<p role="alert">{error}</p>}
   <div><button type="button" onClick={()=>finish(false)}>Cancelar</button><button type="submit">Salvar ficha</button></div>
  </form>
 </dialog>;
}
function Demo(){
 const [groups,setGroups]=React.useState(getGroups);
 const [editor,edit]=React.useState(null);
 const [invite,setInvite]=React.useState(invitation);
 const [revision,bump]=React.useState(0);
 const [dark,toggle]=React.useState(()=>{try{return sessionStorage.getItem('pj-demo-dark')==='1'}catch{return false}});
 const reloadGroups=async()=>{const all=getGroups();setGroups(all);return all};
 const clear=()=>{
  setInvite('');
  if(location.hash)history.replaceState({},'',location.pathname+location.search);
 };
 const reset=()=>{
  if(!window.confirm('Restaurar os exemplos e descartar as alterações feitas nesta demonstração?'))return;
  resetDemo();location.replace(screen+'?perfil='+(player?'jogador':'mestre')+(demoSystem==='dnd5e'?'&sistema=dnd5e':''));
 };
 return <div className={'demo-page'+(dark?' is-night':'')+(demoSystem==='dnd5e'?' demo-dnd-page':'')}>
  <header className="demo-header">
   <div className="demo-inner">
    <div className="demo-brand">
     <svg width="34" height="34" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M24 3 43 14 43 34 24 45 5 34 5 14Z M24 3 14 29 43 34 M5 14 34 14 24 45 M14 29 34 14 43 34 M5 34 14 29 24 45"/></svg>
     <span>PJ <b>Lite</b><small>Campanhas · Demonstração</small></span>
    </div>
    <div className="demo-roles" role="group" aria-label="Testar como">
     <button aria-pressed={!player} onClick={()=>{if(player)switchRole('mestre')}}>Mestre</button>
     <button aria-pressed={player} onClick={()=>{if(!player)switchRole('jogador')}}>Jogador</button>
    </div>
    <button type="button" className="demo-mode" title="Alternar tema" aria-label="Modo escuro" aria-pressed={dark} onClick={()=>{toggle(!dark);try{sessionStorage.setItem('pj-demo-dark',dark?'0':'1')}catch{}}}>
     {dark?'☀':'☾'}
    </button>
   </div>
  </header>
  <div className="demo-caption">
   <span>Dados fictícios · {demoSystem==='dnd5e'?'D&D':'Ordem Paranormal'} · Sem acesso à nuvem</span><a href={screen+(demoSystem==='dnd5e'?'':'?sistema=dnd5e')}>{demoSystem==='dnd5e'?'Testar Ordem Paranormal':'Testar D&D'}</a>
   <button type="button" onClick={reset}>Restaurar exemplos</button>
  </div>
  <main className={'jornadas-site jornadas-clean demo-body '+(dark?'jornadas-night':'jornadas-classic')+(demoSystem==='dnd5e'&&!dark?' demo-dnd':'')}>
   <JornadasPanel key={revision} account={account} groups={groups} onRefreshGroups={reloadGroups} onJoin={joinGroupByCode}
    inviteUrl={invite} clearInvite={clear} night={dark} localPreview={{edit,player}}/>
  </main>
  {editor&&<SampleEditor row={editor} finish={saved=>{edit(null);if(saved)bump(x=>x+1)}}/>}
 </div>
}
createRoot(document.getElementById('root')).render(<Demo/>);
