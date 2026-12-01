import React,{useState} from 'react';
import {OP_RANKS,OP_CREDIT_LEVELS} from '../inventory.js';
const cats=['I','II','III','IV'];
const n=v=>Math.max(0,Math.floor(Number(v)||0));
export default function RequisitionPanel({data,setData,st}){
 const [advanced,A]=useState(false),[categoryEdit,C]=useState(false);
 const g=data.gestao||{},rank=data.bio?.patente||'';
 const change=(k,v)=>setData(d=>({...d,gestao:{...d.gestao,[k]:v}}));
 const rankChange=v=>setData(d=>({...d,bio:{...d.bio,patente:v}}));
 const category=(i,v)=>setData(d=>({...d,gestao:{...d.gestao,limitesCategoria:Array.from({length:4},(_,j)=>i===j?(v===''?'':n(v)):d.gestao?.limitesCategoria?.[j]??'')}}));
 const reset=()=>setData(d=>({...d,gestao:{...d.gestao,creditoOverride:'',limitesCategoria:[],cargaMax:'',bonusCarga:0}}));
 const manual=st.creditManual||st.manual.some(Boolean)||g.cargaMax!==''&&g.cargaMax!=null||Number(g.bonusCarga)>0;
 return <section className="ordem-panel op-req-panel"><div className="ordem-panel-title"><span>CARGA E REQUISIÇÕES</span><small>GESTÃO DO AGENTE</small></div>
 <div className="op-req-top">
 <div className="op-req-box op-req-load"><span>CAPACIDADE DE CARGA</span><div className="op-req-number"><strong>{st.used}</strong><small>/ {st.limit} espaços</small></div><progress aria-label="Carga utilizada" max={Math.max(1,st.limit)} value={Math.min(st.used,Math.max(1,st.limit))} data-over={st.over}/><small>{st.over?(st.blocked?'Acima do dobro do limite':'Sobrecarregado'):'Disponíveis: '+Math.max(0,st.limit-st.used)}</small></div>
 <div className="op-req-box"><label>Patente<select aria-label="Patente do agente" value={rank} onChange={e=>rankChange(e.target.value)}>{!Object.hasOwn(OP_RANKS,rank)&&<option value={rank}>{rank||'Selecione a patente'}</option>}{Object.keys(OP_RANKS).map(v=><option key={v}>{v}</option>)}</select></label><label>Crédito<select aria-label="Limite de crédito" value={st.creditManual?g.creditoOverride:''} onChange={e=>change('creditoOverride',e.target.value)}><option value="">Automático · {st.rank?.credit||'—'}</option>{OP_CREDIT_LEVELS.map(v=><option key={v}>{v}</option>)}</select></label>{st.creditManual&&<small>Crédito personalizado · {st.credit}</small>}</div>
 </div>
 <div className="op-req-line"><label>Prestígio</label><div className="op-req-step"><button type="button" aria-label="Diminuir prestígio" disabled={!n(g.prestigio)} onClick={()=>change('prestigio',Math.max(0,n(g.prestigio)-1))}>−</button><input aria-label="Pontos de prestígio" type="number" min="0" value={g.prestigio??0} onChange={e=>change('prestigio',n(e.target.value))}/><button type="button" aria-label="Aumentar prestígio" onClick={()=>change('prestigio',n(g.prestigio)+1)}>+</button></div></div>
 <div className="op-req-heading"><strong>LIMITES POR CATEGORIA</strong><button type="button" className="ordem-add" aria-expanded={categoryEdit} onClick={()=>C(!categoryEdit)}>{categoryEdit?'Concluir':'Ajustar limites'}</button></div>
 <div className="op-req-categories">{cats.map((v,i)=><div className="op-req-box op-req-category" key={v} data-over={st.limits[i]!=null&&st.counts[i]>st.limits[i]}><span>CAT. {v}{st.manual[i]?' *':''}</span><strong>{st.counts[i]} / {st.limits[i]??'—'}</strong>{categoryEdit&&<label>Limite manual<input type="number" min="0" step="1" aria-label={'Limite categoria '+v} placeholder={String(st.rank?.limits[i]??'Auto')} value={g.limitesCategoria?.[i]??''} onChange={e=>category(i,e.target.value)}/></label>}{st.limits[i]!=null&&st.counts[i]>st.limits[i]&&<small>Excedido</small>}</div>)}</div>
 {categoryEdit&&<small>Campo vazio usa o limite da patente. * Limite personalizado.</small>}
 <div className="op-req-heading"><button type="button" className="op-req-toggle" aria-expanded={advanced} onClick={()=>A(!advanced)}>{advanced?'▾':'▸'} Configurações de requisição e carga{manual?' · personalizado':''}</button>{manual&&<button type="button" className="ordem-add" onClick={reset}>Restaurar padrão</button>}</div>
 {advanced&&<div className="op-req-advanced"><label>Bônus de carga<input type="number" min="0" step="1" value={g.bonusCarga??0} onChange={e=>change('bonusCarga',n(e.target.value))}/></label><label>Capacidade manual<input type="number" min="0" placeholder={'Automático: '+st.base} value={g.cargaMax??''} onChange={e=>change('cargaMax',e.target.value===''?'':n(e.target.value))}/></label><label>Notas de requisição<textarea rows="2" value={g.limiteItens||''} onChange={e=>change('limiteItens',e.target.value)}/></label><label>Notas de crédito<textarea rows="2" value={g.limiteCredito||''} onChange={e=>change('limiteCredito',e.target.value)}/></label><small className="op-inv-wide">Mochila militar equipada concede +2. Equipados ocupam espaços. Limites por patente são avisos; ajustes manuais não são regras oficiais.</small></div>}
 </section>
}
