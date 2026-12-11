import React from 'react';
import {ORDEM_LIBRARY_CATALOG} from '../libraryCatalog.js';
import {normalizeOrdemTerm} from '../libraryActions.js';
const normalize=normalizeOrdemTerm;
export function ritualReference(ritual){
 if(ritual?.mecanicaRevisada&&ritual.efeitoNormal)return ritual;
 const matches=ORDEM_LIBRARY_CATALOG.filter(x=>x.tipo==='ritual'&&x.mecanicaRevisada&&((ritual?.referenciaId&&ritual.referenciaId===x.id)||(normalize(x.nome)===normalize(ritual?.nome)&&(!ritual?.fonte||normalize(x.fonte)===normalize(ritual.fonte)))));
 return matches.length===1?matches[0]:null;
}
export default function RitualMechanics({ritual,compact=false}){
 const r=ritualReference(ritual);
 if(!r)return null;
 const rows=[['Custo normal',r.custo],['Execução',r.execucao],['Alcance',r.alcance],['Alvo / área / efeito',r.area],['Duração',r.duracao],['Resistência',r.resistencia],['Requisito',r.requisito]].filter(([,v])=>v);
 const content=<><div className="pj-op-mechanics-grid">{rows.map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div><section className="pj-op-form"><header><b>Normal</b><strong>{r.custo}</strong></header><p>{r.efeitoNormal}</p></section>{(r.formas||[]).map(v=><section key={v.nome} className="pj-op-form"><header><b>{v.nome}</b><strong>{v.total} PE (+{v.adicional})</strong></header><p>{v.efeito}</p></section>)}{!r.formas?.length&&<small>O texto consultado não indica formas avançadas para este ritual.</small>}<small className="pj-op-mechanics-source">{r.fonte} • p. {r.pagina} • resumo de consulta; alterações, exceções e condições especiais no livro. Custo base sem modificadores.</small></>;
 return compact?<details className="pj-op-mechanics"><summary>Consultar mecânica e formas do ritual</summary>{content}</details>:<div className="pj-op-mechanics">{content}</div>;
}
