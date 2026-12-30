import {progressionMode,experienceLevel,survivorStage,classicNexAtLevel} from './progression.js';
export const CUSTOM_TRAIL='homebrew';
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
export const matchesTrailClass=(trail,classe)=>!classe||!trail.classe||
 (trail.classe==='Geral'?['Combatente','Especialista','Ocultista'].includes(classe):fold(classe)===fold(trail.classe));
export const linkedTrail=data=>(data.habilidades||[]).find(x=>x?.tipo==='Trilha'&&x.bibliotecaOrigem==='pj-op-official-index');
export function currentTrail(data,list){
 const b=data.bio||{};
 if(b.trilhaModo===CUSTOM_TRAIL)return CUSTOM_TRAIL;
 const id=b.trilhaId||linkedTrail(data)?.referenciaId;
 const match=list.find(t=>t.id===id&&fold(t.nome)===fold(b.trilha));
 if(match)return match.id;
 // Legacy text stays editable. A matching label alone never grants a catalog link.
 return b.trilha?CUSTOM_TRAIL:'';
}
export function trailStepEntry(trail,step){
 const stage=Number(step.estagio)||0,nex=Number(step.nex)||0;
 const id=trail.referenciaId||trail.id;
 return {id:id+(stage?'-estagio-'+stage:'-nex-'+nex),nome:step.nome,tipo:'habilidade',
  classe:trail.classe,trilha:trail.nome.replace(/^Trilha: /,''),nexMinimo:nex,estagioMinimo:stage,
  fonte:trail.fonte,pagina:step.pagina||trail.pagina,custo:step.custo||'',requisito:step.requisito||'',
  desc:step.desc||('Habilidade de '+trail.nome.replace(/^Trilha: /,'')+'. Consulte a página indicada para os efeitos e custos.'),
  bibliotecaOrigem:trail.bibliotecaOrigem};
}
const ranks=['recruta','operador','agente especial','oficial de operacoes','agente de elite'];
export function stepState(trail,step,data){
 const b=data.bio||{},entries=data.habilidades||[],mode=progressionMode(data);
 const entry=trailStepEntry(trail,step),same=x=>x?.referenciaId===entry.id||(x?.trilha===entry.trilha&&x?.nome===entry.nome);
 const registered=entries.some(same);
 const stage=Number(step.estagio),threshold=Number(step.nex);
 let label,unlocked,exclusive=false;
 if(stage){
  label='Estágio '+stage;unlocked=b.classe==='Sobrevivente'&&survivorStage(b.estagio)>=stage;
 }else if(mode==='experiencia'){
  label='Nível '+(threshold===99?20:threshold/5);
  unlocked=classicNexAtLevel(experienceLevel(b.nivelExperiencia))>=threshold;
 }else if(mode==='patentes'){
  const rank=threshold>=65?4:threshold===40?3:2;
  label=['','','Agente especial','Oficial de operações','Agente de elite'][rank];
  unlocked=ranks.indexOf(fold(b.patente))>=rank;
  if(rank===4){
   label+=' · escolha uma';
   const other=threshold===65?99:65;
   exclusive=entries.some(x=>x?.referenciaId===trailStepEntry(trail,{nex:other}).id);
  }
 }else{
  label='NEX '+threshold+'%';unlocked=Number(b.nex??5)>=threshold;
 }
 const compatible=!!b.classe&&matchesTrailClass(trail,b.classe);
 const ready=compatible&&unlocked&&!registered&&!exclusive;
 return {entry,label,registered,ready,status:registered?'Registrado':!b.classe?'Escolha a classe':!compatible?'Outra classe':exclusive?'Escolha já feita':unlocked?'Disponível':'Bloqueado'};
}
