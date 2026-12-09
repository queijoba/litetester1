import React from 'react';
import {regions,regionById,regionRows,regionSummary} from './layout.js';
import {byId} from './catalog.js';
export function ItemIcon({item}){
 const cat=item?.category||item?.slot||'', dest=item?.dest||'', id=item?.id||item?.catalogId||'';
 let shape;
 if(cat==='Cyberoptics')shape=<><path d="M3 16Q16 3 29 16Q16 29 3 16Z"/><circle cx="16" cy="16" r="5"/><circle cx="16" cy="16" r="1"/></>;
 else if(cat==='Cyberaudio')shape=<><path d="M8 17V12a8 8 0 1 1 16 0c0 7-7 7-7 13h-4v-5"/><path d="M12 13a4 4 0 0 1 8 0c0 3-4 3-4 6"/></>;
 else if(cat==='Cyberlimbs')shape=id==='leg'?<><path d="M12 3h10l-2 13-5 2-1 9H5v-4l5-4Z"/><circle cx="17" cy="16" r="3"/></>:<><path d="M5 5h9l4 10 10 3-2 8-13-3-5-10Z"/><circle cx="16" cy="17" r="4"/><path d="m25 20 5 2m-6 2 4 4"/></>;
 else if(dest==='weapons'||cat==='Armas')shape=<><path d="M3 10h26v7H16l-3 10H7l2-10H3Z"/><path d="M16 17v4h5v-4"/></>;
 else if(cat==='Armaduras')shape=<path d="M16 3 28 8v10q-3 8-12 11Q7 26 4 18V8Z M9 10l7 3 7-3M16 13v11"/>;
 else if(cat==='Medicina')shape=<path d="M11 4h10v7h7v10h-7v7H11v-7H4V11h7Z"/>;
 else if(cat==='Exploração')shape=<><rect x="7" y="8" width="18" height="20" rx="3"/><path d="M12 8V4h8v4M7 18h18M12 18v7h8v-7"/></>;
 else if(cat==='Ferramentas')shape=<path d="m5 24 13-13-1-6 4 3 5-4 2 8-6 6-5-1L8 29Z"/>;
 else if(cat==='Fashionware')shape=<path d="m16 3 4 10 10 3-10 4-4 10-4-10-10-4 10-3Z"/>;
 else shape=<><rect x="7" y="7" width="18" height="18" rx="2"/><rect x="12" y="12" width="8" height="8"/><path d="M11 2v5m10-5v5M11 25v5m10-5v5M2 11h5m-5 10h5m18-10h5m-5 10h5"/></>;
 return <svg className="cpr-item-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
}
export default function BodyMap({rows,region,onRegion,onAssign}){
 const summary=regionSummary(rows,region,byId),selected=regionById(region);
 return <section className="cpr-panel cpr-body-panel"><header><h3>RIPPERDOC // BODY SCAN</h3><span>{(rows||[]).filter(r=>r.installed===true).length} instalados</span></header>
 <div className="cpr-body-grid"><div className="cpr-body-graphic"><svg viewBox="0 0 300 410" role="img" aria-label="Mapa corporal esquemático de frente"><defs><pattern id="cprScan" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0h12M0 0v12" stroke="#4bd7dc" opacity=".12"/></pattern><linearGradient id="cprBody" x2="1" y2="1"><stop stopColor="#4bd7dc" stopOpacity=".35"/><stop offset="1" stopColor="#172a3a" stopOpacity=".8"/></linearGradient></defs><rect width="300" height="410" fill="url(#cprScan)"/><g fill="url(#cprBody)" stroke="#5eb7c6" strokeWidth="1.2"><path d="M150 22c-26 0-34 20-32 46l8 25 11 12-1 14-42 15-15 23-24 90 16 9 35-77 5 51 4 38-8 105 19 12 20-108h8l20 108 19-12-8-105 4-38 5-51 35 77 16-9-24-90-15-23-42-15-1-14 11-12 8-25c2-26-6-46-32-46Z"/><path d="M150 111v140M112 139l38 15 38-15M120 166l30 9 30-9M120 187l30 8 30-8M116 213l34 13 34-13M118 248l32 21 32-21M136 72l-12-5m40 5 12-5" fill="none"/><path d="M144 115h12v102h-12ZM82 154l-13 66M218 154l13 66M125 277l-8 85m58-85 8 85" stroke="#76f0ed" fill="none" strokeDasharray="4 3"/></g></svg>
 {regions.map(([id,label,cat,x,y])=>{const n=regionSummary(rows,id,byId).installed;return <button key={id} type="button" className={'cpr-body-node '+(n?'installed':'')} aria-label={label+' · '+n+' instalados'} aria-pressed={id===region} title={label} style={{left:x/3+'%',top:y/4.1+'%'}} onClick={()=>onRegion(id)}>{n||'+'}</button>})}</div>
 <div className="cpr-region-list">{regions.map(([id,label,cat])=><button type="button" key={id} aria-pressed={region===id} onClick={()=>onRegion(id)}><ItemIcon item={{category:cat}}/><span>{label}</span><b>{regionSummary(rows,id,byId).installed}</b></button>)}</div></div>
 <div className="cpr-region-details"><strong>{selected?.[1]||'Selecione uma região'}</strong><small>{summary.installed} instalados{summary.capacity!=null?' · opções conhecidas '+summary.used+'/'+summary.capacity:''}</small>{regionRows(rows,region).map((r,i)=><div key={r.id||i}><ItemIcon item={byId(r.catalogId)||r}/><span>{r.name||'Implante'} · {r.installed?'Instalado':r.installed===false?'Adquirido':'Estado não informado'}</span></div>)}{(rows||[]).some(r=>!regionById(r.region))&&<small>Registros antigos sem região: atribua uma região na lista abaixo, sem alterar Humanidade.</small>}<small>Direita e esquerda são do personagem. Contagem de opções é indicativa; regras especiais e slots extras são conferidos manualmente.</small></div></section>
}
