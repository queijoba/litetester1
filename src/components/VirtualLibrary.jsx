import React,{useEffect,useMemo,useState} from 'react';
import {LIBRARY_SYSTEMS,loadSystemLibrary} from './virtualLibraryData.js';
import RPGIcon from '../systems/shared/RPGIcon.jsx';
import RitualSymbol from '../systems/ordemParanormal/components/RitualSymbol.jsx';
import {FeatureIcon} from '../systems/ordemParanormal/components/FeatureEffect.jsx';
import '../systems/ordemParanormal/components/ritual-and-card.css';
import './virtual-library.css';
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const str=v=>typeof v==='string'||typeof v==='number'?String(v):Array.isArray(v)?v.filter(x=>typeof x==='string').join(', '):'';
const title=x=>str(x.nome||x.name)||'Sem nome';
const kind=x=>str(x.tipo)||'referência';
const cls=x=>str(x.classe||x.className||x.escola||x.classes)||(kind(x)==='classe'?title(x):'');
const desc=x=>str(x.resumoPt||x.desc||x.resumo||x.efeito||x.notes||x.descricao);
const icons={ordemParanormal:'ordo-realitas',dnd5e:'dnd5e',fabula:'fabula',dragonbane:'dragonbane','3det':'3det',somdas6:'som6'};
const marks={skyfall:'SKY',rotaZero:'RZ',cyberpunkRed:'RED'};
const hints={ordemParanormal:'Trilhas, poderes e rituais',dnd5e:'Classes, talentos e magias',fabula:'Classes, poderes e feitiços',skyfall:'Legados, maldições e trilhas',dragonbane:'Profissões, truques e magias','3det':'Vantagens e desvantagens',somdas6:'Antecedentes, habilidades e tormentos',rotaZero:'Kits, vantagens e defeitos',cyberpunkRed:'Papéis, perícias e equipamentos'};
const labels={antecedente:'Antecedentes',tormento:'Tormentos',heroica:'Habilidades heroicas',classe:'Classes',subclasse:'Subclasses',caracteristica:'Características','habilidade de subclasse':'Habilidades de subclasse',especies:'Espécies',origem:'Origens',trilha:'Trilhas',habilidade:'Habilidades',poderparanormal:'Poderes paranormais',ritual:'Rituais',poder:'Poderes',heroico:'Poderes heroicos',feitico:'Feitiços',vantagem:'Vantagens',desvantagem:'Desvantagens',tecnica:'Técnicas',maldicao:'Maldições',legado:'Legados',arquetipo:'Arquétipos',talento:'Talentos',pericia:'Perícias',papel:'Papéis','habilidade de papel':'Habilidades de papel',kit:'Kits',defeito:'Defeitos',profissao:'Profissões',magia:'Magias',truque:'Truques'};
const category=t=>labels[norm(t)]||t[0]?.toUpperCase()+t.slice(1);
const entryLabel=x=>({poderparanormal:'Poder paranormal',heroica:'Habilidade heroica',heroico:'Poder heroico',feitico:'Feitiço',arquetipo:'Arquétipo',especies:'Espécie',magias:'Magia',talentos:'Talento',antecedentes:'Antecedente',pericia:'Perícia',tecnica:'Técnica',maldicao:'Maldição'})[norm(kind(x))]||kind(x);
const page=x=>str(x.pagina??x.paginaLivro??x.page);
function Mark({id}){
 return <span className="vl-mark" aria-hidden="true">{icons[id]?<img src={'/system-icons/'+icons[id]+'.webp'} alt=""/>:marks[id]}</span>
}
function EntryIcon({system,entry,large=false}){
 const k=kind(entry);
 if(system==='ordemParanormal')return k==='ritual'?<RitualSymbol ritual={entry} large={large}/>:<FeatureIcon item={{...entry,classe:entry.classe||cls(entry)}} kind={k==='trilha'?'trilhas':k==='origem'?'origens':k} large={large}/>;
 const role=/magia|feitico|truque/.test(norm(k))?'spell':system==='cyberpunkRed'&&!/papel|pericia/.test(norm(k))?'item':'power';
 return <RPGIcon system={system} entry={entry} kind={role} large={large}/>;
}
export default function VirtualLibrary(){
 const [system,setSystem]=useState('');
 if(system)return <Catalog key={system} system={system} onBack={()=>setSystem('')}/>;
 return <section className="vl-choose" aria-label="Biblioteca Virtual">
  <h1>Biblioteca virtual</h1><p>Escolha um sistema para consultar a biblioteca da ficha.</p>
  <div className="vl-grid">{LIBRARY_SYSTEMS.map(([id,label])=>
   <button type="button" key={id} data-vl-system={id} aria-label={label} onClick={()=>setSystem(id)}>
    <Mark id={id}/><span><strong>{label}</strong><small>{hints[id]}</small></span><b aria-hidden="true">›</b>
   </button>)}</div>
 </section>;
}
function Catalog({system,onBack}){
 const name=LIBRARY_SYSTEMS.find(([id])=>id===system)[1];
 const list=React.useRef(null),detail=React.useRef(null);
 const [entries,setEntries]=useState([]),[busy,setBusy]=useState(true),[error,setError]=useState(false),[query,setQuery]=useState(''),[type,setType]=useState(''),[characterClass,setCharacterClass]=useState(''),[source,setSource]=useState(''),[limit,setLimit]=useState(40),[selected,setSelected]=useState(null);
 useEffect(()=>{let active=true;setBusy(true);setError(false);loadSystemLibrary(system).then(data=>{if(active){setEntries(data.filter(x=>x&&title(x)!=='Sem nome'));setBusy(false)}}).catch(()=>{if(active){setEntries([]);setBusy(false);setError(true)}});return()=>{active=false}},[system]);
 function change(set,v){set(v);setSelected(null);setLimit(40)}
 const types=useMemo(()=>[...new Set(entries.map(kind))].sort((a,b)=>a.localeCompare(b,'pt-BR')), [entries]);
 const classes=useMemo(()=>[...new Set(entries.map(cls).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR')),[entries]);
 const sources=useMemo(()=>[...new Set(entries.map(x=>str(x.fonte)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR')),[entries]);
 const filtered=useMemo(()=>entries.filter(x=>(!type||kind(x)===type)&&(!characterClass||cls(x)===characterClass)&&(!source||str(x.fonte)===source)&&(!query||norm([title(x),kind(x),entryLabel(x),cls(x),desc(x),str(x.fonte),str(x.requisito)].join(' ')).includes(norm(query)))).sort((a,b)=>title(a).localeCompare(title(b),'pt-BR')),[entries,type,characterClass,source,query]);
 useEffect(()=>{if(list.current)list.current.scrollTop=0},[query,type,characterClass,source]);
 useEffect(()=>{if(selected&&detail.current){detail.current.scrollTop=0;if(window.matchMedia('(max-width:680px)').matches)detail.current.scrollIntoView({block:'nearest'})}},[selected]);
 const fields=selected?[['Classe / escola',cls(selected)],['Nível / grau',str(selected.nivelMinimo??selected.nivel??selected.grau)],['Nível máximo',str(selected.nivelMaximo)],['NEX mínimo',str(selected.nexMinimo)],['Círculo',str(selected.circulo)],['Elemento',str(selected.elemento)],['Requisito',str(selected.requisito)],['Custo',str(selected.custo??selected.fv_nvl)],['Execução',str(selected.execucao)],['Alcance',str(selected.alcance)],['Duração',str(selected.duracao)],['Fonte',str(selected.fonte)],['Página',page(selected)]]:[];
 const reset=()=>{setQuery('');setSource('');setType('');change(setCharacterClass,'')};
 const related=selected&&kind(selected)==='classe'&&entries.some(x=>kind(x)!=='classe'&&cls(x)===title(selected));
 return <section className="vl-catalog" data-vl-system={system} aria-label="Biblioteca Virtual" data-no-contrast="true">
  <header className="vl-head"><Mark id={system}/><div><small>Biblioteca virtual</small><h1>{name}</h1></div>
   <button type="button" onClick={onBack}>‹ Sistemas</button></header>
  <div className="vl-tabs" role="group" aria-label="Categoria">
   <button type="button" aria-pressed={!type} onClick={()=>change(setType,'')}>Todas</button>
   {types.map(t=><button type="button" key={t} aria-pressed={type===t} onClick={()=>change(setType,t)}>{category(t)}</button>)}
  </div>
  <div className="vl-filters">
   <label>Buscar<input type="search" value={query} onChange={e=>change(setQuery,e.target.value)} placeholder="Nome, habilidade, classe…"/></label>
   {classes.length>0&&<label>Classe / escola<select value={characterClass} onChange={e=>change(setCharacterClass,e.target.value)}><option value="">Todas</option>{classes.map(c=><option key={c}>{c}</option>)}</select></label>}
   {sources.length>1&&<label>Fonte<select value={source} onChange={e=>change(setSource,e.target.value)}><option value="">Todas</option>{sources.map(f=><option key={f}>{f}</option>)}</select></label>}
   {(type||query||characterClass||source)&&<button type="button" onClick={reset}>Limpar filtros</button>}
  </div>
  <div className="vl-status" role="status">{busy?'Carregando catálogo…':error?'Não foi possível carregar o catálogo. Volte a Sistemas e tente novamente.':filtered.length===1?'1 referência encontrada':filtered.length+' referências encontradas'}</div>
  <div className="vl-columns" data-reading={!!selected}>
   <div className="vl-list" ref={list}>{filtered.slice(0,limit).map((x,i)=>
    <button type="button" key={String(x.id||title(x))+'-'+i} aria-pressed={selected===x} onClick={()=>setSelected(x)}>
     <EntryIcon system={system} entry={x}/><span><strong>{title(x)}</strong><small>{entryLabel(x)}{cls(x)&&cls(x)!==title(x)?' · '+cls(x):''}{page(x)?' · p. '+page(x):''}</small></span>
    </button>)}
    {limit<filtered.length&&<button type="button" onClick={()=>setLimit(l=>l+40)}>Carregar mais referências</button>}
    {!busy&&!error&&!filtered.length&&<p>Nenhum resultado para estes filtros.</p>}
   </div>
   <article className="vl-detail" ref={detail} aria-live="polite">{selected?<><button className="vl-return" onClick={()=>setSelected(null)} type="button">‹ Voltar aos resultados</button>
    <div className="vl-title"><EntryIcon system={system} entry={selected} large/><div><small>{entryLabel(selected)}</small><h2>{title(selected)}</h2></div></div>
    <p>{desc(selected)||'Entrada de índice. Consulte a fonte para os efeitos e requisitos completos.'}</p>
    <dl>{fields.filter(([,v])=>v).map(([k,v])=><React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
    {related&&<button type="button" onClick={()=>{reset();setCharacterClass(title(selected));const kinds=types.filter(t=>t!=='classe'&&entries.some(x=>kind(x)===t&&cls(x)===title(selected)));if(kinds.length===1)setType(kinds[0])}}>Ver habilidades da classe</button>}
    <button className="vl-close" onClick={()=>setSelected(null)} type="button">Fechar referência</button>
   </>:<div className="vl-empty"><Mark id={system}/><p>Selecione uma referência para consultar os detalhes.</p></div>}</article>
  </div>
  <footer>Catálogo de consulta do PJLite. Para as regras completas, consulte o livro indicado.</footer>
 </section>
}
