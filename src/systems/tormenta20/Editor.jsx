import React,{useState} from 'react';
import {T20_ATTRS,T20_CLASSES,T20_RACES,T20_CONDITIONS,createT20Sheet,t20Derived,t20Skill,t20SkillDetails,normalizeT20Skills,syncT20,signed,t20Chat} from './model.js';
import {T20_SOURCES,T20_LIBRARY,T20_THREATS,EDITIONS,sourceLabel,T20_ADVENTURES} from './catalog.js';
import {sheetVisual,safeSheetImage,compressSheetImage} from '../../cloud/sheetVisual.js';
import './style.css';
const fold=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const number=x=>x===''?'':Number(x);
const arr=x=>Array.isArray(x)?x:[];
const labelFor={for:'FOR',des:'DES',con:'CON',int:'INT',sab:'SAB',car:'CAR'};
function Field({label,value,onChange,type='text',min,max,step,placeholder,list,disabled=false}){return <label className="t20-field"><span>{label}</span><input type={type} value={value??''} onChange={e=>onChange(type==='number'?number(e.target.value):e.target.value)} min={min} max={max} step={step} placeholder={placeholder} list={list} disabled={disabled}/></label>}
function Select({label,value,onChange,options}){return <label className="t20-field"><span>{label}</span><select value={value??''} onChange={e=>onChange(e.target.value)}>{options.map(o=>{const a=Array.isArray(o)?o:[o,o];return <option key={a[0]} value={a[0]}>{a[1]}</option>})}</select></label>}
function Toggle({label,checked,onChange}){return <label className="t20-toggle"><input type="checkbox" checked={!!checked} onChange={e=>onChange(e.target.checked)}/><span>{label}</span></label>}
function TextArea({label,value,onChange,placeholder}){return <label className="t20-field"><span>{label}</span><textarea rows={3} value={value??''} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></label>}
function Section({title,action,children}){return <section className="t20-panel"><div className="t20-panel-head"><h3>{title}</h3>{action}</div>{children}</section>}
const emptyPower={nome:'',categoria:'',custo:'',requisitos:'',desc:'',fonte:'',pagina:''};
const emptySpell={nome:'',circulo:1,escola:'',custo:'',execucao:'',alcance:'',alvo:'',duracao:'',resistencia:'',desc:'',aprimoramentos:'',fonte:'',pagina:''};
const emptyItem={nome:'',categoria:'',quantidade:1,espacos:1,preco:'',desc:'',fonte:'',pagina:''};
const emptyAttack={nome:'',pericia:'Luta',bonusManual:'',dano:'',critico:'20/x2',tipo:'',alcance:'',desc:''};
export function T20Banner({onCreate}){
 return <div className="lite-feature-campaign t20-feature-banner" aria-label="Tormenta20">
  <div className="t20-feature-copy"><span>PJ LITE · NOVO SISTEMA</span><h2>Tormenta20</h2><p>Jogo do Ano · Fichas de personagem, ameaças e biblioteca.</p><button type="button" onClick={onCreate}>Criar personagem</button></div>
 </div>;
}
export function T20ThreatPicker({onSelect}){
 const [open,O]=useState(false),[q,Q]=useState(''),[source,S]=useState('all'),[kind,K]=useState('all');
 const models=T20_THREATS.filter(m=>(source==='all'||m.fonteReferencia===source)&&(kind==='all'||m.type===kind)&&fold(m.nome+' '+m.t20.tipoCriatura).includes(fold(q)));
 return <div className="t20-picker-wrap"><button type="button" className="t20-picker" onClick={()=>O(v=>!v)} aria-expanded={open}><b>T20</b><span><strong>Tormenta20</strong><small>NPCs e ameaças • Jogo do Ano · Prévia</small></span><span aria-hidden="true">{open?'−':'+'}</span></button>{open&&<div className="t20-threat-picker">
 <button type="button" onClick={()=>onSelect(createT20Sheet('ameaca'))}>＋ Ameaça em branco</button> <button type="button" onClick={()=>onSelect(createT20Sheet('pnj'))}>＋ NPC em branco</button>
 <div className="t20-grid t20-three"><Field label="Buscar modelo" value={q} onChange={Q}/><Select label="Tipo" value={kind} onChange={K} options={[['all','Todos'],['ameaca','Ameaças'],['pnj','NPCs']]}/><Select label="Material de referência" value={source} onChange={S} options={ [['all','Todos'],['npcs','Guia de NPCs'],['ameacas','Ameaças de Arton'],['bestiario','Bestiário de Arton']]}/></div>
 <p className="t20-muted">{models.length} modelos de referência disponíveis.</p><div className="t20-models">{models.map(m=><button key={m.nome} type="button" onClick={()=>onSelect(m)}><strong>{m.nome}</strong><small>ND {m.t20.nd} · PV {m.status.pvMax} · Defesa {m.status.defesa}</small><small>{sourceLabel(m.fonteReferencia)} · adaptação PJLite</small></button>)}</div></div>}</div>
}
function Library({data,onPick,onToggle}){
 const [query,Q]=useState(''),[source,S]=useState('all'),[kind,K]=useState('all'),[edition,E]=useState('all');
 const matches=T20_LIBRARY.filter(r=>(source==='all'||r.fonte===source)&&(kind==='all'||r.tipo===kind)&&(edition==='all'||String(r.edicao)===edition)&&fold([r.nome,r.tipo,sourceLabel(r.fonte),r.categoria,r.edicao,r.pagina].join(' ')).includes(fold(query)));
 const [limit,L]=useState(48);
 const change=fn=>v=>{fn(v);L(48)};
 return <div className="t20-library">
 <Section title="Acervo e suplementos"><p className="t20-muted">Ative os materiais permitidos na mesa. Os registros de consulta indicam livro e página; anote os efeitos a partir do seu exemplar.</p><div className="t20-sources">{T20_SOURCES.map(s=><Toggle key={s.id} label={s.nome} checked={s.id==='basico'||data.t20?.fontes?.includes(s.id)} onChange={v=>{if(s.id!=='basico')onToggle(s.id,v)}}/>)}</div></Section>
 <Section title="Biblioteca"><div className="t20-grid t20-three"><Field label="Pesquisar" value={query} onChange={change(Q)} placeholder="Nome, material ou edição"/><Select label="Fonte" value={source} onChange={v=>{S(v);E('all');L(48)}} options={[['all','Todas as fontes'],...T20_SOURCES.map(s=>[s.id,s.nome])]}/><Select label="Categoria" value={kind} onChange={change(K)} options={['all','Raça','Classe','Origem','Divindade','Poder','Magia','Item','Material'].map(x=>[x,x==='all'?'Todas':x])}/>{EDITIONS[source]&&<Select label="Edição" value={edition} onChange={change(E)} options={ [['all','Todas as edições'],...EDITIONS[source].map(n=>[String(n),'#'+n])]}/>}</div><div className="t20-library-result" role="status">{matches.length} referências · {Math.min(limit,matches.length)} exibidas</div>
 <div className="t20-models">{matches.slice(0,limit).map(r=><article className="t20-library-card" key={r.id}><div><strong>{r.nome}</strong><small>{r.tipo} · {sourceLabel(r.fonte)}{r.edicao?' #'+r.edicao:''}{r.pagina?' · '+(/^[0-9]/.test(r.pagina)?'p. ':'')+r.pagina:''}</small>{r.categoria&&<small>{r.categoria}</small>}{r.resumo&&<p>{r.resumo}</p>}</div>{r.tipo!=='Material'&&<button type="button" onClick={()=>onPick(r)}>Adicionar</button>}</article>)}</div>{matches.length>limit&&<button type="button" onClick={()=>L(n=>n+48)}>Mostrar mais</button>}{!matches.length&&<p>Nenhuma referência encontrada.</p>}<p className="t20-muted">A biblioteca é um índice inicial, não uma reprodução dos livros. Magias, poderes e itens adicionados conservam a referência e ficam editáveis. Consulte a errata v1.1 de novembro de 2026.</p></Section></div>
}
export default function T20Editor({data,setData,showToast}){
 const [tab,T]=useState('perfil'),[filter,F]=useState(''),[trainedOnly,TO]=useState(false),[expanded,X]=useState({}),[portraitUrl,U]=useState(''),[portraitError,PE]=useState('');
 const base=createT20Sheet(data.type);
 const v={...base,...data,bio:{...base.bio,...data.bio},t20:{...base.t20,...data.t20},status:{...base.status,...data.status},atributos:{...base.atributos,...data.atributos},pericias:normalizeT20Skills(Array.isArray(data.pericias)?data.pericias:base.pericias)};
 const t=v.t20,b=v.bio,st=v.status,d=t20Derived(v),pc=v.type==='pc';
 const patch=(f)=>setData(prev=>{const old={...base,...prev,bio:{...base.bio,...prev.bio},status:{...base.status,...prev.status},t20:{...base.t20,...prev.t20},atributos:{...base.atributos,...prev.atributos},pericias:normalizeT20Skills(Array.isArray(prev.pericias)?prev.pericias:base.pericias)};return syncT20(f(old))});
 const field=(key,value)=>patch(x=>({...x,[key]:value}));
 const nest=(key,k,value)=>patch(x=>({...x,[key]:{...(x[key]||{}),[k]:value}}));
 const bio=(k,val)=>nest('bio',k,val),rule=(k,val)=>nest('t20',k,val),status=(k,val)=>nest('status',k,val);
 const add=(key,obj)=>{const id=crypto.randomUUID();patch(x=>({...x,[key]:[...arr(x[key]),{...obj,id}]}));if(key!=='pericias')X(z=>({...z,[key+':'+id]:true}))};
 const portrait=sheetVisual(v).portrait;
 const changePortrait=url=>{PE('');patch(x=>({...x,bio:{...x.bio,imagem:url},meta:{...x.meta,visual:{...x.meta?.visual,portrait:url,hideDefaultIcon:!url}}}));showToast?.(url?'Retrato atualizado.':'Retrato removido.')};
 const uploadPortrait=async ev=>{const file=ev.target.files?.[0];ev.target.value='';if(!file)return;try{changePortrait(await compressSheetImage(file))}catch(err){showToast?.(err.message||'Não foi possível usar a imagem.')}};
 const savePortraitUrl=()=>{const url=safeSheetImage(portraitUrl.trim(),120000);if(!url||!url.startsWith('https://'))return showToast?.('Informe uma URL HTTPS de uma imagem.');changePortrait(url);U('')};
 const setPiecePenalty=(key,value)=>patch(x=>{const next={...x.t20,[key]:value};next.penalidadeArmadura=Math.abs(Number(next.armaduraPenalidade)||0)+Math.abs(Number(next.escudoPenalidade)||0);return {...x,t20:next}});
 const edit=(key,i,k,value)=>patch(x=>({...x,[key]:arr(x[key]).map((z,j)=>j===i?{...z,[k]:value}:z)}));
 const remove=(key,i)=>patch(x=>({...x,[key]:arr(x[key]).filter((_,j)=>i!==j)}));
 const updateClasses=fn=>patch(x=>({...x,t20:{...x.t20,classes:fn(arr(x.t20.classes))}}));
 const toggleSource=(id,val)=>patch(x=>({...x,t20:{...x.t20,fontes:val?[...new Set([...arr(x.t20.fontes),id,'basico'])]:arr(x.t20.fontes).filter(s=>s!==id)}}));
 const pick=r=>{
  const ref={nome:r.nome,fonte:sourceLabel(r.fonte)+(r.edicao?' #'+r.edicao:''),pagina:r.pagina,categoria:r.categoria||''};
  if(r.tipo==='Raça')bio('raca',r.nome);
  else if(r.tipo==='Origem')bio('origem',r.nome);
  else if(r.tipo==='Divindade')bio('divindade',r.nome);
  else if(r.tipo==='Classe')updateClasses(c=>c.length?c.map((x,i)=>i===0?{...x,nome:r.nome,pvInicial:'',pvNivel:'',pmNivel:''}:x):[{nome:r.nome,nivel:1}]);
  else if(r.tipo==='Poder')add('poderes',{...emptyPower,...ref,custo:r.custo??'',requisitos:r.requisitos??'',desc:r.resumo??''});
  else if(r.tipo==='Magia')add('magias',{...emptySpell,...ref});
  else if(r.tipo==='Item')add('inventario',{...emptyItem,...ref,preco:r.preco??'',espacos:r.espacos??1,desc:r.resumo??''});
  if(!t.fontes?.includes(r.fonte))toggleSource(r.fonte,true);
  showToast?.(r.nome+' registrado. Confira as regras no material.');
 };
 React.useEffect(()=>{const fn=()=>T('biblioteca');window.addEventListener('pjlite:t20-library',fn);return()=>window.removeEventListener('pjlite:t20-library',fn)},[]);
 const specs={
  ataques:[['nome','Ataque'],['pericia','Perícia'],['bonusManual','Bônus manual','number'],['dano','Dano'],['critico','Crítico'],['tipo','Tipo de dano'],['alcance','Alcance'],['desc','Efeitos / observações','area']],
  poderes:[['nome','Nome'],['categoria','Categoria'],['custo','Custo em PM'],['requisitos','Pré-requisitos'],['fonte','Fonte'],['pagina','Página'],['desc','Efeito / anotações','area']],
  magias:[['nome','Magia'],['circulo','Círculo','number'],['escola','Escola'],['custo','Custo em PM'],['execucao','Execução'],['alcance','Alcance'],['alvo','Alvo / área'],['duracao','Duração'],['resistencia','Resistência'],['fonte','Fonte'],['pagina','Página'],['desc','Efeito','area'],['aprimoramentos','Aprimoramentos','area']],
  inventario:[['nome','Item'],['categoria','Categoria'],['quantidade','Qtd.','number'],['espacos','Espaços por unidade','number'],['preco','Valor T$','number'],['fonte','Fonte'],['pagina','Página'],['desc','Descrição / melhorias','area']]
 };
 const atkBonus=item=>item.bonusManual!==undefined&&item.bonusManual!==''?Number(item.bonusManual):t20Skill(v,item.pericia||'Luta');
 const quickSkills=v.pericias.map((row,i)=>({...row,i})).filter(r=>(!trainedOnly||r.treinada)&&fold(r.nome+' '+(r.especialidade||'')).includes(fold(filter)));
 const skillTitle=r=>r.nome+(r.especialidade?' ('+r.especialidade+')':'');
 const profileAttrs=<div className="t20-attributes">{T20_ATTRS.map(([k,n])=><label key={k} className="t20-attribute"><span>{labelFor[k]}</span><input aria-label={n} type="number" value={v.atributos?.[k]??0} onChange={ev=>nest('atributos',k,number(ev.target.value))}/><small>{n}</small></label>)}</div>;
 const tile=(label,value)=><div className="t20-tile"><span>{label}</span><strong>{value}</strong></div>;
 const resource=(label,key,max)=> <div className={'t20-resource '+(key==='pv'?'t20-pv':'t20-pm')}><span>{label}</span><div className="t20-resource-values"><label><small>Atual</small><input type="number" aria-label={key.toUpperCase()+' atuais'} value={st[key+'Atual']??max} onChange={ev=>status(key+'Atual',number(ev.target.value))}/></label><b>/</b><label><small>Máximo</small><input type="number" min={key==='pv'?1:0} aria-label={key.toUpperCase()+' máximos'} value={max} disabled={pc&&!t.manualRecursos} onChange={ev=>status(key+'Max',number(ev.target.value))}/></label></div></div>;
 const resourceStrip=<div className="t20-status-grid">{resource('Pontos de Vida','pv',d.maxPV)}{resource('Pontos de Mana','pm',d.maxPM)}{tile('Defesa',d.defense)}{tile('Iniciativa',signed(d.init))}</div>;
 const classPanel=pc&&<Section title="Classe e nível" action={<button type="button" className="t20-add" onClick={()=>updateClasses(c=>[...c,{nome:'',nivel:1}])}>+ Multiclasse</button>}>
  <div className="t20-class-list">{arr(t.classes).map((c,i)=><div className="t20-class-line" key={i}><Field label={i===0?'Classe':'Multiclasse '+i} value={c.nome} list="t20-classes" onChange={val=>updateClasses(cs=>cs.map((z,j)=>j===i?{...z,nome:val}:z))}/><Field label="Nível" type="number" min={1} max={20} value={c.nivel} onChange={val=>updateClasses(cs=>cs.map((z,j)=>j===i?{...z,nivel:val}:z))}/>{i>0&&<button type="button" className="t20-delete" aria-label={'Remover multiclasse '+i} onClick={()=>updateClasses(cs=>cs.filter((_,j)=>j!==i))}>×</button>}{!T20_CLASSES.some(x=>x.nome===c.nome)&&<div className="t20-wide t20-grid t20-three"><Field label="PV inicial" type="number" value={c.pvInicial??12} onChange={val=>updateClasses(cs=>cs.map((z,j)=>j===i?{...z,pvInicial:val}:z))}/><Field label="PV por nível" type="number" value={c.pvNivel??3} onChange={val=>updateClasses(cs=>cs.map((z,j)=>j===i?{...z,pvNivel:val}:z))}/><Field label="PM por nível" type="number" value={c.pmNivel??3} onChange={val=>updateClasses(cs=>cs.map((z,j)=>j===i?{...z,pmNivel:val}:z))}/></div>}</div>)}</div>
  <datalist id="t20-classes">{T20_CLASSES.map(c=><option key={c.nome} value={c.nome}/>)}</datalist>
  <div className="t20-grid t20-four">{tile('Nível total',d.level)}{tile('Treino',signed(d.training))}<Field label="Experiência" type="number" min={0} value={t.xp} onChange={val=>rule('xp',val)}/><Field label="Próximo nível" type="number" min={0} value={t.xpProximo} onChange={val=>rule('xpProximo',val)}/></div>
 </Section>;
 const skillFilters=<div className="t20-skill-filters"><Field label="Buscar perícia" value={filter} onChange={F} placeholder="Nome ou Ofício"/><Toggle label="Só treinadas" checked={trainedOnly} onChange={TO}/></div>;
 function renderSkills(){
  return <Section title="Perícias" action={<button type="button" className="t20-add" onClick={()=>add('pericias',{nome:'Nova perícia',atributo:'int',treinada:false,bonus:0,manual:'',penalidade:false,somenteTreinada:false})}>+ Perícia</button>}>
   {skillFilters}
   <div className="t20-skills-grid">{quickSkills.map(r=>{const calc=t20SkillDetails(v,r,d.level),id='pericia:'+r.i,isOpen=!!expanded[id];return <article className="t20-skill" key={r.id||r.i}>
   <div className="t20-skill-row"><div className="t20-skill-name"><strong>{skillTitle(r)} {r.somenteTreinada&&<sup title="Somente treinada">†</sup>}{r.penalidade&&<sup title="Penalidade de armadura">‡</sup>}</strong><small>{labelFor[calc.attr]||'INT'}</small></div><label className="t20-skill-check" title="Treinada"><input aria-label={'Treinada '+r.nome} type="checkbox" checked={!!r.treinada} onChange={ev=>edit('pericias',r.i,'treinada',ev.target.checked)}/><small>Treino</small></label><label className="t20-skill-other"><small>Outros</small><input type="number" aria-label={'Bônus '+r.nome} value={r.bonus??0} onChange={ev=>edit('pericias',r.i,'bonus',number(ev.target.value))}/></label><div className="t20-skill-total"><small>Total</small><strong aria-label={'Total '+r.nome}>{signed(calc.total)}</strong></div><button type="button" className="t20-disclosure" aria-label={'Detalhes de '+r.nome} aria-expanded={isOpen} onClick={()=>X(z=>({...z,[id]:!isOpen}))}>{isOpen?'⌃':'⌄'}</button></div>
   {isOpen&&<div className="t20-skill-detail"><div className="t20-breakdown"><span>½ nível <b>{calc.half}</b></span><span>Atributo <b>{signed(calc.attribute)}</b></span><span>Treino <b>{signed(calc.training)}</b></span><span>Armadura <b>{calc.penalty}</b></span></div><div className="t20-grid t20-two"><Field label="Nome" value={r.nome} onChange={val=>edit('pericias',r.i,'nome',val)}/><Select label="Atributo" value={calc.attr} options={T20_ATTRS.map(([k,n])=>[k,n])} onChange={val=>edit('pericias',r.i,'atributo',val)}/>{/^Ofício/.test(r.nome)&&<Field label={'Especialidade de '+r.nome} value={r.especialidade||''} onChange={val=>edit('pericias',r.i,'especialidade',val)}/>}<Field label="Total manual" type="number" placeholder="Automático" value={r.manual??''} onChange={val=>edit('pericias',r.i,'manual',val)}/><Toggle label="Somente treinada" checked={r.somenteTreinada} onChange={val=>edit('pericias',r.i,'somenteTreinada',val)}/><Toggle label="Penalidade de armadura" checked={r.penalidade} onChange={val=>edit('pericias',r.i,'penalidade',val)}/>{r.id&&<button type="button" className="t20-delete" onClick={()=>remove('pericias',r.i)}>Remover perícia</button>}</div></div>}
   </article>})}</div>
   {!quickSkills.length&&<p className="t20-muted">Nenhuma perícia encontrada.</p>}<small>† Somente treinada · ‡ Penalidade de armadura.</small>
  </Section>;
 }
 const entrySummary=(key,x)=>key==='ataques'?[signed(atkBonus(x))+' ataque',x.dano,x.critico&&'Crít. '+x.critico,x.tipo,x.alcance].filter(Boolean).join(' · '):key==='magias'?[x.circulo&&x.circulo+'º círculo',x.escola,x.custo&&x.custo+' PM',x.execucao,x.alcance].filter(Boolean).join(' · '):key==='inventario'?['×'+(x.quantidade??1),(x.espacos??1)+' espaço(s)',x.categoria,x.preco!==''&&x.preco!=null?'T$ '+x.preco:''].filter(Boolean).join(' · '):[x.categoria,x.custo&&x.custo+' PM',x.fonte].filter(Boolean).join(' · ');
 const move=(key,i,step)=>patch(x=>{const list=[...arr(x[key])],j=i+step;if(j<0||j>=list.length)return x;[list[i],list[j]]=[list[j],list[i]];return {...x,[key]:list}});
 function renderEntries(key,title,empty){
  const singular={ataques:'Ataque',poderes:'Habilidade',magias:'Magia',inventario:'Item'}[key];
  return <Section title={title} action={<button type="button" className="t20-add" onClick={()=>add(key,empty)}>+ {singular}</button>}>
  {!arr(v[key]).length&&<p className="t20-muted">Nenhum registro.</p>}
  <div className={'t20-entry-list t20-'+key+'-cards'}>{arr(v[key]).map((item,i)=>{const id=key+':'+(item.id||i),isOpen=expanded[id]??!item.nome;return <article className="t20-entry" key={item.id||i}>
  <div className="t20-entry-title"><div className="t20-entry-name"><strong>{item.nome||singular+' '+(i+1)}</strong><small>{entrySummary(key,item)}</small></div><div className="t20-entry-actions"><button type="button" disabled={i===0} aria-label={'Mover '+(item.nome||singular)+' para cima'} onClick={()=>move(key,i,-1)}>↑</button><button type="button" disabled={i===arr(v[key]).length-1} aria-label={'Mover '+(item.nome||singular)+' para baixo'} onClick={()=>move(key,i,1)}>↓</button><button type="button" aria-expanded={isOpen} onClick={()=>X(z=>({...z,[id]:!isOpen}))}>{isOpen?'Recolher':'Editar'}</button><button type="button" className="t20-delete" onClick={()=>remove(key,i)} aria-label={'Remover '+(item.nome||singular)}>×</button></div></div>
  {isOpen?<div className="t20-grid t20-two">{specs[key].map(([k,l,ty])=>ty==='area'?<div className="t20-wide" key={k}><TextArea label={l} value={item[k]} onChange={val=>edit(key,i,k,val)}/></div>:k==='pericia'?<Select key={k} label={l} value={item[k]||'Luta'} onChange={val=>edit(key,i,k,val)} options={v.pericias.map(a=>a.nome)}/>:<Field key={k} label={l} type={ty||'text'} value={item[k]} onChange={val=>edit(key,i,k,val)} step={k==='espacos'||k==='preco'?'0.1':undefined}/>)}</div>:item.desc&&<p className="t20-entry-description">{item.desc}</p>}
  </article>})}</div></Section>;
 }
 return <main className="t20-sheet t20-lite-sheet" aria-label="Ficha Tormenta20">
 <div className="t20-print"><h1>Tormenta20 · {b.nome}</h1>{t20Chat(v).replace(/\*\*/g,"")}</div>
 <nav className="t20-tabs no-print" aria-label="Seções Tormenta20">{[['perfil','Ficha'],['combate','Status & Combate'],['pericias','Perícias'],['poderes','Habilidades'],['magias','Magias'],['inventario','Inventário'],['notas','Notas'],['biblioteca','Biblioteca']].map(([id,name])=><button type="button" key={id} aria-pressed={tab===id} onClick={()=>T(id)}>{name}</button>)}</nav>
 {tab==='perfil'&&<>
 <Section title={pc?'Identidade':'Identificação da ameaça / NPC'}>
  <div className="t20-identity-layout">
   <div className="t20-portrait-column">
    <div className="t20-portrait-frame">{portrait&&portraitError!==portrait?<img src={portrait} alt={'Retrato de '+(b.nome||'personagem')} onError={()=>PE(portrait)} referrerPolicy="no-referrer"/>:<span>Sem retrato</span>}</div>
    <label className="t20-upload-label">Escolher imagem<input aria-label="Enviar retrato" type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={uploadPortrait}/></label>
    <details className="t20-portrait-options"><summary>Imagem por link</summary><Field label="URL HTTPS" value={portraitUrl} onChange={U} placeholder="https://…"/><button type="button" onClick={savePortraitUrl}>Aplicar</button></details>
    {portrait&&<button type="button" className="t20-delete" onClick={()=>changePortrait('')}>Remover retrato</button>}
   </div>
   <div className="t20-identity-fields">
    <div className="t20-grid t20-three"><div className="t20-wide"><Field label={pc?'Nome do personagem':'Nome'} value={b.nome} onChange={val=>bio('nome',val)}/></div>
    {pc?<><Field label="Jogador(a)" value={b.jogador} onChange={val=>bio('jogador',val)}/><Field label="Raça" value={b.raca} list="t20-races" onChange={val=>bio('raca',val)}/><datalist id="t20-races">{T20_RACES.map(([n])=><option key={n} value={n}/>)}</datalist><Field label="Origem" value={b.origem} list="t20-origens" onChange={val=>bio('origem',val)}/><datalist id="t20-origens">{T20_LIBRARY.filter(x=>x.tipo==='Origem').map(x=><option key={x.id} value={x.nome}/>)}</datalist><Field label="Divindade" value={b.divindade} list="t20-deuses" onChange={val=>bio('divindade',val)}/><datalist id="t20-deuses">{T20_LIBRARY.filter(x=>x.tipo==='Divindade').map(x=><option key={x.id} value={x.nome}/>)}</datalist><Field label="Conceito" value={b.conceito} onChange={val=>bio('conceito',val)}/></>:<><Field label="ND" value={t.nd} onChange={val=>rule('nd',val)}/><Select label="Papel" value={t.categoria} onChange={val=>rule('categoria',val)} options={['Solo','Lacaio','Especial']}/><Field label="Tipo de criatura" value={t.tipoCriatura} onChange={val=>rule('tipoCriatura',val)}/><Field label="Nível de referência" type="number" min={1} value={b.nivel} onChange={val=>bio('nivel',val)}/></>}
    <Field label="Tamanho" value={b.tamanho} onChange={val=>bio('tamanho',val)}/><Field label="Deslocamento" value={st.deslocamento} onChange={val=>status('deslocamento',val)}/></div>
    <h4 className="t20-subheading">Atributos</h4>{profileAttrs}
   </div>
  </div>
 </Section>
 <div className="t20-profile-grid">
 {classPanel}
 <Section title="Status" action={<button type="button" onClick={()=>T('combate')}>Detalhes</button>}>{resourceStrip}<div className="t20-grid t20-three t20-saves">{tile('Fortitude',signed(t20Skill(v,'Fortitude')))}{tile('Reflexos',signed(t20Skill(v,'Reflexos')))}{tile('Vontade',signed(t20Skill(v,'Vontade')))}</div></Section>
 </div>
 <Section title="Proficiências e características"><div className="t20-grid t20-two"><TextArea label="Proficiências" value={b.proficiencias} onChange={val=>bio('proficiencias',val)}/><TextArea label="Outras características" value={b.caracteristicas} onChange={val=>bio('caracteristicas',val)}/></div></Section>
 </>}
 {tab==='pericias'&&renderSkills()}
 {tab==='combate'&&<>
 <Section title="Recursos">{resourceStrip}<div className="t20-grid t20-four">{pc&&<><Toggle label="Editar máximos manualmente" checked={t.manualRecursos} onChange={val=>rule('manualRecursos',val)}/><Field label="PV adicionais" type="number" value={t.pvExtra} disabled={t.manualRecursos} onChange={val=>rule('pvExtra',val)}/><Field label="PM adicionais" type="number" value={t.pmExtra} disabled={t.manualRecursos} onChange={val=>rule('pmExtra',val)}/></>}<button type="button" onClick={()=>patch(x=>({...x,status:{...x.status,pvAtual:d.maxPV,pmAtual:d.maxPM}}))}>Restaurar PV e PM</button></div></Section>
 <Section title="Defesa, armadura e escudo">
  <div className="t20-defense-formula"><div><small>Base</small><strong>10</strong></div><b>+</b><div><small>DES</small><strong>{t.armaduraPesada?0:v.atributos.des||0}</strong></div><b>+</b><div><small>Armadura</small><strong>{t.armadura||0}</strong></div><b>+</b><div><small>Escudo</small><strong>{t.escudo||0}</strong></div><b>+</b><div><small>Outros</small><strong>{t.defesaExtra||0}</strong></div><b>=</b><div className="t20-defense-total"><small>Defesa</small><strong>{d.defense}</strong></div></div>
  <div className="t20-grid t20-four"><Toggle label="Defesa manual" checked={t.manualDefesa} onChange={val=>rule('manualDefesa',val)}/><Field label="Defesa" type="number" value={d.defense} disabled={pc&&!t.manualDefesa} onChange={val=>status('defesa',val)}/><Field label="Outros ajustes" type="number" value={t.defesaExtra} onChange={val=>rule('defesaExtra',val)}/><Toggle label="Armadura pesada (sem DES)" checked={t.armaduraPesada} onChange={val=>rule('armaduraPesada',val)}/></div>
  <div className="t20-protection-grid"><article className="t20-entry"><h4>Armadura</h4><Field label="Nome da armadura" value={t.armaduraNome} onChange={val=>rule('armaduraNome',val)}/><div className="t20-grid t20-two"><Field label="Bônus de Defesa" type="number" value={t.armadura} onChange={val=>rule('armadura',val)}/><Field label="Penalidade da armadura" type="number" min={0} value={t.armaduraPenalidade} onChange={val=>setPiecePenalty('armaduraPenalidade',val)}/></div></article><article className="t20-entry"><h4>Escudo</h4><Field label="Nome do escudo" value={t.escudoNome} onChange={val=>rule('escudoNome',val)}/><div className="t20-grid t20-two"><Field label="Bônus de Defesa" type="number" value={t.escudo} onChange={val=>rule('escudo',val)}/><Field label="Penalidade do escudo" type="number" min={0} value={t.escudoPenalidade} onChange={val=>setPiecePenalty('escudoPenalidade',val)}/></div></article></div>
  <div className="t20-grid t20-three"><Field label="Penalidade total de armadura" type="number" min={0} value={t.penalidadeArmadura} onChange={val=>rule('penalidadeArmadura',val)}/><Field label="Deslocamento" value={st.deslocamento} onChange={val=>status('deslocamento',val)}/>{tile('Iniciativa',signed(d.init))}</div>
 </Section>
 {renderEntries('ataques','Ataques',emptyAttack)}
 <Section title="Condições"><div className="t20-sources">{T20_CONDITIONS.map(c=><Toggle key={c} label={c} checked={v.condicoes?.[c]} onChange={val=>nest('condicoes',c,val)}/>)}</div><p className="t20-muted">Marcadores não aplicam efeitos automaticamente.</p></Section></>}
 {tab==='poderes'&&<>{renderEntries('poderes','Habilidades e poderes',emptyPower)}</>}
 {tab==='magias'&&<><Section title="Conjuração"><div className="t20-grid t20-four"><Select label="Atributo-chave" value={t.magicAttr} onChange={val=>rule('magicAttr',val)} options={T20_ATTRS}/><Field label="Ajuste de CD" type="number" value={t.cdExtra} onChange={val=>rule('cdExtra',val)}/><div className="t20-tile"><span>CD de magia</span><strong>{d.dc}</strong></div><div className="t20-tile"><span>Mana atual</span><strong>{st.pmAtual}/{d.maxPM}</strong></div></div></Section>{renderEntries('magias','Grimório',emptySpell)}</>}
 {tab==='inventario'&&<><Section title="Equipamento e carga"><div className="t20-grid t20-four"><Field label="Tibares (T$)" type="number" min={0} step={0.1} value={t.money} onChange={val=>rule('money',val)}/><Field label="Ajuste de capacidade" type="number" value={t.cargaExtra} onChange={val=>rule('cargaExtra',val)}/><div className="t20-tile"><span>Espaços ocupados</span><strong>{Math.round(d.load*10)/10} / {d.cap}</strong>{d.load>d.cap&&<small>Capacidade excedida</small>}</div><div className="t20-tile"><span>Proteção</span><strong>{d.defense}</strong></div></div><TextArea label="Equipamentos em uso" value={t.equipado} onChange={val=>rule('equipado',val)}/></Section>{renderEntries('inventario','Inventário',emptyItem)}</>}
 {tab==='biblioteca'&&<Library data={v} onPick={pick} onToggle={toggleSource}/>}
 {tab==='notas'&&<><Section title="História e notas"><TextArea label="História / personalidade" value={b.historia} onChange={val=>bio('historia',val)}/><TextArea label="Anotações da ficha" value={v.notas} onChange={val=>field('notas',val)}/><TextArea label="Regras opcionais / distinções / referência" value={t.notasRegra} onChange={val=>rule('notasRegra',val)}/><Field label="Aventura associada" value={t.aventura} list="t20-adventures" onChange={val=>rule('aventura',val)}/><datalist id="t20-adventures">{T20_ADVENTURES.map(n=><option key={n} value={n}/>)}</datalist></Section><p className="t20-muted">PJLite é um projeto independente. Regras específicas e suplementos exigem conferência no livro.</p></>}
 </main>
}
