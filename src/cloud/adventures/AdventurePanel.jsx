import * as React from 'react';
import {MODELOS_DRAGONBANE_BESTIARIO,MODELOS_DRAGONBANE_VARIANTES,MODELOS_DRAGONBANE_SOLO} from '../../systems/dragonbane/bestiaryCatalog.js';
import {getDmMindmap,saveDmMindmap} from '../jornadasCloud.js';
import {readMindmapBoards,packMindmapBoards,MINDMAP_BOARD_LIMIT} from '../mindmapBoards.js';
import {getJourneySheetSummary} from '../journeySheetSummary.js';
import {CharacterMiniSheet} from '../SheetQuickView.jsx';
import {ADVENTURE_OPTIONS,adventureSelectionKey,readSelection,demoAdventureKey,readAdventure,adventureSheetIds,sceneStates,newScene,removeScene,adventureBoard} from './adventureDraft.js';
import './adventure.css';

const catalog=[...MODELOS_DRAGONBANE_BESTIARIO,...MODELOS_DRAGONBANE_VARIANTES,...MODELOS_DRAGONBANE_SOLO];
const tabs=[['roteiro','Roteiro'],['fichas','NPCs e ameaças'],['notes','Anotações']];
const notesFields=[['locations','Locais'],['clues','Pistas e documentos'],['rewards','Recompensas'],['notes','Anotações da sessão']];
const types=[['evento','Cena / evento'],['local','Local'],['pessoa','NPC'],['pista','Pista'],['objeto','Objeto'],['segredo','Segredo'],['grupo','Facção']];
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const isDb=s=>s?.system==='dragonbane';
function Details({sheet}){
 const p=sheet?.payload||{};
 const lines=[['Ferocidade',p.ferocidade],['Movimento',p.movimento],['Armadura',p.armadura||p.armaduraTipica?.nome],['Fonte',p.fonte],['Página',p.pagina]].filter(x=>x[1]!==undefined&&x[1]!=='');
 const attacks=[...(p.ataques||[]),...(p.armas||[])];
 return <details className="adv-details"><summary>Dados de combate e referência</summary><div className="adv-stats">{lines.map(([k,v])=><div key={k}><small>{k}</small><strong>{String(v)}</strong></div>)}</div>{attacks.length>0&&<ul>{attacks.map((a,i)=><li key={i}>{[a.nome,a.descricao,a.pericia!==undefined?'Perícia '+a.pericia:null,a.dano].filter(Boolean).join(' · ')}</li>)}</ul>}{p.notas&&<p>{p.notas}</p>}</details>
}
export default function AdventurePanel(props){
 const [option,setOption]=React.useState(()=>readSelection(props.campaignId,sessionStorage));
 const select=value=>{if(!ADVENTURE_OPTIONS.some(a=>a.id===value))return;setOption(value);try{sessionStorage.setItem(adventureSelectionKey(props.campaignId),value)}catch{}};
 return <section className="campaign-workspace adventure-workspace">
  <header className="adv-picker"><div><h3>Aventuras</h3><small>Dragonbane · Somente mestre</small></div><label>Selecionar aventura<select value={option} disabled={props.busy} onChange={e=>select(e.target.value)}>{ADVENTURE_OPTIONS.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label></header>
  <AdventurePreparation key={props.campaignId+':'+option} {...props} option={option}/>
 </section>
}
function AdventurePreparation({campaignId,option,dmLinks,dmSheets,onLink,onOpenSheet,onImport,onMap,onTab,busy}){
 const [data,setData]=React.useState(()=>readAdventure(campaignId,sessionStorage,option));
 const [view,setView]=React.useState('roteiro'),[saving,B]=React.useState(false),[error,E]=React.useState('');
 const [openScene,OS]=React.useState(()=>data.scenes[0]?.id||''),[editScene,ES]=React.useState('');
 const [query,Q]=React.useState(''),[catalogOpen,C]=React.useState(false),[selectedModel,M]=React.useState(''),[sheetChoice,S]=React.useState('');
 const selected=selectedModel===''?null:catalog[Number(selectedModel)];
 const linked=dmLinks.filter(r=>isDb(r.sheets)),assigned=adventureSheetIds(data);
 const adventureSheets=linked.filter(r=>assigned.includes(r.sheet_id)),available=dmSheets.filter(s=>isDb(s)&&!assigned.includes(s.id));
 const choices=[...linked.filter(r=>!assigned.includes(r.sheet_id)).map(r=>r.sheets),...available.filter(s=>!linked.some(r=>r.sheet_id===s.id))];
 const update=fn=>setData(fn);
 React.useEffect(()=>{try{sessionStorage.setItem(demoAdventureKey(campaignId,option),JSON.stringify(data))}catch{E('Não foi possível salvar neste navegador.')}},[data,campaignId,option]);
 const field=(key,value)=>update(d=>({...d,[key]:value}));
 const patch=(id,values)=>update(d=>({...d,scenes:d.scenes.map(s=>s.id===id?{...s,...values}:s)}));
 const assign=id=>{if(id)update(d=>({...d,sheetIds:[...new Set([...(d.sheetIds||[]),id])]}))};
 const removeAssignment=id=>update(d=>({...d,sheetIds:(d.sheetIds||[]).filter(s=>s!==id),scenes:d.scenes.map(s=>({...s,sheets:s.sheets.filter(sid=>sid!==id)}))}));
 const linkChoice=async()=>{if(!sheetChoice||busy)return;const id=linked.some(r=>r.sheet_id===sheetChoice)?sheetChoice:await onLink(sheetChoice);if(id){assign(id);S('')}};
 const generate=async()=>{
  if(saving||!data.scenes.length)return;B(true);E('');
  try{
   const old=await getDmMindmap(campaignId),boards=readMindmapBoards(old);
   if(boards.length>=MINDMAP_BOARD_LIMIT)throw Error('Limite de abas atingido. Exclua uma aba de mapa que não precisa mais.');
   const board=adventureBoard(data,crypto.randomUUID()),next=packMindmapBoards([...boards,board]);
   await saveDmMindmap(campaignId,next.nodes,next.links,old.updated_at||null,{main_title:next.main_title,boards:next.boards});onMap(board.id);
  }catch(e){E(e.message||'Não foi possível gerar a aba.')}finally{B(false)}
 };
 const progress=data.scenes.filter(s=>s.state==='Concluída').length;
 const filtered=catalog.map((m,i)=>({m,i})).filter(({m})=>fold([m.nome,m.grupo,m.fonte].join(' ')).includes(fold(query)));
 const names=Object.fromEntries(data.scenes.map(s=>[s.id,s.title]));
 const addScene=()=>{const id=crypto.randomUUID();update(d=>({...d,scenes:[...d.scenes,newScene(id)]}));OS(id);ES(id)};
 return <>
  <div className="adv-summary">
   <div className="adv-section-head"><div><h4>{data.title||'Sem título'}</h4>{data.reference&&<small>{data.reference}</small>}</div><button type="button" className="campaign-workspace__primary" disabled={saving||!data.scenes.length} onClick={generate}>{saving?'Gerando…':'Gerar mapa mental'}</button></div>
   <div className="adv-progress"><small>{progress} de {data.scenes.length} etapas concluídas</small><progress max={Math.max(data.scenes.length,1)} value={progress}/></div>
   {data.summary&&<p className="adv-synopsis">{data.summary}</p>}
   <details className="adv-details adv-meta"><summary>Editar dados da aventura</summary><div className="adv-fields"><label>Título<input value={data.title} maxLength={120} onChange={e=>field('title',e.target.value)}/></label><label>Fonte / capítulo / página<input value={data.reference} maxLength={300} onChange={e=>field('reference',e.target.value)}/></label><label>Resumo<textarea rows={3} maxLength={5000} value={data.summary} onChange={e=>field('summary',e.target.value)}/></label></div></details>
  </div>
  <nav className="adv-tabs" aria-label="Seções da aventura">{tabs.map(([k,label])=><button key={k} type="button" aria-pressed={view===k} onClick={()=>setView(k)}>{label}</button>)}</nav>
  {error&&<p role="alert" className="adv-notice">{error}</p>}
  {view==='roteiro'&&<>
   <div className="adv-section-head"><h4>Etapas da aventura</h4><button type="button" disabled={data.scenes.length>=18} onClick={addScene}>＋ Nova etapa</button></div>
   <div className="adv-scene-list">{data.scenes.map(s=>{
    const expanded=openScene===s.id,editing=editScene===s.id;
    return <article key={s.id} className={'adv-step'+(s.state==='Concluída'?' is-done':'')}>
     <div className="adv-step-line"><button type="button" className="adv-step-toggle" aria-expanded={expanded} onClick={()=>{OS(expanded?'':s.id);ES('')}}><span className="adv-step-dot" aria-hidden="true">{s.state==='Concluída'?'✓':'○'}</span><span><strong>{s.title||'Sem título'}</strong><small>{s.state}</small></span><span className="adv-chevron" aria-hidden="true">{expanded?'⌃':'⌄'}</span></button><button type="button" aria-pressed={s.state==='Concluída'} onClick={()=>patch(s.id,{state:s.state==='Concluída'?'Pendente':'Concluída'})}>{s.state==='Concluída'?'Reabrir':'Concluir'}</button></div>
     {expanded&&<div className="adv-step-body">
      {editing?<div className="adv-fields"><label>Título<input maxLength={120} value={s.title} onChange={e=>patch(s.id,{title:e.target.value})}/></label><div className="adv-overview"><label>Tipo<select value={s.type} onChange={e=>patch(s.id,{type:e.target.value})}>{types.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>Estado<select value={s.state} onChange={e=>patch(s.id,{state:e.target.value})}>{sceneStates.map(t=><option key={t}>{t}</option>)}</select></label></div><label>O que pode acontecer<textarea rows={4} maxLength={2800} value={s.note} onChange={e=>patch(s.id,{note:e.target.value})}/></label></div>:<p className="adv-scene-note">{s.note||'Nenhuma anotação nesta etapa.'}</p>}
      {(s.next.length>0||editing)&&<div><strong className="adv-label">Caminhos</strong><div className="adv-chips">{s.next.map(id=>editing?<button key={id} type="button" title="Remover caminho" onClick={()=>patch(s.id,{next:s.next.filter(n=>n!==id)})}>→ {names[id]||id} ×</button>:<button key={id} type="button" onClick={()=>OS(id)}>→ {names[id]||id}</button>)}</div>
       {editing&&<select aria-label={'Adicionar caminho a '+s.title} value="" onChange={e=>{if(e.target.value)patch(s.id,{next:[...s.next,e.target.value]})}}><option value="">＋ Conectar etapa</option>{data.scenes.filter(t=>t.id!==s.id&&!s.next.includes(t.id)).map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select>}</div>}
      {(s.sheets.length>0||editing)&&<div><strong className="adv-label">Fichas nesta etapa</strong><div className="adv-chips">{s.sheets.map(id=>{const row=linked.find(r=>r.sheet_id===id);return <div key={id} className="adv-chip">{row?<button type="button" onClick={()=>onOpenSheet(row)}>{getJourneySheetSummary(row).name}</button>:<small>Ficha não vinculada</small>}{editing&&<button type="button" aria-label="Retirar ficha da etapa" onClick={()=>patch(s.id,{sheets:s.sheets.filter(n=>n!==id)})}>×</button>}</div>})}</div>
       {editing&&<select value="" aria-label={'Associar ficha a '+s.title} onChange={e=>{if(e.target.value){assign(e.target.value);patch(s.id,{sheets:[...s.sheets,e.target.value]})}}}><option value="">＋ Associar ficha</option>{linked.filter(r=>!s.sheets.includes(r.sheet_id)).map(r=><option key={r.sheet_id} value={r.sheet_id}>{getJourneySheetSummary(r).name}</option>)}</select>}</div>}
      <div className="adv-section-head"><button type="button" onClick={()=>ES(editing?'':s.id)}>{editing?'Concluir edição':'Editar etapa'}</button>{editing&&<button type="button" className="adv-remove" onClick={()=>{if(confirm('Excluir a etapa e seus caminhos?')){update(d=>removeScene(d,s.id));OS('');ES('')}}}>Excluir etapa</button>}</div>
     </div>}
    </article>
   })}</div>
   {!data.scenes.length&&<p>Crie a primeira etapa para organizar seu roteiro.</p>}
  </>}
  {view==='fichas'&&<>
   <div className="adv-section-head"><h4>Fichas desta aventura ({adventureSheets.length})</h4><button type="button" onClick={()=>onTab('combate')}>Abrir combate</button></div>
   <div className="adv-sheets">{adventureSheets.map(row=><div className="adv-sheet" key={row.sheet_id}><CharacterMiniSheet row={row} ownerLabel="Mestre" onView={()=>onOpenSheet(row)}/><Details sheet={row.sheets}/><small>Etapas: {data.scenes.filter(s=>s.sheets.includes(row.sheet_id)).map(s=>s.title).join(', ')||'Nenhuma'}</small><button type="button" onClick={()=>{if(confirm('Retirar esta ficha da aventura? A ficha continuará na campanha.'))removeAssignment(row.sheet_id)}}>Retirar da aventura</button></div>)}</div>
   {!adventureSheets.length&&<p>Nenhuma ficha associada. Adicione as ameaças e NPCs que pretende usar nesta aventura.</p>}
   <details className="adv-details adv-meta"><summary>＋ Usar ficha da campanha ou da conta</summary><div className="adv-fields"><label>Escolher ficha<select value={sheetChoice} onChange={e=>S(e.target.value)}><option value="">Selecionar</option>{choices.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><button type="button" disabled={busy||!sheetChoice||!choices.some(s=>s.id===sheetChoice)} onClick={linkChoice}>Adicionar à aventura</button></div></details>
   <button type="button" aria-expanded={catalogOpen} onClick={()=>C(!catalogOpen)}>{catalogOpen?'Fechar bestiário':'＋ Adicionar do bestiário'}</button>
   {catalogOpen&&<div className="adv-catalog"><label>Buscar modelo<input type="search" value={query} onChange={e=>{Q(e.target.value);M('')}} placeholder="Nome, grupo ou fonte"/></label><label>Modelo ({filtered.length})<select value={selectedModel} onChange={e=>M(e.target.value)}><option value="">Escolher modelo</option>{filtered.map(({m,i})=><option key={i} value={i}>{m.nome} · {m.type==='pnj'?'NPC':'Ameaça'} · p. {m.pagina}</option>)}</select></label>
   {selected&&<><Details sheet={{payload:selected}}/><button type="button" className="campaign-workspace__primary" disabled={busy} onClick={async()=>{const id=await onImport(selected);if(id){assign(id);M('');C(false)}}}>Criar cópia e adicionar</button></>}</div>}
  </>}
  {view==='notes'&&<><div className="adv-section-head"><h4>Anotações da aventura</h4><button type="button" onClick={()=>onTab('biblioteca')}>Materiais</button></div>{notesFields.map(([key,label])=><details key={key} className="adv-note"><summary>{label}{data[key]?' · preenchido':''}</summary><textarea aria-label={label} value={data[key]||''} maxLength={12000} rows={6} onChange={e=>field(key,e.target.value)} placeholder="Adicione suas anotações e links aqui."/></details>)}</>}
  <small className="adv-footer">Modelo editável de preparação, não o roteiro oficial. Alterações salvas nesta aba.</small>
 </>
}
