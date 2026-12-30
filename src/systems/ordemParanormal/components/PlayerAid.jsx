import React,{useEffect,useRef,useState} from 'react';
import {CLASSIC_NEX,EXPERIENCE_LEVELS,SURVIVOR_STAGE_GUIDE,EXPOSURE_EVENTS,isPreNex,survivorStage,classicNexAtLevel,classicNexChoices,experienceLevel,progressionMode} from '../progression.js';


import {progressBenefit,progressResourceGains,INDEPENDENT_EXPOSURE_MILESTONES} from '../advancementGuide.js';
function Benefit({info}){
 return info.notes.length?<details className="op-progress-info"><summary>{info.title}</summary>{info.notes.map((n,i)=><p key={i}>{n}</p>)}</details>:info.title;
}
const AID_TABS=[['acoes','Ações'],['progressao','Progressão']];
const RANKS=['Recruta','Operador','Agente especial','Oficial de operações','Agente de elite'];
const normalized=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const Ref=({children})=><small className="ordem-aid-ref">{children}</small>;
const Note=({children})=><p className="ordem-aid-note">{children}</p>;
// Read-only reference tables. Never spend resources or alter advancement when consulted.
function QuickTable({headers,rows,caption,resources}){
 return <div className="ordem-aid-table-wrap"><table className="ordem-aid-table" aria-label={caption} data-resources={resources}><thead><tr>{headers.map((header,i)=><th scope="col" key={i}>{header}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i} aria-current={row.current?'true':undefined}>{row.cells.map((cell,j)=>j===0?<th scope="row" key={j}>{cell}</th>:<td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
export function OrdemProgressionGuide({data}){
 const b=data.bio||{},survivor=b.classe==='Sobrevivente',pre=isPreNex(b.classe),mode=progressionMode(data),stage=survivorStage(b.estagio),nex=pre?0:Number(b.nex??5)||0,level=experienceLevel(b.nivelExperiencia),pd=(mode==='patentes'&&!pre)||data.status?.recursoMental==='pd';
 const guide=opts=><Benefit info={progressBenefit(data,opts)}/>;
 const resourceHeaders=pd?['PV','PD']:['PV','PE','SAN'];
 const resourceKeys=pd?['pv','pd','limit']:['pv','pe','san','limit'];
 const resourceCells=(bio,previous=null)=>{
  const ref=progressResourceGains(data,bio,previous);
  return resourceKeys.map(key=>{
   const {total,gain}=ref[key];
   return <span className="op-progress-resource">
    <span>{total??'—'}</span>
    {gain!==null&&<small className="op-progress-gain" title="Ganho desde o marco anterior">{gain>=0?'+':''}{gain}</small>}
   </span>;
  });
 };
 let title,rows,headers,note,source;
 if(survivor){
  title='Estágios de sobrevivente · NEX 0%';
  headers=['Estágio',...resourceHeaders,'Limite','Benefício'];
  rows=SURVIVOR_STAGE_GUIDE.map(x=>({current:stage===x.stage,cells:[x.stage,...resourceCells({estagio:x.stage},x.stage>1?{estagio:x.stage-1}:null),[2,4].includes(x.stage)?guide({stage:x.stage}):<><strong>{x.name}</strong> — {x.note}</>]}));
  note='Avance pelo campo Estágio na ficha, com autorização do mestre. O estágio 3 exige uma escolha manual de atributo. Os valores usam os atributos atuais.';
  source='Sobrevivendo ao Horror, pp. 30–32.';
 }else if(pre){
  title='Mundano · NEX 0%';headers=['NEX',...resourceHeaders,'Limite'];rows=[{current:true,cells:['0%',...resourceCells({nex:0})]}];
  note='Mundano não usa estágios. A mudança para uma classe de agente depende do treinamento especial e da história.';
  source='Livro Básico: personagens de NEX 0%; Sobrevivendo ao Horror, p. 32.';
 }else if(mode==='patentes'){
  title='Evolução por patentes';headers=['Patente',...resourceHeaders,'Limite','Benefícios'];
  rows=RANKS.map((rank,i)=>({current:normalized(rank)===normalized(b.patente),cells:[rank,...resourceCells({patente:rank},i>0?{patente:RANKS[i-1]}:null),guide({rank:i})]}));
  note='A patente determina os benefícios desta regra. O NEX é independente; a promoção e o histórico são editados na ficha.';
  source='Sobrevivendo ao Horror, pp. 108–113.';
 }else{
  const xp=mode==='experiencia',choices=xp?EXPERIENCE_LEVELS:classicNexChoices(nex,b.classe);
  title=xp?'Nível de experiência':'NEX clássico';
  headers=[xp?'Nível':'NEX',...resourceHeaders,'Limite','Benefícios'];
  rows=choices.map(n=>{const equivalent=xp?classicNexAtLevel(n):n;
   const index=CLASSIC_NEX.indexOf(equivalent),previous=index>0?(xp?{nivelExperiencia:n-1}:{nex:CLASSIC_NEX[index-1]}):null;
   return {current:xp?level===n:nex===n,cells:[xp?n+'º':n+'%',...resourceCells(xp?{nivelExperiencia:n}:{nex:n},previous),guide({nex:equivalent})]}});
  note=xp?'Nível e exposição são independentes. Altere-os na ficha.':'Selecione o NEX no cabeçalho da ficha, conforme o mestre.';
  source=xp?'Livro Básico v1.3, pp. 23–34 e Sobrevivendo ao Horror, pp. 98–103.':'Livro Básico v1.3, pp. 23–34.';
 }
 return <div className="ordem-player-aid ordem-aid-compact">
  <h4 className="ordem-aid-table-title">{title}{b.classe&&!pre?' · '+b.classe:''}{b.trilha&&b.classe&&b.classe!=='Mundano'?' / '+b.trilha:''}</h4>
  {b.classe&&b.classe!=='Mundano'&&<p className="op-progress-hint">Total-base e ganho (+) em cada avanço. Toque no benefício para ver o efeito e as escolhas. Limite em {pd?'PD':'PE'} por turno.</p>}
  <QuickTable resources={b.classe==='Mundano'?undefined:resourceHeaders.length} key={title+b.classe+b.trilha} headers={headers} rows={rows} caption={title}/>
  <Note>{note} {!b.classe?'Escolha a classe para consultar os recursos-base. ':'Os recursos usam os atributos atuais, sem bônus, reduções ou gastos. '}Poderes e escolhas de perícia continuam manuais.</Note>
  <Ref>{source}</Ref>
  {!pre&&mode!=='classic'&&<details className="ordem-aid-exposure"><summary>Exposição paranormal · NEX separado</summary>
   <QuickTable caption="Alterações por NEX" headers={['NEX','Alteração / benefício']} rows={INDEPENDENT_EXPOSURE_MILESTONES.map(([threshold,title,desc])=>({current:nex===threshold,cells:[threshold+'%',<Benefit info={{title,notes:[desc,'Você pode Transcender neste marco. Registre a escolha e seus efeitos manualmente.']}}/>]}))}/>
   <Note>Os marcos acima são cumulativos e independentes da tabela de classe. Os aumentos ou penalidades de exposição exigem revisão manual conforme a regra opcional.</Note>
   <h4 className="ordem-aid-table-title">Como ganhar exposição</h4><QuickTable caption="Exposição paranormal" headers={['Exposição','NEX','Situação']} rows={EXPOSURE_EVENTS.map(event=>({cells:[event.name,event.change===null?'Círculo':event.change?'+'+event.change+'%':'0%',event.description]}))}/><Ref>Sobrevivendo ao Horror, pp. 98–103. Intensidade definida pelo mestre.</Ref></details>}
 </div>;
}

const SCENES={
 combate:{label:'Combate',intro:'A cada turno: 1 padrão + 1 movimento, ou 2 movimentos, ou 1 completa. Ações livres e reações ocorrem quando aplicáveis.',source:'Livro Básico e Escudo do Mestre: combate.',actions:[
 ['Padrão','Agredir, manobrar, preparar ou usar habilidade/item que peça ação padrão.'],
 ['Movimento','Mover-se, levantar, sacar ou guardar equipamento, manipular objetos e mirar.'],
 ['Completa','Corrida, investida ou outras ações que ocupem o turno inteiro.'],
 ['Livre / reação','Falar ou soltar um objeto; reagir quando a regra da habilidade ou defesa permitir.']]},
 investigacao:{label:'Investigação',intro:'Use sua ação por rodada para procurar informações ou colaborar. O mestre determina a urgência e a perícia adequada.',source:'Sobrevivendo ao Horror, pp. 81–83; Livro Básico: investigação.',actions:[
 ['Procurar pistas','Descreva onde e como investiga; teste a perícia apropriada.'],
 ['Busca obstinada','Ganhe um dado no teste de busca, perdendo 1d4 SAN por uso na cena (1d4 no primeiro, 2d4 no segundo, etc.).'],
 ['Facilitar investigação','Teste uma perícia para favorecer os testes do grupo (+2 quando aplicável).'],
 ['Ajudar / usar recurso','Apoie um aliado ou utilize uma habilidade ou item pertinente.'],
 ['Recapitular / compartilhar','Reveja pistas ou ajude outro personagem a relacioná-las com Intelecto (DT 15).']]},
 furtividade:{label:'Furtividade',intro:'A visibilidade individual começa em 0. Ao terminar uma rodada com 3 ou mais, o personagem é descoberto.',source:'Sobrevivendo ao Horror, pp. 92–93.',actions:[
 ['Ação comum','Aja normalmente; visibilidade +1.'],
 ['Ação discreta','Visibilidade não aumenta; movimento pela metade e um dado a menos se houver teste.'],
 ['Ação chamativa','Uma ação barulhenta ou conspícua aumenta a visibilidade em +2.'],
 ['Esconder-se','Furtividade DT 15 em geral; sucesso reduz a visibilidade em 1.'],
 ['Distrair','Enganação, normalmente DT 15; sucesso reduz a visibilidade de você ou aliado em 1. Falha aumenta a sua em 1. A DT cresce com repetição.'],
 ['Chamar atenção','Sua visibilidade +2; aliado próximo reduz a própria em 1.']]},
 perseguicao:{label:'Perseguição',intro:'Em uma perseguição a pé, Atletismo é o teste usual. Busque 3 sucessos antes de 3 falhas; a DT depende do adversário.',source:'Sobrevivendo ao Horror, pp. 90–91.',actions:[
 ['Cortar caminho','Dois dados a menos no teste; sucesso rende 2 sucessos em vez de 1. Depende do cenário.'],
 ['Esforço extra','Ganhe um dado em Atletismo e perca 1d4 PV por uso na cena (1d4 no primeiro, 2d4 no segundo, etc.).'],
 ['Criar obstáculo','Como presa, atrapalhe perseguidores; exige teste adicional e aprovação do mestre.'],
 ['Despistar','Com pelo menos um sucesso, troque Atletismo por Furtividade; ganhe 2 sucessos se passar ou 2 falhas caso contrário.'],
 ['Sacrifício','Falhe no seu teste para oferecer um dado adicional aos aliados.']]},
 interludio:{label:'Interlúdio',intro:'Em condições usuais, escolha até 2 ações de interlúdio. Algumas têm limitações ou dependem do local.',source:'Livro Básico e Escudo do Mestre: interlúdio; Sobrevivendo ao Horror, pp. 94–97.',actions:[
 ['Dormir','Recupere PV e PE conforme o descanso e seu limite; confirme a condição com o mestre.'],
 ['Relaxar','Recupere Sanidade conforme a condição de descanso. Uma vez por interlúdio.'],
 ['Alimentar-se','Uma refeição pode ajudar no descanso ou em outra atividade conforme o tipo.'],
 ['Exercitar-se / ler','Prepare bônus para um teste físico ou mental, respectivamente.'],
 ['Manutenção / revisar caso','Repare itens danificados ou reveja uma investigação em busca de pistas.'],
 ['Fabricação em campo','Se a mesa usa esta regra, consulte requisitos e o número de ações de fabricação.']]}
};
export function OrdemActionGuide({data}){
 const [scene,setScene]=useState('combate'),content=SCENES[scene];
 return <div className="ordem-player-aid ordem-aid-compact">
  <label className="ordem-aid-scene-picker"><span>Tipo de cena</span><select aria-label="Tipo de cena" value={scene} onChange={e=>setScene(e.target.value)}>{Object.entries(SCENES).map(([id,entry])=><option key={id} value={id}>{entry.label}</option>)}</select></label>
  <Note>{content.intro}</Note>
  <QuickTable caption={'Ações de '+content.label.toLowerCase()} headers={['Ação','Efeito / uso']} rows={content.actions.map(([label,description])=>({cells:[label,description]}))}/>
  <Ref>{content.source}</Ref>
  {data?.bio?.classe==='Sobrevivente'&&<Note>Empenho: 1 PE concede +2 no teste de perícia; limite de 1 PE por turno, salvo a regra de custo mínimo.</Note>}
 </div>;
}
export function OrdemAidDialog({data,view,onView,onClose}){
 const ref=useRef(null);
 useEffect(()=>{const dialog=ref.current;if(dialog&&!dialog.open)dialog.showModal();return ()=>{if(dialog?.open)dialog.close()}},[]);
 return <dialog ref={ref} className="ordem-aid-dialog" aria-label="Consulta de mesa" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
  <div className="ordem-aid-dialog-inner">
   <header className="ordem-aid-dialog-head"><strong>Consulta de mesa</strong><button type="button" aria-label="Fechar consulta" onClick={onClose}>×</button></header>
   <nav className="ordem-aid-dialog-tabs" aria-label="Tabelas de consulta">{AID_TABS.map(([id,label])=><button key={id} type="button" aria-pressed={view===id} onClick={()=>onView(id)}>{label}</button>)}</nav>
   {view==='progressao'?<OrdemProgressionGuide data={data}/>:<OrdemActionGuide data={data}/>}
  </div>
 </dialog>;
}

/* A small direct milestone chooser avoids native selection lists taller than the sheet. */
export function OrdemMilestoneDialog({kind,value,choices,onSelect,onClose}){
 const ref=useRef(null),percent=kind==='nex',label=percent?'NEX':'Nível de experiência';
 useEffect(()=>{const dialog=ref.current;if(dialog&&!dialog.open)dialog.showModal();return ()=>{if(dialog?.open)dialog.close()}},[]);
 return <dialog ref={ref} className="ordem-aid-dialog ordem-milestone-dialog" aria-label={'Escolher '+label} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
  <div className="ordem-aid-dialog-inner">
   <header className="ordem-aid-dialog-head"><strong>{label}</strong><button type="button" aria-label="Fechar seletor" onClick={onClose}>×</button></header>
   <div className="ordem-milestone-grid" role="group" aria-label={'Marcos de '+label}>
    {choices.map(n=><button type="button" key={n} aria-pressed={n===value} onClick={()=>onSelect(n)}>{n}{percent?'%':''}</button>)}
   </div>
  </div>
 </dialog>;
}
