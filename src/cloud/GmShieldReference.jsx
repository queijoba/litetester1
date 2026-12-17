import * as React from 'react';
import {GM_SHIELDS,getGmShieldKey} from './gmShieldCatalog.js';
import {GM_MODULES,enabledShieldModules,drivePreview} from './gmShieldModules.js';
import {useCustomShieldTabs,CustomShieldEditor} from './ShieldCustomTabs.jsx';
export default function GmShieldReference({system,board={},campaignId,onPatch,onSave,busy=false}){
 const [chosen,setChosen]=React.useState(getGmShieldKey(system)||''),[source,setSource]=React.useState(''),[query,Q]=React.useState(''),[localPdf,LP]=React.useState(''),[active,A]=React.useState(''),[manage,M]=React.useState(false);
 const store=useCustomShieldTabs(campaignId);
 React.useEffect(()=>{setChosen(getGmShieldKey(system)||'');setSource('');LP('');Q('');A('')},[system]);
 React.useEffect(()=>()=>{if(localPdf)URL.revokeObjectURL(localPdf)},[localPdf]);
 const entry=chosen?GM_SHIELDS[chosen]:null,modules=GM_MODULES[chosen]||[],enabled=enabledShieldModules(board,chosen);
 const change=(id,checked)=>onPatch?.({shieldModules:{...(board.shieldModules||{}),[chosen]:checked?[...new Set([...enabled,id])]:enabled.filter(v=>v!==id)}});
 const showPdf=url=>{LP('');setSource(url);A('pdf');Q('')};
 const displayed=localPdf||drivePreview(source);
 const basic=(entry?.groups||[]).map((g,i)=>({...g,id:'base-'+i}));
 const extras=modules.filter(v=>enabled.includes(v.id)).map(v=>({...v,id:'extra-'+v.id}));
 const custom=store.tabs.map(t=>({...t,title:t.title||'Nova aba',id:'custom-'+t.id,customId:t.id}));
 const tabs=[...basic,...extras,...custom,{id:'pdf',title:'PDF original'}];
 const selected=tabs.find(t=>t.id===active)||basic[0]||custom[0]||(entry?tabs[0]:null);
 const select=id=>{A(id);Q('');if(id==='pdf'&&!source&&!localPdf)setSource(entry?.url||'')};
 const matches=(item,words)=>words.toLowerCase().includes(query.trim().toLowerCase());
 const results=query.trim()?tabs.filter(t=>t.id!=='pdf').map(t=>({...t,items:(t.items||[]).filter(([l,d])=>matches(t,[t.title,l,d].join(' ')))})).filter(t=>t.items.length||matches(t,[t.title,t.description,t.body].join(' '))):[];
 const ruleTable=items=><dl className="gm-rule-table">{items.map(([l,d],i)=><div key={i}><dt>{l}</dt><dd>{d}</dd></div>)}</dl>;
 return <section className="campaign-workspace__box gm-rules-panel gm-tabbed-shield" aria-label="Referência de regras do Escudo do Mestre">
 <div className="gm-rules-panel__head"><div><h4>Escudo de regras</h4><p>Referências por abas · personalize o escudo da sua mesa.</p></div><label htmlFor="gm-rule-system">Sistema<select id="gm-rule-system" value={chosen} onChange={e=>{setChosen(e.target.value);setSource('');LP('');Q('');A('')}}>{!entry?<option value="">Selecionar sistema de RPG</option>:null}{Object.entries(GM_SHIELDS).map(([key,v])=><option key={key} value={key}>{v.label}</option>)}</select></label></div>
 {!entry&&<p role="status">Selecione um sistema para consultar suas regras. As abas particulares continuam disponíveis.</p>}
 <div className="gm-tab-actions"><button type="button" aria-expanded={manage} onClick={()=>M(v=>!v)}>⚙ Regras extras ({enabled.length})</button><button type="button" disabled={!store.ready||store.busy||store.tabs.length>=24} onClick={()=>{const id=store.add();if(id){A('custom-'+id);Q('')}}}>＋ Nova aba</button>{store.dirty&&<button type="button" disabled={store.busy} onClick={store.save}>Salvar abas privadas *</button>}</div>
 {store.notice&&<small role="status">{store.notice}</small>}{store.error&&<p role="alert">{store.error}</p>}
 {manage&&<section className="gm-optional-rules"><h4>Regras adicionais</h4><p>Selecione os suplementos e referências que devem aparecer como abas. Isso não altera as regras automaticamente.</p>{modules.map(v=><label key={v.id} className="gm-module-toggle"><input type="checkbox" checked={enabled.includes(v.id)} disabled={!onPatch||busy} onChange={e=>change(v.id,e.target.checked)}/><span>{v.title}{v.source?' · '+v.source:''}{v.page?' · p. '+v.page:''}</span></label>)}{onSave&&<button type="button" disabled={busy} onClick={onSave}>Salvar seleção da campanha</button>}</section>}
 <label>Buscar no escudo<input value={query} onChange={e=>Q(e.target.value)} placeholder="Ex.: cobertura, descanso, investigação"/></label>
 <nav className="gm-shield-tabs" aria-label="Abas do escudo">{tabs.map(t=><button key={t.id} type="button" className={t.id.startsWith('extra-')?'gm-extra-tab':t.id.startsWith('custom-')?'gm-personal-tab':''} aria-current={selected?.id===t.id?'page':undefined} onClick={()=>select(t.id)}>{t.title}</button>)}</nav>
 {query.trim()?<section className="gm-tab-content"><h4>Resultados da busca</h4>{results.length?results.map(t=><div key={t.id}><button type="button" onClick={()=>select(t.id)}>{t.title}</button>{t.items.length>0&&ruleTable(t.items)}{!t.items.length&&<p>{t.description||t.body?.slice(0,250)}</p>}</div>):<p>Nenhuma referência encontrada.</p>}</section>:selected?.id==='pdf'?<section className="gm-tab-content"><h4>{entry?.source||'Documento de referência'}</h4>{entry?.url&&<button type="button" onClick={()=>showPdf(entry.url)}>Consultar documento do sistema</button>}<label>Consultar meu PDF local<input type="file" accept="application/pdf,.pdf" onChange={e=>{const f=e.target.files?.[0];if(f&&(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf'))){LP(URL.createObjectURL(f));setSource('')}e.target.value=''}}/></label>{displayed&&<div className="gm-pdf-view"><div className="gm-pdf-actions"><strong>{localPdf?'PDF local':'Documento original do Drive'}</strong><button type="button" onClick={()=>{LP('');setSource('')}}>Fechar PDF</button></div><iframe title="PDF de referência do mestre" src={displayed} referrerPolicy="no-referrer" allowFullScreen/>{source&&<a href={source} target="_blank" rel="noopener noreferrer">Abrir documento original ↗</a>}</div>}<small>O PDF local não é enviado ao servidor. O Drive conserva suas permissões de acesso.</small></section>:selected?.customId?<CustomShieldEditor key={selected.customId} tab={store.tabs.find(t=>t.id===selected.customId)} store={store}/>:selected?<section className="gm-tab-content"><h4>{selected.title}</h4>{selected.description&&<p>{selected.description}</p>}{selected.items&&ruleTable(selected.items)}{selected.source&&<small>{selected.source}{selected.page?' · p. '+selected.page+' (impressa)':''}</small>}{selected.id.startsWith('extra-')&&(selected.url||entry?.url)&&<button type="button" onClick={()=>showPdf(selected.url||entry.url)}>Consultar referência integral</button>}</section>:<p>Selecione um sistema.</p>}
 <small>Resumos de consulta e referências editoriais; as tabelas completas ficam nos documentos originais. Abas pessoais são privadas e precisam ser salvas.</small>
 </section>
}
