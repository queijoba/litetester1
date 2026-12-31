import * as React from 'react';
import {LIMBO_ENABLED,LIMBO_SYSTEM} from '../systems/guardioesLimbo/model.js';
import {GM_SHIELD_TABLES,shieldColumnCount,shieldSectionSpan,shieldRowSpan} from './gmShieldTables.js';
import {GM_SHIELDS,getGmShieldKey} from './gmShieldCatalog.js';
import {GM_MODULES,enabledShieldModules,drivePreview} from './gmShieldModules.js';
import {useCustomShieldTabs,CustomShieldEditor} from './ShieldCustomTabs.jsx';
const DndShopWorkshop=React.lazy(()=>import('./DndShopWorkshop.jsx'));
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export default function GmShieldReference({system,board={},campaignId,onPatch,onSave,busy=false}){
 const [chosen,setChosen]=React.useState(getGmShieldKey(system)||''),[source,setSource]=React.useState(''),[query,Q]=React.useState(''),[localPdf,LP]=React.useState(''),[opened,O]=React.useState(['base-0']),[manage,M]=React.useState(false),[moduleQuery,MQ]=React.useState('');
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
 React.useEffect(()=>{setChosen(getGmShieldKey(system)||'');setSource('');LP('');Q('');O(['base-0'])},[system]);
 React.useEffect(()=>()=>{if(localPdf)URL.revokeObjectURL(localPdf)},[localPdf]);
 const entry=chosen?GM_SHIELDS[chosen]:null,modules=GM_MODULES[chosen]||[],enabled=enabledShieldModules(board,chosen);
 const shownModules=modules.filter(v=>normalize([v.title,v.source,v.kind].join(' ')).includes(normalize(moduleQuery.trim())));
 const change=(id,checked)=>onPatch?.({shieldModules:{...(board.shieldModules||{}),[chosen]:checked?[...new Set([...enabled,id])]:enabled.filter(v=>v!==id)}});
 const open=id=>O(prev=>prev.includes(id)?prev:[...prev,id]);
 const toggle=id=>O(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
 const showPdf=(url,scroll=false)=>{LP('');setSource(url);open('pdf');if(scroll)requestAnimationFrame(()=>pdfRef.current?.scrollIntoView({behavior:'smooth',block:'start'}));};
 const displayed=localPdf||drivePreview(source);
 const basic=(entry?.groups||[]).map((g,i)=>({...g,id:'base-'+i}));
 const extras=modules.filter(v=>enabled.includes(v.id)).map(v=>({...v,id:'extra-'+v.id}));
 const custom=store.tabs.map(t=>({...t,title:t.title||'Nova aba',id:'custom-'+t.id,customId:t.id}));
 const nativeTables=(GM_SHIELD_TABLES[chosen]||[]).map((t,i)=>({...t,id:'table-'+i,native:true}));
 const tabs=[...basic,...nativeTables,...extras,...custom,{id:'pdf',title:'PDF original completo'}];
 const term=normalize(query.trim());
 const visible=tabs.filter(t=>!term||t.id==='pdf'||normalize([t.title,t.description,t.body,t.source,...(t.items||[]).flat(),...(t.columns||[]),...(t.rows||[]).flat()].join(' ')).includes(term));
 const renderTable=t=><div className="gm-table-scroll gm-native-table"><table><thead><tr>{t.columns.map((h,i)=><th scope="col" key={i}>{h}</th>)}</tr></thead><tbody>{t.rows.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody></table></div>;
 const ruleTable=items=><dl className="gm-rule-table">{items.map(([l,d],i)=><div key={i}><dt>{l}</dt><dd>{d}</dd></div>)}</dl>;
 const section=(t)=>{const isOpen=opened.includes(t.id)||!!term&&t.id!=='pdf';return <details key={t.id} ref={t.id==='pdf'?pdfRef:undefined} open={isOpen} style={t.id==='pdf'?undefined:{gridColumnEnd:'span '+shieldSectionSpan(t,isOpen,columnCount)}} className={'gm-multi-section '+(t.id.startsWith('extra-')?'gm-extra-tab':t.customId?'gm-personal-tab':'')}><summary onClick={e=>{e.preventDefault();if(term&&t.id!=='pdf'){Q('');O(prev=>prev.filter(v=>v!==t.id));return}toggle(t.id);if(t.id==='pdf'&&!isOpen&&!source&&!localPdf)setSource(entry?.url||'')}}>{t.title}{t.source&&<small>{t.source}</small>}</summary><div className="gm-multi-body">
 {t.id==='pdf'?<><h4>{source&&source!==entry?.url?modules.find(v=>v.url===source)?.source||'Documento complementar':entry?.source||'Documento de referência'}</h4>{entry?.url&&<button type="button" onClick={()=>showPdf(entry.url)}>Consultar escudo / livro original</button>}<label>Consultar meu PDF local<input type="file" accept="application/pdf,.pdf" onChange={e=>{const f=e.target.files?.[0];if(f&&(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf'))){LP(URL.createObjectURL(f));setSource('')}e.target.value=''}}/></label>{isOpen&&displayed&&<div className="gm-pdf-view"><div className="gm-pdf-actions"><strong>{localPdf?'PDF local':'Documento original do Drive'}</strong><button type="button" onClick={()=>{LP('');setSource('')}}>Fechar documento</button></div><iframe title="PDF de referência do mestre" src={displayed} referrerPolicy="no-referrer" allowFullScreen/>{source&&<a href={source} target="_blank" rel="noopener noreferrer">Abrir documento original ↗</a>}</div>}<small>O documento original mantém suas permissões. O PDF local não é enviado ao servidor.</small></>:t.native?<>{renderTable(t)}<button type="button" onClick={()=>LT(t)}>Ampliar tabela</button><button className="gm-reference-link" type="button" onClick={()=>showPdf(entry.url,true)}>Fonte: PDF ↓</button></>:t.customId?<CustomShieldEditor key={t.customId} tab={store.tabs.find(v=>v.id===t.customId)} store={store}/>:<>{t.description&&<p>{t.description}</p>}{t.items&&ruleTable(t.items)}{t.id.startsWith('extra-')&&!t.items&&<small>Índice de consulta; confira o procedimento completo no documento.</small>}{t.source&&<small>{t.source}{t.page?' · p. '+t.page+' (impressa)':''}{t.kind?' · '+t.kind:''}</small>}{(t.url||entry?.url)&&<button className="gm-reference-link" type="button" onClick={()=>showPdf(t.url||entry.url,true)}>Consultar documento completo ↓</button>}</>}
 </div></details>};
 return <section className="campaign-workspace__box gm-rules-panel gm-tabbed-shield gm-multi-shield" aria-label="Referência de regras do Escudo do Mestre">
 <div className="gm-rules-panel__head"><div><h4>Escudo de regras</h4><p>Abra várias seções ao mesmo tempo. As tabelas podem ser ampliadas.</p></div><label htmlFor="gm-rule-system">Sistema<select id="gm-rule-system" value={chosen} onChange={e=>{setChosen(e.target.value);MQ('');setSource('');LP('');Q('');O(['base-0'])}}>{!entry?<option value="">Selecionar sistema de RPG</option>:null}{Object.entries(GM_SHIELDS).filter(([key])=>key!==LIMBO_SYSTEM||LIMBO_ENABLED||getGmShieldKey(system)===key).map(([key,v])=><option key={key} value={key}>{v.label}</option>)}</select></label></div>
 <div className="gm-tab-actions"><button type="button" aria-expanded={manage} onClick={()=>M(v=>!v)}>⚙ Regras extras ({enabled.length})</button><button type="button" disabled={!store.ready||store.busy||store.tabs.length>=24} onClick={()=>{const id=store.add();if(id){open('custom-'+id);Q('')}}}>＋ Nova aba</button>{store.dirty&&<button type="button" disabled={store.busy} onClick={store.save}>Salvar abas privadas *</button>}</div>
 {store.notice&&<small role="status">{store.notice}</small>}{store.error&&<p role="alert">{store.error}</p>}
 {manage&&<section className="gm-optional-rules"><h4>Regras adicionais</h4><p>Selecione as referências que devem aparecer no escudo. As opções não alteram as regras das fichas automaticamente.</p><label>Buscar regra ou suplemento<input value={moduleQuery} onChange={e=>MQ(e.target.value)} placeholder="Ex.: grid, Atlas, investigação"/></label><small>{enabled.length} selecionadas · {shownModules.length} referências</small><div className="gm-module-grid">{shownModules.map(v=><label key={v.id} className="gm-module-toggle"><input type="checkbox" checked={enabled.includes(v.id)} disabled={!onPatch||busy} onChange={e=>change(v.id,e.target.checked)}/><span><strong>{v.title}</strong>{(v.source||v.page)&&<small>{v.source}{v.page?' · p. '+v.page:''}{v.kind?' · '+v.kind:''}</small>}</span></label>)}</div>{onSave&&<button type="button" disabled={busy} onClick={onSave}>Salvar seleção da campanha</button>}</section>}
 {chosen==='dnd5e'&&<React.Suspense fallback={<small>Carregando oficina de documentos…</small>}><DndShopWorkshop key={campaignId||'local'} campaignId={campaignId}/></React.Suspense>}
 <label>Buscar regras rápidas<input value={query} onChange={e=>Q(e.target.value)} placeholder="Ex.: cobertura, descanso, investigação"/></label>
 <div className="gm-tab-actions gm-expand-actions"><button type="button" onClick={()=>O(tabs.filter(t=>t.id!=='pdf').map(t=>t.id))}>Abrir todas</button><button type="button" onClick={()=>{Q('');O([])}}>Recolher todas</button></div>
 <div className="gm-shield-tabs gm-multi-list gm-multi-columns" ref={gridRef} style={{"--gm-column-count":columnCount}} aria-label="Seções do escudo">{visible.filter(t=>t.id!=='pdf').map(section)}</div>
 <div className="gm-shield-source">{visible.filter(t=>t.id==='pdf').map(section)}</div>
 <dialog ref={tableDialog} className="gm-table-dialog" onClose={()=>LT(null)}>{largeTable&&<><div className="gm-tab-actions"><h4>{largeTable.title}</h4><button type="button" onClick={()=>tableDialog.current?.close()}>Fechar ×</button></div>{renderTable(largeTable)}</>}</dialog>
 {term&&visible.length===1&&<small>Nenhuma regra encontrada nesta busca. O documento integral permanece disponível.</small>}
 <small>Tabelas nativas de consulta e documento integral. Consulte a fonte para entradas, exceções ou tabelas ainda não convertidas e confira a edição usada pela mesa.</small>
 </section>
}

