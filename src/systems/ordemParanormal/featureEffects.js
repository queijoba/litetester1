// Vínculos explícitos ao acervo revisado; não interpretar descrições livres como fórmulas.
// Automação individual é independente do cálculo-base. Afinidade, escolhas e condições não são presumidas.
import {progressionMode,classicLevelAtNex} from './progression.js';
const SOURCE='Livro Básico v1.3', INDEX='pj-op-official-index';
const n=v=>Number(v)||0;
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const rules={
 'op-ref-8':{names:['Desgarrado','Calejado'],origin:'Desgarrado',pv:1,label:'+1 PV por marco de NEX'},
 'op-ref-17':{names:['Policial','Patrulha'],origin:'Policial',defense:2,label:'+2 Defesa'},
 'op-ref-25':{names:['Vítima','Cicatrizes Psicológicas'],origin:'Vítima',san:1,label:'+1 SAN por marco de NEX'},
 'op-core-power-11':{names:['Reflexos Defensivos'],classe:'Combatente',defense:2,label:'+2 Defesa; testes de resistência manuais'},
 'op-core-power-61':{names:['Precognição'],defense:2,label:'+2 Defesa; resistência e afinidade manuais'},
 'op-core-power-62':{names:['Sensitivo'],skills:{diplomacia:5,intimidacao:5,intuicao:5},label:'+5 Diplomacia, Intimidação e Intuição; afinidade manual'},
 'op-core-power-63':{names:['Visão do Oculto'],skills:{percepcao:5},label:'+5 Percepção; visão e afinidade manuais'},
 'op-core-power-71':{names:['Potencial Aprimorado'],pe:1,label:'+1 PE por marco de NEX; afinidade manual'},
 'op-core-power-76':{names:['Sangue de Ferro'],pv:2,label:'+2 PV por marco de NEX; afinidade manual'},
 'op-ref-29-nex-10':{names:['Iniciativa Aprimorada'],classe:'Combatente',trail:'Operações Especiais',nex:10,skills:{iniciativa:5},label:'+5 Iniciativa; ação extra manual'},
 'op-ref-30-nex-10':{names:['Casca Grossa'],classe:'Combatente',trail:'Tropa de Choque',nex:10,pv:1,blockVig:true,label:'+1 PV por marco de NEX; VIG no Bloqueio'},
 'op-ref-32-nex-40':{names:['Gatuno'],classe:'Especialista',trail:'Infiltrador',nex:40,skills:{atletismo:5,crime:5},label:'+5 Atletismo e Crime; deslocamento manual'},
 'op-basic-ritual-20':{names:['Armadura de Sangue'],ritual:true,label:'Forma normal: +5 Defesa (não soma com equipamento); cena. Custo manual.'}
};
const verifiedRule=item=>{
 const id=item?.referenciaId||item?.id, r=rules[id];
 return item?.bibliotecaOrigem===INDEX&&item?.fonte===SOURCE&&r?.names.some(name=>norm(name)===norm(item.nome))?{...r,id}:null;
};
export function ordemEffectProfile(item={},kind=''){
 const r=verifiedRule(item),type=norm(item.tipo);
 if(r)return {kind:r.ritual?'active-auto':'passive-auto',label:r.label,rule:r};
 if(kind==='rituais'||type==='ritual')return {kind:'active',label:'Aprendido não significa ativo; confira forma, custo, duração e alvo.'};
 if(kind==='trilhas'||type==='trilha')return {kind:'progression',label:'Marcos de progressão; poderes são adquiridos individualmente.'};
 if(/^\d+(?:\s*[-–]\s*\d+)?\s*(?:PE|PD)\b/i.test(String(item.custo||'')))return {kind:'active',label:'Uso explícito; custo e efeito manuais.'};
 return {kind:'manual',label:'Efeito de consulta: aplique apenas quando a regra e suas condições permitirem.'};
}
export function ordemEffectEligible(item,data){
 const r=verifiedRule(item);if(!r)return false;
 const b=data?.bio||{},classic=progressionMode(data)==='classic',agent=['Combatente','Especialista','Ocultista'].includes(b.classe);
 if(r.origin&&norm(b.origem)!==norm(r.origin))return false;
 if(r.classe&&norm(b.classe)!==norm(r.classe))return false;
 if(r.trail&&(b.trilhaModo==='homebrew'||norm(b.trilha)!==norm(r.trail)||!classic||n(b.nex)<r.nex))return false;
 if((r.pv||r.pe||r.san)&&(!classic||!agent||n(b.nex)<5||data.status?.recursoMental==='pd'&&(r.pe||r.san)))return false;
 return true;
}
export function ordemEffectBonuses(data={}){
 const result={defesa:0,bloqueio:0,pericias:{},pv:0,pe:0,san:0},seen=new Set();
 const rows=[...(data.habilidades||[]),...(data.poderesParanormais||[]),...(data.rituais||[])];
 for(const item of rows){
  const r=verifiedRule(item);
  if(!r||seen.has(r.id)||!ordemEffectEligible(item,data)||!(r.ritual?item.efeitoAtivo===true:item.efeitoAutomatico===true))continue;
  seen.add(r.id);
  const level=classicLevelAtNex(data.bio?.nex);
  for(const k of ['pv','pe','san'])result[k]+=n(r[k])*level;
  result.defesa+=r.ritual?Math.max(0,5-n(data.status?.defesaEquip)):n(r.defense);
  if(r.blockVig)result.bloqueio+=n(data.atributos?.vig);
  for(const [key,value] of Object.entries(r.skills||{}))result.pericias[key]=n(result.pericias[key])+value;
 }
 return result;
}
export const ordemEffectLabel=profile=>({'passive-auto':'Passivo calculável','active-auto':'Ativável calculável','active':'Ativável · manual','progression':'Progressão','manual':'Consulta / situacional'})[profile.kind];
