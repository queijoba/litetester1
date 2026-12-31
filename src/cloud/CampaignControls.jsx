import * as React from 'react';
import {createPortal} from 'react-dom';
import {campaignInvite,selectedSection} from './campaignFlow.js';
import {supabase} from './supabaseCloud.js';
import {createShareThumbnail} from './shareThumbnail.js';

const icons={
 mesa:'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
 perfil:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
 luta:'M5 3l3 1 12 12-4 4L4 8z M14 20l6-6M18 18l3 3M4 21l3-3M4 14l6 6M14 8l4-4 3-1-1 5-4 4M10 16l-2 2',
 mestre:'M12 21C5 18 4 13 4 6l8-3 8 3c0 7-1 12-8 15z M12 8v7M9 11h6',
 conversa:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2z M8 9h8M8 13h5',
 mais:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 back:'M20 12H4m7-7-7 7 7 7',
 refresh:'M20 10a8 8 0 1 0-1 7 M20 4v6h-6',
 invite:'M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
 down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7'
};
export function RoomIcon({name}){
 return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;
}

export function InviteActions({code,id,image}){
 const [open,toggle]=React.useState(false);
 const [feedback,setFeedback]=React.useState('');
 const [previewToken,P]=React.useState(''),[preparing,B]=React.useState(false);
 const url=campaignInvite(window.location.origin,code,id,previewToken);
 const openInvite=async()=>{if(open){toggle(false);return}toggle(true);P('');setFeedback('');B(true);try{if(!supabase)throw Error('Conta indisponível');const jpeg=await createShareThumbnail(image,'campanha');const {data,error}=await supabase.rpc('pjlite_create_campaign_preview_with_image',{p_campaign_id:id,p_code:code,p_image:jpeg});if(error||!data)throw error||Error('Prévia indisponível');P(data)}catch{setFeedback('O convite continua válido, mas a prévia personalizada está indisponível.')}finally{B(false)}};
 const field=React.useRef(null);
 const copy=async value=>{
  try{
   await navigator.clipboard.writeText(value);
   setFeedback(value===url?'Link copiado.':'Código copiado.');
  }catch{
   field.current?.focus();field.current?.select();
   setFeedback('Selecione o link ou o código e copie manualmente.');
  }
 };
 return <div className="jl-invites">
  <button className="jl-action" type="button" onClick={openInvite} disabled={preparing} aria-expanded={open}><RoomIcon name="invite"/>Convidar</button>
  {open&&<div className="jl-invite-box">
    <strong>Convite para o grupo</strong>
    <p>Quem entrar terá acesso às campanhas desse grupo. O link mostra o nome, o sistema e o banner da campanha em aplicativos de mensagem.</p>
    <input ref={field} aria-label="Link de convite" value={preparing?"Preparando prévia…":url} readOnly onFocus={e=>e.target.select()}/>
    <div className="jl-line"><button type="button" className="jl-action jl-main" disabled={preparing} onClick={()=>copy(url)}>Copiar link</button>
     <button type="button" className="jl-action" onClick={()=>copy(code)}>Copiar código</button><code>{code}</code></div>
    <span role="status">{feedback}</span>
  </div>}
 </div>;
}

const moreInfo={
 'ordem-operacoes':'Preparação privada, pistas e documentos da equipe',
 oficina:'Recibos, lojas, itens e correspondência da campanha',
 anotacoes:'Notas da mesa',investigacao:'Pistas e descobertas',relatorios:'Registros das sessões',
 mapamental:'Conexões privadas do mestre',biblioteca:'Materiais compartilhados',tabelas:'Sorteios da campanha',
 resumo:'Dados da campanha e regras rápidas'
};

function MoreTools({items,go,storeKey,isDm}){
 const [editing,edit]=React.useState(false);
 const [hidden,setHidden]=React.useState(()=>{
  try{const ids=JSON.parse(localStorage.getItem(storeKey));return Array.isArray(ids)?ids:[]}catch{return []}
 });
 const toggle=id=>{
  const next=hidden.includes(id)?hidden.filter(x=>x!==id):[...hidden,id];
  setHidden(next);
  try{localStorage.setItem(storeKey,JSON.stringify(next))}catch{}
 };
 return <section className="jl-extra">
  <div className="jl-line"><h3>Ferramentas</h3>{isDm&&<button type="button" className="jl-action" aria-pressed={editing} onClick={()=>edit(!editing)}>{editing?'Concluir':'Personalizar'}</button>}</div>
  {editing&&<p>Escolha os atalhos que deseja ver neste aparelho. Essa escolha só vale para você.</p>}
  <div className="jl-tool-grid">{items.map(([key,title])=>{
   if(editing&&key!=='resumo')return <label key={key}><input type="checkbox" checked={!hidden.includes(key)} onChange={()=>toggle(key)}/>{title}</label>;
   if(isDm&&hidden.includes(key)&&key!=='resumo')return null;
   return <button type="button" key={key} onClick={()=>go(key)}><strong>{title}</strong><span>{moreInfo[key]}</span></button>
  })}</div>
 </section>;
}

const query='(max-width: 760px)';
function listen(fn){
 const media=window.matchMedia(query);
 media.addEventListener('change',fn);
 return ()=>media.removeEventListener('change',fn);
}
export function CampaignControls({sections,tab,go,isDm,storeKey,night,'aria-label':navLabel}){
 const small=React.useSyncExternalStore(listen,()=>window.matchMedia(query).matches,()=>false);
 const [collapsed,setCollapsed]=React.useState(false);
 const current=selectedSection(sections,tab);
 const more=current.id==='mais';
 const bar=<nav aria-label={navLabel} className={'jl-dock'+(night?' jl-dark':'')+(small?' jl-bottom':'')}>
   {sections.map(({id,label,pages})=><button key={id} type="button" aria-pressed={id===current.id}
    onClick={()=>{setCollapsed(false);go(pages[0][0])}}><RoomIcon name={id}/><span>{label}</span></button>)}
 </nav>;
 return <>
  {small?createPortal(bar,document.body):bar}
  {tab==='mais'?<MoreTools items={current.pages.slice(1)} go={go} isDm={isDm} storeKey={storeKey}/>:
   more?<div className="jl-line"><button className="jl-action" type="button" onClick={()=>go('mais')}><RoomIcon name="back"/>Ferramentas</button></div>:
   current.pages.length>1&&<div className="jl-sections" role="group" aria-label={current.label}>
    {current.pages.filter(([key])=>!collapsed||key===tab).map(([key,label])=>
     <button key={key} type="button" aria-pressed={key===tab} onClick={()=>go(key)}>{label}</button>)}
    <button type="button" className="jl-fold" aria-label={collapsed?'Mostrar atalhos':'Recolher atalhos'} aria-expanded={!collapsed} onClick={()=>setCollapsed(!collapsed)}><RoomIcon name={collapsed?'down':'up'}/></button>
   </div>}
 </>;
}
