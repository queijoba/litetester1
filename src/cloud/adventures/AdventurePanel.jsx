import * as React from 'react';
import {MODELOS_DRAGONBANE_BESTIARIO,MODELOS_DRAGONBANE_VARIANTES,MODELOS_DRAGONBANE_SOLO} from '../../systems/dragonbane/bestiaryCatalog.js';
import {getDmMindmap,saveDmMindmap} from '../jornadasCloud.js';
import {readMindmapBoards,packMindmapBoards,MINDMAP_BOARD_LIMIT} from '../mindmapBoards.js';
import {getJourneySheetSummary} from '../journeySheetSummary.js';
import {CharacterMiniSheet} from '../SheetQuickView.jsx';
import {demoAdventureKey,readAdventure,sceneStates,newScene,removeScene,adventureBoard,DEMO_ADVENTURE_ID} from './adventureDraft.js';
import './adventure.css';
const catalog=[...MODELOS_DRAGONBANE_BESTIARIO,...MODELOS_DRAGONBANE_VARIANTES,...MODELOS_DRAGONBANE_SOLO];
const tabs=[['roteiro','Roteiro'],['fichas','NPCs e ameaças'],['locations','Locais'],['clues','Pistas e documentos'],['rewards','Recompensas'],['notes','Anotações']];
const types=[['evento','Cena / evento'],['local','Local'],['pessoa','NPC'],['pista','Pista'],['objeto','Objeto'],['segredo','Segredo'],['grupo','Facção']];
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const isDb=s=>s?.system==='dragonbane';
function Details({sheet}){
 const p=sheet?.payload||{};
 const lines=[['Ferocidade',p.ferocidade],['Movimento',p.movimento],['Armadura',p.armadura||p.armaduraTipica?.nome],['Fonte',p.fonte],['Página',p.pagina]].filter(x=>x[1]!==undefined&&x[1]!=='');
 const attacks=[...(p.ataques||[]),...(p.armas||[])];
 return <details className="adv-details"><summary>Dados de combate e referência</summary><div className="adv-stats">{lines.map(([k,v])=><div key={k}><small>{k}</small><strong>{String(v)}</strong></div>)}</div>{attacks.length>0&&<ul>{attacks.map((a,i)=><li key={i}>{[a.nome,a.descricao,a.pericia!==undefined?'Perícia '+a.pericia:null,a.dano].filter(Boolean).join(' · ')}</li>)}</ul>}{p.notas&&<p>{p.notas}</p>}</details>
}
export default function AdventurePanel({campaignId,dmLinks,dmSheets,onLink,onOpenSheet,onImport,onMap,onTab,busy}){
 const [data,setData]=React.useState(()=>readAdventure(campaignId,sessionStorage));
 const [view,setView]=React.useState('roteiro'),[feedback,setFeedback]=React.useState(''),[saving,B]=React.useState(false),[error,E]=React.useState('');
 const [query,Q]=React.useState(''),[catalogOpen,C]=React.useState(false),[selectedModel,M]=React.useState(''),[sheetChoice,S]=React.useState('');
 const selected=catalog[Number(selectedModel)];const linked=dmLinks.filter(r=>isDb(r.sheets));const available=dmSheets.filter(s=>isDb(s)&&!linked.some(r=>r.sheet_id===s.id));
 const update=fn=>{setData(fn);setFeedback('')};
 React.useEffect(()=>{try{sessionStorage.setItem(demoAdventureKey(campaignId),JSON.stringify(data));E('');setFeedback('Alterações salvas nesta aba.')}catch{E('Não foi possível salvar neste navegador.')}},[data,campaignId]);
 const field=(key,value)=>update(d=>({...d,[key]:value}));
 const patch=(id,values)=>update(d=>({...d,scenes:d.scenes.map(s=>s.id===id?{...s,...values}:s)}));
 const generate=async()=>{
  if(saving||!data.scenes.length)return;B(true);E('');
  try{
   const old=await getDmMindmap(campaignId),boards=readMindmapBoards(old);
   if(boards.length>=MINDMAP_BOARD_LIMIT)throw Error('O limite de abas foi atingido. Exclua uma aba que não precisa mais.');
   const board=adventureBoard(data,crypto.randomUUID()),next=packMindmapBoards([...boards,board]);
   await saveDmMindmap(campaignId,next.nodes,next.links,old.updated_at||null,{main_title:next.main_title,boards:next.boards});
   onMap(board.id);
  }catch(e){E(e.message||'Não foi possível gerar a aba.')}finally{B(false)}
 };
 const progress=data.scenes.filter(s=>s.state==='Concluída').length;
 const filtered=catalog.map((m,i)=>({m,i})).filter(({m})=>fold([m.nome,m.grupo,m.fonte].join(' ')).includes(fold(query)));
 const names=Object.fromEntries(data.scenes.map(s=>[s.id,s.title]));
 return <section className="campaign-workspace adventure-workspace">
  <header className="adv-header"><div><small>Dragonbane · Preparação privada · Demonstração</small><h3>Central da aventura</h3><p>Organize o roteiro sem expor as informações aos jogadores.</p></div><button type="button" className="campaign-workspace__primary" disabled={saving||!data.scenes.length} onClick={generate}>{saving?'Gerando…':'Gerar aba no mapa mental'}</button></header>
  <div className="adv-overview"><label>Título da aventura<input value={data.title} maxLength={120} onChange={e=>field('title',e.target.value)}/></label><label>Fonte / capítulo / página<input value={data.reference} maxLength={300} onChange={e=>field('reference',e.target.value)} placeholder="Livro e página para consulta"/></label>
  <label className="adv-wide">Resumo do mestre<textarea rows={3} maxLength={5000} value={data.summary} onChange={e=>field('summary',e.target.value)}/></label>
  <div className="adv-progress adv-wide"><strong>{progress}/{data.scenes.length} etapas concluídas</strong><progress max={Math.max(data.scenes.length,1)} value={progress}/><small>{feedback}</small></div></div>
  {campaignId===DEMO_ADVENTURE_ID&&<p className="adv-notice">Exemplo editável de preparação, não uma transcrição da aventura oficial. Consulte seu Livro de Aventuras para preencher os encontros e páginas específicos.</p>}
  {error&&<p role="alert" className="adv-notice">{error}</p>}
  <nav className="adv-tabs" aria-label="Seções da aventura">{tabs.map(([k,label])=><button key={k} type="button" aria-pressed={view===k} onClick={()=>setView(k)}>{label}</button>)}</nav>
  {view==='roteiro'&&<>
   <div className="adv-section-head"><h4>Etapas e caminhos</h4><button type="button" disabled={data.scenes.length>=18} onClick={()=>update(d=>({...d,scenes:[...d.scenes,newScene(crypto.randomUUID())]}))}>＋ Nova etapa</button></div>
   <div className="adv-scenes">{data.scenes.map((s,i)=><article key={s.id} className="adv-scene">
    <div className="adv-scene-head"><strong>Etapa {i+1}</strong><select aria-label={'Estado de '+s.title} value={s.state} onChange={e=>patch(s.id,{state:e.target.value})}>{sceneStates.map(t=><option key={t}>{t}</option>)}</select></div>
    <label>Título<input maxLength={120} value={s.title} onChange={e=>patch(s.id,{title:e.target.value})}/></label>
    <label>Tipo<select value={s.type} onChange={e=>patch(s.id,{type:e.target.value})}>{types.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <label>O que pode acontecer<textarea rows={4} maxLength={2800} value={s.note} onChange={e=>patch(s.id,{note:e.target.value})}/></label>
    <div><strong>Caminhos possíveis</strong><div className="adv-chips">{s.next.map(id=><button key={id} type="button" title="Remover caminho" onClick={()=>patch(s.id,{next:s.next.filter(n=>n!==id)})}>→ {names[id]||id} ×</button>)}</div>
    <select aria-label={'Adicionar caminho a '+s.title} value="" onChange={e=>{if(e.target.value)patch(s.id,{next:[...s.next,e.target.value]})}}><option value="">＋ Conectar etapa</option>{data.scenes.filter(t=>t.id!==s.id&&!s.next.includes(t.id)).map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></div>
    <div><strong>Fichas nesta etapa</strong><div className="adv-chips">{s.sheets.map(id=>{const row=linked.find(r=>r.sheet_id===id);return <div key={id} className="adv-chip">{row?<button type="button" onClick={()=>onOpenSheet(row)}>{getJourneySheetSummary(row).name}</button>:<small>Ficha não vinculada</small>}<button type="button" aria-label="Retirar ficha da etapa" onClick={()=>patch(s.id,{sheets:s.sheets.filter(n=>n!==id)})}>×</button></div>})}</div>
    <select value="" aria-label={'Vincular ficha a '+s.title} onChange={e=>{if(e.target.value)patch(s.id,{sheets:[...s.sheets,e.target.value]})}}><option value="">＋ Associar ficha da campanha</option>{linked.filter(r=>!s.sheets.includes(r.sheet_id)).map(r=><option key={r.sheet_id} value={r.sheet_id}>{getJourneySheetSummary(r).name}</option>)}</select></div>
    <button type="button" className="adv-remove" onClick={()=>{if(confirm('Excluir a etapa e seus caminhos?'))update(d=>removeScene(d,s.id))}}>Excluir etapa</button>
   </article>)}</div>
   {!data.scenes.length&&<p>Crie uma etapa para começar a organizar seu roteiro.</p>}
   <p className="adv-notice">O mapa é criado em uma nova aba com uma cópia das etapas e conexões atuais. Nenhuma aba anterior será sobrescrita.</p>
  </>}
  {view==='fichas'&&<>
   <div className="adv-section-head"><h4>Fichas disponíveis na campanha ({linked.length})</h4><button type="button" onClick={()=>onTab('combate')}>Abrir combate</button></div>
   <div className="adv-sheets">{linked.map(row=><div className="adv-sheet" key={row.sheet_id}><CharacterMiniSheet row={row} ownerLabel="Mestre" onView={()=>onOpenSheet(row)}/><Details sheet={row.sheets}/><small>Etapas: {data.scenes.filter(s=>s.sheets.includes(row.sheet_id)).map(s=>s.title).join(', ')||'Nenhuma'}</small></div>)}</div>
   {!linked.length&&<p>Nenhuma ficha vinculada. Selecione uma ficha existente ou crie uma cópia do bestiário.</p>}
   <div className="adv-overview"><label>Vincular ficha existente<select value={sheetChoice} onChange={e=>S(e.target.value)}><option value="">Escolher ficha</option>{available.map(s=><option value={s.id} key={s.id}>{s.name}</option>)}</select></label><button type="button" disabled={busy||!sheetChoice||!available.some(s=>s.id===sheetChoice)} onClick={async()=>{await onLink(sheetChoice);S('')}}>＋ Vincular à campanha</button></div>
   <button type="button" aria-expanded={catalogOpen} onClick={()=>C(!catalogOpen)}>{catalogOpen?'Fechar bestiário':'＋ Escolher do bestiário Dragonbane'}</button>
   {catalogOpen&&<div className="adv-catalog"><label>Buscar modelo<input type="search" value={query} onChange={e=>{Q(e.target.value);M('')}} placeholder="Nome, grupo ou fonte"/></label><label>Modelo ({filtered.length})<select value={selectedModel} onChange={e=>M(e.target.value)}><option value="">Escolher modelo</option>{filtered.map(({m,i})=><option key={i} value={i}>{m.nome} · {m.type==='pnj'?'NPC':'Ameaça'} · p. {m.pagina}</option>)}</select></label>
   {selectedModel!==''&&selected&&<><Details sheet={{payload:selected}}/><p>Uma cópia editável será vinculada à campanha. Confira no livro os dados de referência que estejam incompletos.</p><button type="button" className="campaign-workspace__primary" disabled={busy} onClick={async()=>{await onImport(selected);M('')}}>Criar cópia e vincular</button></>}</div>}
  </>}
  {!['roteiro','fichas'].includes(view)&&<div className="adv-note"><label>{tabs.find(([k])=>k===view)?.[1]}<textarea value={data[view]} maxLength={12000} rows={12} onChange={e=>field(view,e.target.value)} placeholder="Adicione suas referências, anotações e links aqui."/></label><button type="button" onClick={()=>onTab('biblioteca')}>Abrir materiais da campanha</button></div>}
 </section>
}
