// Fórmulas-base de Ordem Paranormal v1.3 e Sobrevivendo ao Horror (30–32, 98–104, 108–112).
// Não concede poderes, escolhas de perícia, equipamento, nem restaura recursos gastos.
import {classicLevelAtNex,experienceLevel,progressionMode,survivorStage,survivorReference} from './progression.js';
import {ordemEffectBonuses} from './featureEffects.js';
const n=v=>Number.isFinite(Number(v))?Number(v):0;
const nonneg=v=>Math.max(0,n(v));
const finite=v=>v!==''&&v!=null&&Number.isFinite(Number(v));
const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const CLASS={
 Combatente:{pv:20,pvInc:4,pe:2,san:12,sanInc:3,pd:6,pdInc:3,rankPv:10,rankPd:8,rankPdInc:4,skills:3},
 Especialista:{pv:16,pvInc:3,pe:3,san:16,sanInc:4,pd:8,pdInc:4,rankPv:8,rankPd:12,rankPdInc:6,skills:7},
 Ocultista:{pv:12,pvInc:2,pe:4,san:20,sanInc:5,pd:10,pdInc:5,rankPv:6,rankPd:16,rankPdInc:8,skills:5}
};
const RANKS=['recruta','operador','agente especial','oficial de operacoes','agente de elite'];
const RANK_LIMIT=[1,3,6,10,15];
const START_DEFAULT={pv:10,pe:5,san:10,pd:0};
const TRANSITION={Combatente:{pv:8,pe:0,san:0},Especialista:{pv:4,pe:1,san:4},Ocultista:{pv:0,pe:2,san:8}};
const RESOURCE_KEYS=['pv','pe','san','pd'];
const isPc=d=>d?.system==='ordemParanormal'&&d?.type==='pc';
export const ordemAutomationEnabled=d=>d?.automacoes?.ativada!==false;
function ordemBaseWithoutEffects(data={}){
 const b=data.bio||{},a=data.atributos||{},vig=n(a.vig),pre=n(a.pre),int=n(a.int),classe=b.classe,mode=progressionMode(data);
 if(classe==='Sobrevivente'){
  const stage=survivorStage(b.estagio),ref=survivorReference(a,stage);
  return {...ref,pd:4+pre+2*(stage-1),limit:1,mode:'sobrevivente',level:stage,trained:ref.treinadas};
 }
 if(classe==='Mundano')return {pv:8+vig,pe:1+pre,san:8,limit:1,mode:'mundano',trained:Math.max(0,1+int)};
 const c=CLASS[classe];
 const rank=RANKS.indexOf(normalize(b.patente));
 if(mode==='patentes'){
  const limit=rank<0?1:RANK_LIMIT[rank];
  if(!c||rank<0)return {limit,mode,level:limit};
  return {mode,level:limit,limit,pv:c.pv+vig+rank*(c.rankPv+vig),pd:c.rankPd+pre+rank*(c.rankPdInc+pre),trained:Math.max(0,c.skills+int-(classe==='Ocultista'?1:0))};
 }
 const level=mode==='experiencia'?experienceLevel(b.nivelExperiencia):classicLevelAtNex(b.nex??5);
 if(!c)return {mode,level,limit:level};
 const inc=level-1;
 return {mode,level,limit:level,pv:c.pv+vig+inc*(c.pvInc+vig),pe:level*(c.pe+pre),san:c.san+inc*c.sanInc,pd:c.pd+pre+inc*(c.pdInc+pre),trained:Math.max(0,c.skills+int)};
}
export function ordemResourceBase(data={}){
 const base=ordemBaseWithoutEffects(data),effects=ordemEffectBonuses(data);
 for(const key of ['pv','pe','san'])if(finite(base[key]))base[key]+=effects[key];
 return base;
}
export function ordemDerivedBase(data={}){
 const s=data.status||{},a=data.atributos||{},per=data.pericias||{},ref=ordemResourceBase(data);
 const effects=ordemEffectBonuses(data);
 const defense=10+n(a.agi)+n(s.defesaEquip)+n(s.defesaOutros)+effects.defesa;
 const bonus=k=>n(per[k]?.grau)+n(per[k]?.outros)+n(effects.pericias[k]);
 const reflex=n(per.reflexos?.grau)>0,fort=n(per.fortitude?.grau)>0;
 return {defesa:defense,esquiva:defense+(reflex?bonus('reflexos'):0),bloqueio:fort?nonneg(bonus('fortitude')+effects.bloqueio):0,limitePePd:ref.limit,dt:10+n(a.pre)+ref.limit,reflex,fort};
}
function inferAdjustments(data,all=false){
 const d=ordemDerivedBase(data),s=data.status||{},dt=data.dtRituais||{},o={};
 if(finite(s.esquiva)&&(all||n(s.esquiva)!==10))o.esquiva=n(s.esquiva)-d.esquiva;
 if(finite(s.bloqueio)&&(all||n(s.bloqueio)!==0))o.bloqueio=n(s.bloqueio)-d.bloqueio;
 const old=finite(s.limitePePd)&&n(s.limitePePd)!==1?s.limitePePd:s.peRodada??s.limitePePd;
 if(finite(old)&&(all||n(old)!==1))o.limitePePd=n(old)-d.limitePePd;
 o.dt={};
 for(let i=1;i<=4;i++)if(dt[i]!==''&&dt[i]!=null)o.dt[i]=finite(dt[i])?n(dt[i])-d.dt:String(dt[i]);
 return o;
}
function config(data){
 const a=data.automacoes;
 return {ativada:a?.ativada!==false,ajustes:a?.ajustes&&typeof a.ajustes==='object'?{...a.ajustes,dt:{...(a.ajustes.dt||{})}}:inferAdjustments(data)};
}
export function syncOrdemDerived(data){
 if(!isPc(data))return data;
 const c=config(data),s={...(data.status||{})},d=ordemDerivedBase(data);
 if(progressionMode(data)==='patentes')s.recursoMental='pd';
 s.defesa=d.defesa; // já era calculada; manter o valor persistido em campanha, PDF e compartilhamento.
 if(!c.ativada)return {...data,status:s,automacoes:c};
 const o=c.ajustes,dt={...(data.dtRituais||{})};
 s.esquiva=nonneg(d.esquiva+n(o.esquiva));s.bloqueio=nonneg(d.bloqueio+n(o.bloqueio));
 s.limitePePd=nonneg(d.limitePePd+n(o.limitePePd));s.peRodada=s.limitePePd;
 for(let i=1;i<=4;i++)dt[i]=typeof o.dt[i]==='string'?o.dt[i]:nonneg(d.dt+n(o.dt[i]));
 return {...data,status:s,dtRituais:dt,automacoes:c};
}
function currentAfterMax(oldCurrent,oldMax,newMax){
 const cur=n(oldCurrent),max=nonneg(oldMax);
 // Um personagem reduzido a zero não é levantado por alterar um máximo.
 if(cur===0&&max>0)return 0;
 return Math.max(0,Math.min(newMax,cur+newMax-max));
}
function activeResources(data){
 return data.status?.recursoMental==='pd'||progressionMode(data)==='patentes'?['pv','pd']:['pv','pe','san'];
}
function changed(a,b){return String(a??'')!==String(b??'')}
export function applyOrdemAutomation(previous,next){
 if(!isPc(previous)||!isPc(next))return next;
 const old=syncOrdemDerived(previous),c=config(next.automacoes?next:{...next,automacoes:old.automacoes}),before=ordemBaseWithoutEffects(old),after=ordemBaseWithoutEffects(next),s={...(next.status||{})},p=old.status||{},o=c.ajustes;
 // Uma edição explícita de defesa, limite ou DT é registrada como diferença manual, não perdida.
 const d=ordemDerivedBase(next);
 if(c.ativada&&ordemAutomationEnabled(old)){
  for(const k of ['esquiva','bloqueio'])if(changed(previous.status?.[k],s[k]))o[k]=n(s[k])-d[k];
  if(changed(previous.status?.limitePePd,s.limitePePd))o.limitePePd=n(s.limitePePd)-d.limitePePd;
  else if(changed(previous.status?.peRodada,s.peRodada))o.limitePePd=n(s.peRodada)-d.limitePePd;
  for(let i=1;i<=4;i++)if(changed(previous.dtRituais?.[i],next.dtRituais?.[i])){
   const v=next.dtRituais?.[i];o.dt[i]=v===''||v==null?0:finite(v)?n(v)-d.dt:String(v);
  }
 }
 if(c.ativada&&ordemAutomationEnabled(old)){
  const switchedMode=before.mode!==after.mode&&old.bio?.classe===next.bio?.classe;
  const transitioned=old.bio?.classe==='Sobrevivente'&&TRANSITION[next.bio?.classe]&&after.mode!=='patentes';
  const oldActive=activeResources(old),newActive=activeResources(next);
  for(const k of RESOURCE_KEYS){
   if(!newActive.includes(k))continue;
   const max=k+'Max',cur=k+'Atual';
   if(changed(previous.status?.[max],s[max])){
    if(!changed(previous.status?.[cur],s[cur]))s[cur]=currentAfterMax(p[cur],p[max],nonneg(s[max]));
    continue;
   }
   if(!finite(after[k]))continue;
   let desired=null;
   if(transitioned&&Object.hasOwn(TRANSITION[next.bio.classe],k))desired=nonneg(p[max])+TRANSITION[next.bio.classe][k];
   else if(!oldActive.includes(k)){
    if(nonneg(p[max])===0)desired=after[k]; // primeiro uso de PD/PE/SAN.
   }else if(switchedMode){ 
    // Converter modelo é uma escolha: não apagar os totais anteriores; botão permite aplicar base.
    if(k==='pd'&&nonneg(p[max])===0)desired=after[k];
   }else if(finite(before[k]))desired=nonneg(p[max])+after[k]-before[k];
   else if(nonneg(p[max])===START_DEFAULT[k]&&n(p[cur])===nonneg(p[max]))desired=after[k];
   if(desired!==null){
    desired=nonneg(desired);s[max]=desired;
    if(!changed(previous.status?.[cur],s[cur]))s[cur]=currentAfterMax(p[cur],p[max],desired);
   }
  }
 }
 // Efeitos individuais são lançados por diferença, sem escrever nos ajustes manuais nem duplicar ao abrir a ficha.
 const oldEffects=ordemEffectBonuses(old),newEffects=ordemEffectBonuses(next);
 for(const k of ['pv','pe','san']){
  const delta=newEffects[k]-oldEffects[k],max=k+'Max',cur=k+'Atual';
  if(!delta||changed(previous.status?.[max],next.status?.[max]))continue;
  const desired=nonneg(n(s[max])+delta);
  if(!changed(previous.status?.[cur],next.status?.[cur]))s[cur]=currentAfterMax(s[cur],s[max],desired);
  s[max]=desired;
 }
 return syncOrdemDerived({...next,status:s,automacoes:c});
}
export function setOrdemAutomation(data,enabled){
 // Ativar novamente conserva os ajustes manuais existentes; a referência pode ser reaplicada.
 return syncOrdemDerived({...data,automacoes:{ativada:!!enabled,ajustes:enabled?inferAdjustments(data,true):config(data).ajustes}});
}
export function applyOrdemResourceBase(data){
 const base=ordemResourceBase(data),s={...(data.status||{})};
 for(const k of activeResources(data))if(finite(base[k])){
  const max=k+'Max',cur=k+'Atual',value=nonneg(base[k]);
  s[cur]=currentAfterMax(s[cur],s[max],value);s[max]=value;
 }
 return syncOrdemDerived({...data,status:s});
}
export function resetOrdemDerivedAdjustments(data){return syncOrdemDerived({...data,automacoes:{ativada:true,ajustes:{dt:{}}}});}
