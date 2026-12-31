import MaterialBadge from './MaterialBadge.jsx';
import {materialLabel} from './materialSource.js';
import React,{useEffect,useMemo,useState} from 'react';
import {LIBRARY_SYSTEMS,LIBRARY_MENU,VICTORY_LIBRARIES,LIBRARY_ICONS,loadSystemLibrary} from './virtualLibraryData.js';
import RPGIcon from '../systems/shared/RPGIcon.jsx';
import RitualSymbol from '../systems/ordemParanormal/components/RitualSymbol.jsx';
import {FeatureIcon} from '../systems/ordemParanormal/components/FeatureEffect.jsx';
import '../systems/ordemParanormal/components/ritual-and-card.css';
import './virtual-library.css';
import {sectionOf,sectionsFor,facetsFor,visibleEntries,levelLabel} from './libraryNavigation.js';
const QuickRules=React.lazy(()=>import('./LibraryRules.jsx'));
import {norm,str,title,kind,cls,pageLabel,desc,referenceFields,searchText} from './virtualLibraryDetails.js';
const hints={ordemParanormal:'Trilhas, poderes e rituais',dnd5e:'Classes, talentos e magias',fabula:'Classes, poderes e feitiços',skyfall:'Legados, maldições e trilhas',dragonbane:'Profissões, truques e magias','3det':'Vantagens e desvantagens',somdas6:'Antecedentes, habilidades e tormentos',rotaZero:'Kits, vantagens e defeitos',cyberpunkRed:'Papéis, perícias e equipamentos'};
const labels={inata:'Habilidades inatas',antecedente:'Antecedentes',tormento:'Tormentos',heroica:'Habilidades heroicas',classe:'Classes',subclasse:'Subclasses',caracteristica:'Características','habilidade de subclasse':'Habilidades de subclasse',especies:'Espécies',origem:'Origens',trilha:'Trilhas',habilidade:'Habilidades',poderparanormal:'Poderes paranormais',ritual:'Rituais',poder:'Poderes',heroico:'Poderes heroicos',feitico:'Feitiços',vantagem:'Vantagens',desvantagem:'Desvantagens',tecnica:'Técnicas',maldicao:'Maldições',legado:'Legados',arquetipo:'Arquétipos',talento:'Talentos',pericia:'Perícias',papel:'Papéis','habilidade de papel':'Habilidades de papel',kit:'Kits',defeito:'Defeitos',profissao:'Profissões',magia:'Magias',truque:'Truques'};
const category=t=>labels[norm(t)]||t.charAt(0).toUpperCase()+t.slice(1);
const entryLabel=x=>({poderparanormal:'Poder paranormal',heroica:'Habilidade heroica',heroico:'Poder heroico',feitico:'Feitiço',arquetipo:'Arquétipo',especies:'Espécie',magias:'Magia',talentos:'Talento',antecedentes:'Antecedente',pericia:'Perícia',tecnica:'Técnica',maldicao:'Maldição'})[norm(kind(x))]||kind(x);
function Mark({id}){
 const [failed,setFailed]=useState(false);
 return <span className="vl-mark" aria-hidden="true" data-vl-icon={id}>
  {failed||!LIBRARY_ICONS[id]?<svg viewBox="0 0 24 24" width="80%" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>
   :<img src={'/system-icons/'+LIBRARY_ICONS[id]} alt="" onError={()=>setFailed(true)}/>}
 </span>
}
function EntryIcon({system,entry,large=false}){
 const k=kind(entry);
 if(system==='ordemParanormal')return k==='ritual'?<RitualSymbol ritual={entry} large={large}/>:<FeatureIcon item={{...entry,classe:entry.classe||cls(entry)}} kind={k==='trilha'?'trilhas':k==='origem'?'origens':k} large={large}/>;
 const role=/magia|feitico|truque/.test(norm(k))?'spell':system==='cyberpunkRed'&&!/papel|pericia/.test(norm(k))?'item':'power';
 return <RPGIcon system={system} entry={entry} kind={role} large={large}/>;
}
export default function VirtualLibrary(){
 const [system,setSystem]=useState('');
 if(system)return <Catalog key={system} system={system} onSelect={setSystem} onBack={()=>setSystem('')}/>;
 return <section className="vl-choose" data-no-contrast="true" aria-label="Biblioteca Virtual">
  <h1>Biblioteca virtual</h1><p>Escolha um sistema para consultar a biblioteca da ficha.</p>
  <div className="vl-grid">{LIBRARY_MENU.map(([id,label])=>
   <button type="button" key={id} data-vl-system={id} aria-label={label} onClick={()=>setSystem(id)}>
    <Mark id={id}/><span><strong>{label}</strong><small>{hints[id]}{id==='3det'&&<span className="vl-extra">Inclui Rota Zero</span>}</small></span>
   </button>)}</div>
 </section>;
}
function Catalog({system,onBack,onSelect}){
 const name=LIBRARY_SYSTEMS.find(([id])=>id===system)[1];
 const list=React.useRef(null),detail=React.useRef(null);
 const [entries,setEntries]=useState([]),[busy,setBusy]=useState(true),[error,setError]=useState(false);
 const [tab,setTab]=useState(''),[filters,setFilters]=useState({}),[limit,setLimit]=useState(40),[picked,setPicked]=useState(null);
 useEffect(()=>{
  let active=true;
  loadSystemLibrary(system).then(data=>{
   if(active){setEntries(data.filter(x=>x&&title(x)!=='Sem nome').map(x=>({...x,material:materialLabel(x,system)})));setBusy(false)}
  }).catch(()=>{if(active){setBusy(false);setError(true)}});
  return ()=>{active=false};
 },[system]);
 const types=useMemo(()=>sectionsFor(system,entries),[system,entries]);
 const type=tab||types[0]||'';
 const {criteria={},query=''}=filters[type]||{};
 const rows=useMemo(()=>entries.filter(x=>sectionOf(system,x)===type),[entries,system,type]);
 const facets=useMemo(()=>facetsFor(system,type,rows,criteria),[system,type,rows,criteria]);
 const index=useMemo(()=>new Map(entries.map(x=>[x,searchText(x,entryLabel(x)+' '+x.material)])),[entries]);
 const filtered=useMemo(()=>visibleEntries(rows,criteria,query,index,system,type),[rows,criteria,query,index,system,type]);
 const selected=picked||filtered[0];
 const fields=selected?referenceFields(selected):[];
 const career=system==='dnd5e'&&type==='classe';
 const relatedType={fabula:'poder',ordemParanormal:'habilidade',dnd5e:'classe'}[system];
 const related=selected&&kind(selected)==='classe'&&entries.some(x=>kind(x)!=='classe'&&sectionOf(system,x)===relatedType&&cls(x)===title(selected));
 function navigate(next,values){
  setTab(next);setPicked(null);setLimit(40);
  if(values)setFilters(prev=>({...prev,[next]:values}));
  if(list.current)list.current.scrollTop=0;
 }
 function filter(key,value){
  const next={...criteria,[key]:value};
  if(key==='classe')delete next.subclasse;
  if(key==='material')delete next.fonte;
  navigate(type,{criteria:next,query});
 }
 useEffect(()=>{
  if(!detail.current)return;
  detail.current.scrollTop=0;
  if(picked&&window.matchMedia('(max-width:680px)').matches)detail.current.scrollIntoView({block:'nearest'});
 },[picked,selected,type]);
 return <section className="vl-catalog" data-vl-system={system} aria-label="Biblioteca Virtual" data-no-contrast="true">
  <header className="vl-head"><Mark id={system}/><div><small>Biblioteca virtual</small><h1>{name}</h1></div>
   <button type="button" onClick={onBack}>‹ Sistemas</button></header>
  {VICTORY_LIBRARIES.some(([id])=>id===system)&&
   <div className="vl-editions" role="group" aria-label="Bibliotecas de 3DeT">
    {VICTORY_LIBRARIES.map(([id,label])=>
     <button type="button" key={id} aria-pressed={id===system} onClick={()=>onSelect(id)}>
      <Mark id={id}/>{label}
     </button>)}
   </div>}
  <div className="vl-tabs" role="group" aria-label="Categoria">
   {types.map(t=><button type="button" key={t} aria-pressed={type===t} onClick={()=>navigate(t)}>{category(t)}</button>)}
   <button className="vl-rules-tab" type="button" aria-pressed={type==='rules'} onClick={()=>navigate('rules')}>Ações e regras</button>
  </div>
  {type==='rules'?<React.Suspense fallback={<p className="vl-status">Carregando tabelas…</p>}><QuickRules system={system}/></React.Suspense>:<>
  <div className="vl-filters">
   <label>Buscar<input type="search" value={query} onChange={e=>navigate(type,{criteria,query:e.target.value})} placeholder={career?'Classe, subclasse ou habilidade…':'Buscar em '+category(type).toLocaleLowerCase('pt-BR')+'…'}/></label>
   {facets.map(({key,label,options})=><label key={key}>{label}
    <select value={criteria[key]||''} onChange={e=>filter(key,e.target.value)}>
     <option value="">Sem filtro</option>
     {options.map(v=><option key={v} value={v}>{key==='nivel'&&v==='0'?'Truque':v}</option>)}
    </select>
   </label>)}
   {(query||Object.values(criteria).some(Boolean))&&<button type="button" onClick={()=>navigate(type,{})}>Limpar filtros</button>}
  </div>
  <div className="vl-status" role="status">{busy?'Carregando catálogo…':error?'Não foi possível carregar o catálogo. Volte a Sistemas e tente novamente.':filtered.length===1?'1 referência encontrada':filtered.length+' referências encontradas'}</div>
  <div className="vl-columns" data-reading={!!picked}>
   <div className="vl-list" ref={list}>{filtered.slice(0,limit).map((x,i)=>
    <button type="button" key={String(x.id||title(x))+'-'+i} aria-pressed={selected===x} onClick={()=>setPicked(x)}>
     <EntryIcon system={system} entry={x}/><span>{career&&levelLabel(x)&&<span className="vl-level">{levelLabel(x)}</span>}<strong>{title(x)}</strong><MaterialBadge entry={x} system={system}/><small>{entryLabel(x)}{cls(x)&&cls(x)!==title(x)?' · '+cls(x):''}{x.subclasse&&kind(x)!=='subclasse'?' · '+x.subclasse:''}{pageLabel(x)?' · '+pageLabel(x):''}</small></span>
    </button>)}
    {limit<filtered.length&&<button type="button" onClick={()=>setLimit(l=>l+40)}>Carregar mais referências</button>}
    {!busy&&!error&&!filtered.length&&<p>Nenhum resultado para estes filtros.</p>}
   </div>
   <article className="vl-detail" ref={detail} aria-live="polite">{selected?<><button className="vl-return" onClick={()=>setPicked(null)} type="button">‹ Voltar aos resultados</button>
    <div className="vl-title"><EntryIcon system={system} entry={selected} large/><div><small>{entryLabel(selected)}</small><h2>{title(selected)}</h2><MaterialBadge entry={selected} system={system}/></div></div>
    <p>{desc(selected)||'Entrada de índice. Consulte a fonte para os efeitos e requisitos completos.'}</p>
    <dl>{fields.filter(([,v])=>v).map(([k,v])=><React.Fragment key={k}><dt>{k}</dt><dd style={{whiteSpace:'pre-line'}}>{v}</dd></React.Fragment>)}</dl>
    {related&&(!career||criteria.classe!==title(selected))&&<button type="button" onClick={()=>navigate(relatedType,{criteria:{classe:title(selected)}})}>{career?'Ver progressão e subclasses':system==='fabula'?'Ver poderes da classe':'Ver habilidades da classe'}</button>}
   </>:<div className="vl-empty"><Mark id={system}/><p>{busy?'Carregando…':error?'Catálogo indisponível.':'Nenhuma referência encontrada.'}</p></div>}</article>
  </div>
  </>}
  <footer>Catálogo de consulta do PJLite. Para as regras completas, consulte o livro indicado.</footer>
 </section>
}

