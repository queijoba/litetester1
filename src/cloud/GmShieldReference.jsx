import * as React from 'react';
import {LIMBO_ENABLED,LIMBO_SYSTEM} from '../systems/guardioesLimbo/model.js';
import {GM_SHIELD_TABLES,shieldColumnCount,shieldSectionSpan,shieldRowSpan,DND_SHIELD_CATEGORIES,filterShieldSections} from './gmShieldTables.js';
import {GM_SHIELDS,getGmShieldKey} from './gmShieldCatalog.js';
import {GM_MODULES,enabledShieldModules,drivePreview} from './gmShieldModules.js';
import {useCustomShieldTabs,CustomShieldEditor} from './ShieldCustomTabs.jsx';
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export default function GmShieldReference({system,board={},campaignId,onPatch,onSave,busy=false}){
 const [chosen,setChosen]=React.useState(getGmShieldKey(system)||''),[source,setSource]=React.useState(''),[query,Q]=React.useState(''),[localPdf,LP]=React.useState(''),[opened,O]=React.useState(()=>getGmShieldKey(system)==='dnd5e'?null:['base-0']),[category,setCategory]=React.useState('testes'),[manage,M]=React.useState(false),[moduleQuery,MQ]=React.useState('');
 const store=useCustomShieldTabs(campaignId),pdfRef=React.useRef(null),gridRef=React.useRef(null),tableDialog=React.useRef(null);
 const [columnCount,C]=React.useState(2),[largeTable,LT]=React.useState(null);
 React.useEffect(()=>{const el=gridRef.current;if(!el)return;const update=()=>C(shieldColumnCount(el.clientWidth,window.matchMedia('(pointer: coarse) and (hover: none)').matches?Math.min(window.innerWidth,767):window.innerWidth));update();const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(update):null;ro?.observe(el);window.addEventListener('resize',update);return()=>{ro?.disconnect();window.removeEventListener('resize',update)}},[]);
 // Measure each independent card, keeping gaps small even next to long tables.
 React.useLayoutEffect(()=>{
  const grid=gridRef.current;if(!grid)return;
  const cards=Array.from(grid.children);
  const measure=()=>{const style=getComputedStyle(grid),row=parseFloat(style.gridAutoRows)||4,gap=parseFloat(style.rowGap)||0;for(const card of cards){const span=shieldRowSpan(card.getBoundingClientRect().height,row,gap);const next='span '+span;if(card.style.gridRowEnd!==next)card.style.gridRowEnd=next}};
  measure();const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;cards.forEach(card=>observer?.observe(card));window.addEventListener('resize',measure);return()=>{observer?.disconnect();window.removeEventListener('resize',measure)};
 });
 React.useEffect(()=>{if(largeTable&&!tableDialog.current?.open)tableDialog.current?.showModal()},[largeTable]);
 React.useEffect(()=>{setChosen(getGmShieldKey(system)||'');setSource('');LP('');Q('');setCategory('testes');O(getGmShieldKey(system)==='dnd5e'?null:['base-0'])},[system]);
 React.useEffect(()=>()=>{if(localPdf)URL.revokeObjectURL(localPdf)},[localPdf]);
 const entry=chosen?GM_SHIELDS[chosen]:null,modules=GM_MODULES[chosen]||[],enabled=enabledShieldModules(board,chosen);
 const shownModules=modules.filter(v=>normalize([v.title,v.source,v.kind].join(' ')).includes(normalize(moduleQuery.trim())));
 const change=(id,checked)=>onPatch?.({shieldModules:{...(board.shieldModules||{}),[chosen]:checked?[...new Set([...enabled,id])]:enabled.filter(v=>v!==id)}});
 const open=id=>O(prev=>{const list=resolvedOpened(prev);return list.includes(id)?list:[...list,id]});
 const toggle=id=>O(prev=>{const list=resolvedOpened(prev);return list.includes(id)?list.filter(x=>x!==id):[...list,id]});
 const showPdf=(url,scroll=false)=>{LP('');setSource(url);open('pdf');if(scroll)requestAnimationFrame(()=>pdfRef.current?.scrollIntoView({behavior:'smooth',block:'start'}));};
 const displayed=localPdf||drivePreview(source);
 const basic=(entry?.groups||[]).map((g,i)=>({...g,id:'base-'+i}));
 const extras=modules.filter(v=>enabled.includes(v.id)).map(v=>({...v,id:'extra-'+v.id,category:'extras'}));
 const custom=store.tabs.map(t=>({...t,title:t.title||'Nova aba',id:'custom-'+t.id,customId:t.id,category:'privadas'}));
 const nativeTables=(GM_SHIELD_TABLES[chosen]||[]).map((t,i)=>({...t,id:'table-'+i,native:true}));
 const tabs=[...basic,...nativeTables,...extras,...custom,{id:'pdf',title:'PDF original completo'}];
 const term=normalize(query.trim());
 const isDnd=chosen==='dnd5e';
 const visible=filterShieldSections(tabs,isDnd?category:null,query);
 const activeColumns=isDnd?Math.min(columnCount,Math.max(1,visible.filter(t=>t.id!=='pdf').length)):columnCount;
 const resolvedOpened=prev=>prev??tabs.filter(t=>t.id!=='pdf').map(t=>t.id);
 const chooseCategory=id=>{setCategory(id);Q('');O(prev=>resolvedOpened(prev).includes('pdf')?[...tabs.filter(t=>t.id!=='pdf').map(t=>t.id),'pdf']:null)};
 const changeQuery=value=>{Q(value);if(isDnd)O(prev=>resolvedOpened(prev).includes('pdf')?[...tabs.filter(t=>t.id!=='pdf').map(t=>t.id),'pdf']:null)};

 const renderTable=t=><div className="gm-table-scroll gm-native-table"><table><thead><tr>{t.columns.map((h,i)=><th scope="col" key={i}>{h}</th>)}</tr></thead><tbody>{t.rows.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody></table></div>;
 const ruleTable=items=><dl className="gm-rule-table">{items.map(([l,d],i)=><div key={i}><dt>{l}</dt><dd>{d}</dd></div>)}</dl>;
 const section=(t)=>{const isOpen=resolvedOpened(opened).includes(t.id)||!isDnd&&!!term&&t.id!=='pdf';return <details key={t.id} ref={t.id==='pdf'?pdfRef:undefined} open={isOpen} style={t.id==='pdf'?undefined:{gridColumnEnd:'span '+shieldSectionSpan(t,isOpen,activeColumns)}} className={'gm-multi-section '+(t.id.startsWith('extra-')?'gm-extra-tab':t.customId?'gm-personal-tab':'')}><summary onClick={e=>{e.preventDefault();if(!isDnd&&term&&t.id!=='pdf'){Q('');O(prev=>resolvedOpened(prev).filter(v=>v!==t.id));return}toggle(t.id);if(t.id==='pdf'&&!isOpen&&!source&&!localPdf)setSource(entry?.url||'')}}>{t.title}{t.source&&<small>{t.source}</small>}</summary><div className="gm-multi-body">
 {t.id==='pdf'?<><h4>{source&&source!==entry?.url?modules.find(v=>v.url===source)?.source||'Documento complementar':entry?.source||'Documento de referência'}</h4>{entry?.url&&<button type="button" onClick={()=>showPdf(entry.url)}>Consultar escudo / livro original</button>}<label>Consultar meu PDF local<input type="file" accept="application/pdf,.pdf" onChange={e=>{const f=e.target.files?.[0];if(f&&(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf'))){LP(URL.createObjectURL(f));setSource('')}e.target.value=''}}/></label>{isOpen&&displayed&&<div className="gm-pdf-view"><div className="gm-pdf-actions"><strong>{localPdf?'PDF local':'Documento original do Drive'}</strong><button type="button" onClick={()=>{LP('');setSource('')}}>Fechar documento</button></div><iframe title="PDF de referência do mestre" src={displayed} referrerPolicy="no-referrer" allowFullScreen/>{source&&<a href={source} target="_blank" rel="noopener noreferrer">Abrir documento original ↗</a>}</div>}<small>O documento original mantém suas permissões. O PDF local não é enviado ao servidor.</small></>:t.native?<>{renderTable(t)}<button type="button" onClick={()=>LT(t)}>Ampliar tabela</button><button className="gm-reference-link" type="button" onClick={()=>showPdf(entry.url,true)}>Fonte: PDF ↓</button></>:t.customId?<CustomShieldEditor key={t.customId} tab={store.tabs.find(v=>v.id===t.customId)} store={store}/>:<>{t.description&&<p>{t.description}</p>}{t.items&&ruleTable(t.items)}{t.id.startsWith('extra-')&&!t.items&&<small>Índice de consulta; confira o procedimento completo no documento.</small>}{t.source&&<small>{t.source}{t.page?' · p. '+t.page+' (impressa)':''}{t.kind?' · '+t.kind:''}</small>}{(t.url||entry?.url)&&<button className="gm-reference-link" type="button" onClick={()=>showPdf(t.url||entry.url,true)}>Consultar documento completo ↓</button>}</>}
 </div></details>};
 return <section className={"campaign-workspace__box gm-rules-panel gm-tabbed-shield gm-multi-shield"+(isDnd?" gm-dnd-topics":"")} aria-label="Referência de regras do Escudo do Mestre">
 <div className="gm-rules-panel__head"><div><h4>Escudo de regras</h4><p>{isDnd?'Escolha um assunto ou busque uma regra em todo o escudo.':'Abra várias seções ao mesmo tempo. As tabelas podem ser ampliadas.'}</p></div><label htmlFor="gm-rule-system">Sistema<select id="gm-rule-system" value={chosen} onChange={e=>{setChosen(e.target.value);MQ('');setSource('');LP('');Q('');setCategory('testes');O(e.target.value==='dnd5e'?null:['base-0'])}}>{!entry?<option value="">Selecionar sistema de RPG</option>:null}{Object.entries(GM_SHIELDS).filter(([key])=>key!==LIMBO_SYSTEM||LIMBO_ENABLED||getGmShieldKey(system)===key).map(([key,v])=><option key={key} value={key}>{v.label}</option>)}</select></label></div>
 <div className="gm-tab-actions"><button type="button" aria-expanded={manage} onClick={()=>M(v=>!v)}>⚙ {isDnd?'Configurar extras':'Regras extras'} ({enabled.length})</button><button type="button" disabled={!store.ready||store.busy||store.tabs.length>=24} onClick={()=>{const id=store.add();if(id){open('custom-'+id);Q('');if(isDnd)setCategory('privadas')}}}>＋ Nova aba</button>{store.dirty&&<button type="button" disabled={store.busy} onClick={store.save}>Salvar abas privadas *</button>}</div>
 {store.notice&&<small role="status">{store.notice}</small>}{store.error&&<p role="alert">{store.error}</p>}
 {manage&&<section className="gm-optional-rules"><h4>Regras adicionais</h4><p>Selecione as referências que devem aparecer no escudo. As opções não alteram as regras das fichas automaticamente.</p><label>Buscar regra ou suplemento<input value={moduleQuery} onChange={e=>MQ(e.target.value)} placeholder="Ex.: grid, Atlas, investigação"/></label><small>{enabled.length} selecionadas · {shownModules.length} referências</small><div className="gm-module-grid">{shownModules.map(v=><label key={v.id} className="gm-module-toggle"><input type="checkbox" checked={enabled.includes(v.id)} disabled={!onPatch||busy} onChange={e=>change(v.id,e.target.checked)}/><span><strong>{v.title}</strong>{(v.source||v.page)&&<small>{v.source}{v.page?' · p. '+v.page:''}{v.kind?' · '+v.kind:''}</small>}</span></label>)}</div>{onSave&&<button type="button" disabled={busy} onClick={onSave}>Salvar seleção da campanha</button>}</section>}
 <label>{isDnd?'Buscar em todo o escudo':'Buscar regras rápidas'}<input value={query} onChange={e=>changeQuery(e.target.value)} placeholder="Ex.: cobertura, descanso, investigação"/></label>
 {isDnd&&<nav className="gm-topic-nav" aria-label="Assuntos do escudo">{DND_SHIELD_CATEGORIES.map(([id,label])=><button key={id} type="button" aria-pressed={!term&&category===id} onClick={()=>chooseCategory(id)}>{label}</button>)}</nav>}
 {isDnd&&term&&<small role="status">Resultados em todos os assuntos ({visible.length-1})</small>}
 {isDnd&&!term&&visible.length===1&&<p role="status">{category==='extras'?'Ative as referências desejadas em Configurar extras.':category==='privadas'?'Use Nova aba para criar sua primeira referência privada.':'Nenhuma referência neste assunto.'}</p>}

 <div className="gm-tab-actions gm-expand-actions"><button type="button" onClick={()=>O(prev=>[...new Set([...resolvedOpened(prev),...visible.filter(t=>t.id!=='pdf').map(t=>t.id)])])}>{isDnd?'Abrir seções':'Abrir todas'}</button><button type="button" onClick={()=>{if(isDnd)O(prev=>resolvedOpened(prev).filter(id=>!visible.some(t=>t.id===id&&id!=='pdf')));else{Q('');O([])}}}>{isDnd?'Recolher seções':'Recolher todas'}</button></div>
 <div className="gm-shield-tabs gm-multi-list gm-multi-columns" ref={gridRef} style={{"--gm-column-count":activeColumns}} aria-label="Seções do escudo">{visible.filter(t=>t.id!=='pdf').map(section)}</div>
 <div className="gm-shield-source">{visible.filter(t=>t.id==='pdf').map(section)}</div>
 <dialog ref={tableDialog} className="gm-table-dialog" onClose={()=>LT(null)}>{largeTable&&<><div className="gm-tab-actions"><h4>{largeTable.title}</h4><button type="button" onClick={()=>tableDialog.current?.close()}>Fechar ×</button></div>{renderTable(largeTable)}</>}</dialog>
 {term&&visible.length===1&&<small>Nenhuma regra encontrada nesta busca. O documento integral permanece disponível.</small>}
 {isDnd&&<small>Regras básicas de 2024: <a href="https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary" target="_blank" rel="noopener noreferrer">glossário oficial ↗</a>. Suplementos e regras da mesa são referências opcionais.</small>}
 <small>Tabelas nativas de consulta e documento integral. Consulte a fonte para entradas, exceções ou tabelas ainda não convertidas e confira a edição usada pela mesa.</small>
 </section>
}

