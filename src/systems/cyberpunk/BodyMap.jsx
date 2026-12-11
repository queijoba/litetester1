import RPGIcon from '../shared/RPGIcon.jsx';
import React,{useId,useState} from 'react';
import {regions,regionById,regionRows,regionSummary} from './layout.js';
import {byId,installWarnings} from './catalog.js';
export function ItemIcon({item}){
 const cat=item?.category||item?.slot||'', dest=item?.dest||'', id=item?.id||item?.catalogId||'';
 if(dest&&dest!=='cyberware')return <span className="cpr-item-icon-wrap"><RPGIcon system="cyberpunkRed" entry={item}/></span>;
 let shape;
 if(cat==='Cyberoptics')shape=<><path d="M3 16Q16 3 29 16Q16 29 3 16Z"/><circle cx="16" cy="16" r="5"/><circle cx="16" cy="16" r="1"/></>;
 else if(cat==='Cyberaudio')shape=<><path d="M8 17V12a8 8 0 1 1 16 0c0 7-7 7-7 13h-4v-5"/><path d="M12 13a4 4 0 0 1 8 0c0 3-4 3-4 6"/></>;
 else if(cat==='Cyberlimbs')shape=id==='leg'?<><path d="M12 3h10l-2 13-5 2-1 9H5v-4l5-4Z"/><circle cx="17" cy="16" r="3"/></>:<><path d="M5 5h9l4 10 10 3-2 8-13-3-5-10Z"/><circle cx="16" cy="17" r="4"/><path d="m25 20 5 2m-6 2 4 4"/></>;
 else if(dest==='weapons'||cat==='Armas')shape=<><path d="M3 10h26v7H16l-3 10H7l2-10H3Z"/><path d="M16 17v4h5v-4"/></>;
 else if(cat==='Armaduras')shape=<path d="M16 3 28 8v10q-3 8-12 11Q7 26 4 18V8Z M9 10l7 3 7-3M16 13v11"/>;
 else if(cat==='Medicina')shape=<path d="M11 4h10v7h7v10h-7v7H11v-7H4V11h7Z"/>;
 else if(cat==='Exploração')shape=<><rect x="7" y="8" width="18" height="20" rx="3"/><path d="M12 8V4h8v4M7 18h18M12 18v7h8v-7"/></>;
 else if(cat==='Ferramentas')shape=<path d="m5 24 13-13-1-6 4 3 5-4 2 8-6 6-5-1L8 29Z"/>;
 else if(cat==='Neuralware')shape=<><path d="M5 14a11 11 0 0 1 22 0v8h-6v6H11v-6H5Z"/><path d="M9 10h14M12 6v12m8-12v12M16 18v10"/></>;
 else if(cat==='Internal Cyberware')shape=<><path d="M16 28S3 18 3 11a7 7 0 0 1 13-4 7 7 0 0 1 13 4c0 7-13 17-13 17Z"/><path d="M3 16h7l3-6 5 11 3-5h8"/></>;
 else if(cat==='External Cyberware')shape=<><path d="M16 3 28 9v10L16 29 4 19V9Z"/><path d="m4 9 12 7 12-7M16 16v13M10 5l12 7v10"/></>;
 else if(cat==='Fashionware')shape=<path d="m16 3 4 10 10 3-10 4-4 10-4-10-10-4 10-3Z"/>;
 else shape=<><rect x="7" y="7" width="18" height="18" rx="2"/><rect x="12" y="12" width="8" height="8"/><path d="M11 2v5m10-5v5M11 25v5m10-5v5M2 11h5m-5 10h5m18-10h5m-5 10h5"/></>;
 return <svg className="cpr-item-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
}
export default function BodyMap({rows=[],region,onRegion}){
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,'');
 const [motion,setMotion]=useState(()=>typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 const summary=regionSummary(rows,region,byId),selected=regionById(region);
 const installed=rows.filter(r=>r.installed===true).length, acquired=rows.filter(r=>r.installed===false).length;
 const state=id=>{const rs=regionRows(rows,id),s=regionSummary(rows,id,byId);return rs.some(r=>r.installed===false&&installWarnings({cyberware:rows},byId(r.catalogId)).length)?'warning':s.capacity!=null&&s.used>=s.capacity?'full':s.installed?'installed':rs.some(r=>r.installed===false)?'acquired':'empty'};
 const labels={warning:'Requisito a conferir',full:'Opções conhecidas ocupadas',installed:'Instalado',acquired:'Adquirido',empty:'Sem instalação registrada'};
 return <section className={'cpr-panel cpr-body-panel cpr-hud '+(motion?'motion-on':'')}><header><h3>RIPPERDOC // BODY SCAN</h3><button type="button" className="cpr-motion" aria-pressed={motion} onClick={()=>setMotion(v=>!v)}>{motion?'Pausar scan':'Ativar scan'}</button></header>
 <div className="cpr-scan-summary"><span><small>IMPLANTES ATIVOS</small><b>{String(installed).padStart(2,'0')}</b></span><span><small>AGUARDANDO INSTALAÇÃO</small><b>{String(acquired).padStart(2,'0')}</b></span><span><small>REGIÕES</small><b>12</b></span></div>
 <div className="cpr-body-grid"><div className="cpr-body-graphic"><svg viewBox="0 0 300 410" role="img" aria-label="Holograma esquemático do corpo, vista frontal"><defs>
 <pattern id={uid+'grid'} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0h10M0 0v10" stroke="#56e5eb" opacity=".09"/></pattern>
 <linearGradient id={uid+'skin'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#88eff0" stopOpacity=".55"/><stop offset=".42" stopColor="#244c60" stopOpacity=".72"/><stop offset="1" stopColor="#102330" stopOpacity=".85"/></linearGradient>
 <linearGradient id={uid+'metal'}><stop stopColor="#30636d"/><stop offset=".48" stopColor="#b5ffff"/><stop offset="1" stopColor="#294a59"/></linearGradient>
 <radialGradient id={uid+'halo'}><stop stopColor="#2b7a88" stopOpacity=".35"/><stop offset="1" stopColor="#07111b" stopOpacity="0"/></radialGradient>
 <clipPath id={uid+'clip'}><path d="M150 20C127 20 115 37 118 65L124 89 136 104 134 119 106 128 88 142 78 167 58 238 69 254 82 247 108 183 112 218 117 250 109 301 103 372 113 388 134 388 138 343 146 270H154L162 343 166 388 187 388 197 372 191 301 183 250 188 218 192 183 218 247 231 254 242 238 222 167 212 142 194 128 166 119 164 104 176 89 182 65C185 37 173 20 150 20Z"/></clipPath>
 </defs><rect width="300" height="410" fill="#08121c"/><rect width="300" height="410" fill={'url(#'+uid+'grid)'}/><ellipse cx="150" cy="200" rx="145" ry="198" fill={'url(#'+uid+'halo)'}/>
 <g fill="none" stroke="#3c7884" opacity=".65"><path d="M15 45V15h35M250 15h35v30M15 365v30h35M250 395h35v-30M150 8v394" strokeDasharray="3 6"/><ellipse cx="150" cy="205" rx="113" ry="176" strokeDasharray="2 8"/><path d="M20 90h18m-18 40h12m-12 40h18m-18 40h12m-12 40h18m-18 40h12m-12 40h18M262 90h18m-12 40h12m-18 40h18m-12 40h12m-18 40h18m-12 40h12m-18 40h18"/></g>
 <g clipPath={'url(#'+uid+'clip)'}><rect x="45" y="18" width="210" height="375" fill={'url(#'+uid+'skin)'}/>
 <g fill="none" stroke="#7ec7d0" strokeWidth="1" opacity=".7"><path d="M150 23v83M124 43l26-13 26 13M120 62l18-8 12 5 12-5 18 8M125 84l25 14 25-14M136 104l14 8 14-8M107 131l43 22 43-22M92 147l25 15 33-9 33 9 25-15M111 175l39 16 39-16M114 189l36 15 36-15M115 204l35 14 35-14M118 226l32 14 32-14M118 250l32 14 32-14M120 272l14 20-15 45-5 36M180 272l-14 20 15 45 5 36M95 158l-9 38-17 44M205 158l9 38 17 44"/><path d="M122 148q-12 39 10 74M178 148q12 39-10 74M133 277l-7 90M167 277l7 90"/></g>
 <g fill={'url(#'+uid+'metal)'} stroke="#93dce0" strokeWidth=".7" opacity=".8">{Array.from({length:12},(_,i)=><rect key={i} x={145-(i%3)} y={113+i*10} width={10+2*(i%3)} height="6" rx="1"/>)}<path d="M128 64l13-2 3 6-11 5-6-4ZM172 64l-13-2-3 6 11 5 6-4Z"/><path d="M91 152l9 4-16 50-9-4ZM209 152l-9 4 16 50 9-4ZM122 278l9 2-9 83-9-1ZM178 278l-9 2 9 83 9-1Z"/></g>
 <g fill="none" stroke="#fc5268" opacity=".72" strokeWidth="1"><path d="M150 30v25l-14 8m14-8 14 8M150 100v24l-45 22-19 50-13 44M150 124l45 22 19 50 13 44M150 124v127l-20 29-11 81M150 251l20 29 11 81"/><path d="M127 164l10 8 13-8 13 8 10-8M137 207l13 8 13-8" strokeDasharray="3 3"/></g>
 <rect width="300" height="410" fill={'url(#'+uid+'grid)'}/></g>
 <path d="M150 20C127 20 115 37 118 65L124 89 136 104 134 119 106 128 88 142 78 167 58 238 69 254 82 247 108 183 112 218 117 250 109 301 103 372 113 388 134 388 138 343 146 270H154L162 343 166 388 187 388 197 372 191 301 183 250 188 218 192 183 218 247 231 254 242 238 222 167 212 142 194 128 166 119 164 104 176 89 182 65C185 37 173 20 150 20Z" fill="none" stroke="#77d5df" strokeWidth="1.3"/>
 {selected&&<g fill="none" stroke="#e9f84d" strokeWidth="1" opacity=".85"><path d={'M'+selected[3]+' '+selected[4]+' H'+(selected[3]<150?34:266)+' V'+Math.min(390,selected[4]+20)}/><circle cx={selected[3]} cy={selected[4]} r="17" strokeDasharray="4 3"/></g>}
 <g className="cpr-scan-beam"><rect x="16" y="20" width="268" height="20" fill="#56e5eb" opacity=".10"/><path d="M16 40h268" stroke="#77ffff" opacity=".7"/></g>
 <text x="22" y="25" fill="#76c9d2" fontSize="8" fontFamily="monospace">FRONT / NC-2045</text><text x="150" y="403" textAnchor="middle" fill="#76c9d2" fontSize="8" fontFamily="monospace">SCHEMATIC // NOT MEDICAL DATA</text></svg>
 {regions.map(([id,label,cat,x,y])=>{const n=regionSummary(rows,id,byId).installed,st=state(id);return <button key={id} type="button" className={'cpr-body-node '+st} aria-label={label+' · '+labels[st]+' · '+n+' instalados'} aria-pressed={id===region} title={label} style={{left:x/3+'%',top:y/4.1+'%'}} onClick={()=>onRegion(id)}>{n||'+'}</button>})}</div>
 <div className="cpr-region-list">{regions.map(([id,label,cat],i)=>{const st=state(id),s=regionSummary(rows,id,byId);return <button type="button" key={id} className={'cpr-region-'+st} aria-pressed={region===id} onClick={()=>onRegion(id)}><ItemIcon item={{category:cat,id:id.startsWith('leg')?'leg':id}}/><span><small>CH {String(i+1).padStart(2,'0')}</small>{label}<small>{labels[st]}</small></span><b>{s.installed}</b></button>})}</div></div>
 <div className="cpr-region-details"><div className="cpr-region-heading"><strong>{selected?.[1]||'Selecione uma região'}</strong><span className={'cpr-state '+state(region)}>{labels[state(region)]}</span></div><small>{summary.installed} instalados{summary.capacity!=null?' · opções conhecidas '+summary.used+'/'+summary.capacity:''}</small>{summary.capacity!=null&&<div className="cpr-slot-meter" aria-label="Ocupação indicativa">{Array.from({length:Math.min(20,summary.capacity)},(_,i)=><i key={i} className={i<summary.used?'used':''}/>)}</div>}{regionRows(rows,region).map((r,i)=><div key={r.id||i}><ItemIcon item={byId(r.catalogId)||r}/><span>{r.name||'Implante'} · {r.installed?'Instalado':r.installed===false?'Adquirido':'Estado não informado'}</span></div>)}{(rows||[]).some(r=>!regionById(r.region))&&<small>Registros antigos sem região: atribua uma região na lista abaixo, sem alterar Humanidade.</small>}<small>Direita e esquerda do personagem. Ocupação indicativa; requisitos especiais e slots extras devem ser conferidos no manual.</small></div></section>
}
