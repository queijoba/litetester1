import React,{useMemo,useState} from 'react';
import {DB_PUBLISHER,magazineEntries,filterMagazineEntries} from './dragaoBrasilCatalog.js';
import './magazine-references.css';

export default function MagazineReferences({system,threatsOnly=false,externalQuery,onChoose}){
 const [issue,setIssue]=useState(''),[categoria,setCategoria]=useState(''),[query,setQuery]=useState('');
 const entries=useMemo(()=>magazineEntries(system,{threatsOnly}),[system,threatsOnly]);
 const issues=[...new Set(entries.map(e=>e.issue))].sort((a,b)=>a-b);
 const categories=[...new Set(entries.map(e=>e.categoria))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const filtered=filterMagazineEntries(entries,{issue,categoria,query:externalQuery??query});
 return <section className="pj-db-index" aria-label="Acervo Dragão Brasil">
  <div className="pj-db-heading"><div><h3>Dragão Brasil</h3><p>Material complementar • índice editorial</p></div><a href={DB_PUBLISHER} target="_blank" rel="noopener noreferrer">Revista na Jambô</a></div>
  <p className="pj-db-notice">Referências por edição. As regras e estatísticas não conferidas nos PDFs não são preenchidas automaticamente. Use sua revista e confirme com o mestre.</p>
  <div className="pj-db-filters">
   {externalQuery===undefined&&<label>Pesquisar<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nome, edição ou assunto"/></label>}
   <label>Edição<select value={issue} onChange={e=>setIssue(e.target.value)}><option value="">Todas</option>{issues.map(n=><option value={n} key={n}>#{n}</option>)}</select></label>
   {!threatsOnly&&<label>Categoria<select value={categoria} onChange={e=>setCategoria(e.target.value)}><option value="">Todas</option>{categories.map(n=><option key={n}>{n}</option>)}</select></label>}
   <button type="button" onClick={()=>{setIssue('');setCategoria('');setQuery('')}}>{externalQuery===undefined?'Limpar filtros':'Limpar edição'}</button>
  </div>
  <div role="status" className="pj-db-count">{filtered.length} de {entries.length} referências</div>
  <div className="pj-db-grid">
   {filtered.map(e=><article className="pj-db-card" key={e.id}>
    <div className="pj-db-tags"><span>{e.fonte}</span><span>{e.categoria}</span></div>
    <h4>{e.nome}</h4>
    {e.classe&&<small>{e.classe}</small>}
    <p>{e.desc}</p>
    <small>{e.pagina?'Artigo: p. '+e.pagina+' · ':''}Mecânica pendente de conferência</small>
    {e.adicionavel&&onChoose&&<button type="button" onClick={()=>onChoose(e)}>{system==='fabula'?'Adicionar classe':e.tipo==='trilha'?'Selecionar trilha':'Registrar ritual'} como referência</button>}
   </article>)}
  </div>
  {!filtered.length&&<p role="status">Nenhuma referência corresponde à pesquisa.</p>}
 </section>;
}
