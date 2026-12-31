import {DICE_SIDES,MAX_DICE,MAX_MODIFIER,rollDice,fairDie} from './diceRoll.js';
// Only explicit arithmetic. No eval, arbitrary text interpretation or automatic expenditure.
const norm=v=>String(v??'').trim().replace(/[−–]/g,'-').toLowerCase();
const damageSuffix=/\s+(?:de\s+)?(?:corte|cortante|perfuração|perfurante|impacto|contundente|balístico|balistica|balístico|fogo|frio|gelo|eletricidade|ácido|veneno|energia|sangue|morte|conhecimento|mental|força|radiante|necrótico|trovejante|psíquico|cura|dano)$/iu;
export function parseFormula(input,mode='sum'){
 let str=norm(input).replace(damageSuffix,'').replace(/\s+/g,'');
 if(!str||str.length>90||!/^\+?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/.test(str))return null;
 const pieces=str.match(/[+-]?\d*d\d+|[+-]?\d+/g);
 if(!pieces||pieces.join('')!==str)return null;
 let groups=[],mod=0;
 for(const piece of pieces){
  const m=piece.match(/^([+-]?)(\d*)d(\d+)$/);
  if(m){const qty=Number(m[2]||1),sides=Number(m[3]);if(m[1]==='-'||!DICE_SIDES.includes(sides)||!Number.isInteger(qty)||qty<1)return null;groups.push({qty,sides});}
  else mod+=Number(piece);
 }
 if(!groups.length||groups.reduce((s,g)=>s+g.qty,0)>MAX_DICE||!Number.isSafeInteger(mod)||Math.abs(mod)>MAX_MODIFIER)return null;
 if(!['sum','high','low'].includes(mode)||mode!=='sum'&&groups.length!==1)return null;
 return {groups,mod,mode,formula:groups.map(g=>g.qty+'d'+g.sides).join('+')+(mod>0?'+'+mod:mod<0?String(mod):'')};
}
export function evaluateSpec(spec,rollOne=fairDie){
 const p=parseFormula(spec?.formula,spec?.mode||'sum');
 if(!p)throw Error('Fórmula inválida');
 const records=p.groups.map(g=>rollDice(g.sides,g.qty,0,p.mode,rollOne));
 let values=records.flatMap(r=>r.values),tokens=records.flatMap(r=>r.tokens),base=records.reduce((s,r)=>s+r.base,0);
 let kept=records.length===1?records[0].kept:-1;
 let note='',hr;
 if(spec?.rule==='cyberpunk'&&p.groups.length===1&&p.groups[0].sides===10&&p.groups[0].qty===1&&(values[0]===1||values[0]===10)){
  const extra=rollDice(10,1,0,'sum',rollOne);base+=(values[0]===10?1:-1)*extra.base;note=values[0]===10?'Crítico: +'+extra.base:'Falha crítica: −'+extra.base;values=[...values,...extra.values];tokens=[...tokens,...extra.tokens];
 }
 if(spec?.rule==='fabula'&&p.mode==='sum'&&values.length===2&&p.groups.every(g=>[6,8,10,12].includes(g.sides))){
  hr=Math.max(...values);const critical=values[0]===values[1]&&hr>=6,fumble=values.every(n=>n===1),hasTarget=spec.target!==null&&spec.target!==undefined&&spec.target!==''&&Number.isFinite(Number(spec.target));
  note='HR '+hr+' · '+(fumble?'Falha crítica · oportunidade adversária':critical?'Sucesso crítico · oportunidade':hasTarget?'ND '+spec.target+' · '+(base+p.mod>=Number(spec.target)?'Sucesso':'Falha'):'Teste de atributos');
 }else if(spec?.target!==null&&spec?.target!==undefined&&Number.isFinite(Number(spec.target))){
  note='Alvo '+spec.target+' · '+(base+p.mod<=Number(spec.target)?'Sucesso':'Falha');
 }
 return {hr,sides:p.groups.length===1?p.groups[0].sides:0,qty:values.length,mod:p.mod,mode:p.mode,values,base,total:base+p.mod,kept,tokens,formula:p.formula,name:String(spec?.name||'').slice(0,80),note};
}
export const formula=(qty,sides,mod=0)=>qty+'d'+sides+(Number(mod)>0?'+'+Number(mod):Number(mod)<0?String(Number(mod)):'');
export function ordemTest(name,attr,bonus=0){const n=Number(attr)||0;return {name,formula:formula(n<=0?2:n,20,bonus),mode:n<=0?'low':'high'};}
export function d20Test(name,bonus){return {name,formula:formula(1,20,Number(bonus)||0),mode:'sum'};}
export function dragonbaneTest(name,target){return {name,formula:'1d20',target:Number(target)||0};}
export function entrySpec(name,value,mode='sum'){
 const p=parseFormula(value,mode);return p?{name,formula:p.formula,mode}:null;
}
export const PRESET_DEFAULTS={
 ordemParanormal:[['Teste de atributo','1d20','high'],['Atributo 0','2d20','low'],['Dano','1d6','sum']],
 dnd5e:[['Teste','1d20','sum'],['Vantagem','2d20','high'],['Desvantagem','2d20','low']],
 dragonbane:[['Teste','1d20','sum'],['Vantagem','2d20','low'],['Desvantagem','2d20','high']],
 fabula:[['Teste de atributos','2d8','sum'],['Teste misto','1d6+1d10','sum']],
 skyfall:[['Teste','1d20','sum']],
 '3det':[['1d6','1d6','sum'],['2d6','2d6','sum']],
 somdas6:[['1d6','1d6','sum'],['2d6','2d6','sum']],
 rotaZero:[['1d6','1d6','sum'],['2d6','2d6','sum']],
 cyberpunkRed:[['Teste','1d10','sum']],
};
export function readLocal(key,fallback){try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw)}catch{return fallback}}
export function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}

export function fabulaDie(attributes,key){const value=String(attributes?.[key]?.atual??'d8').toLowerCase().replace(/^d/,'');return [6,8,10,12].includes(Number(value))?Number(value):8;}
export function fabulaCheckSpec(attributes,first='des',second='ast',modifier=0,target=''){const mod=Math.max(-MAX_MODIFIER,Math.min(MAX_MODIFIER,Math.trunc(Number(modifier)||0)));return {name:'Teste '+first.toUpperCase()+' + '+second.toUpperCase(),formula:formula(1,fabulaDie(attributes,first))+'+'+formula(1,fabulaDie(attributes,second),mod),mode:'sum',rule:'fabula',target:target===''?null:Number(target)};}


// Older saved defaults lack a rule. Only the original named test inherits it;
// damage/custom d10 rolls must not receive extra critical dice.
export function resolvePresetRule(system,spec){
 if(spec.rule!=null)return spec;
 const p=parseFormula(spec.formula,spec.mode);
 if(!p)return spec;
 if(system==='cyberpunkRed'&&spec.id==='default-0'&&/^Teste\b/i.test(spec.name)&&p.mode==='sum'&&p.groups.length===1&&p.groups[0].sides===10&&p.groups[0].qty===1)return {...spec,rule:'cyberpunk'};
 if(system==='fabula'&&['default-0','default-1'].includes(spec.id)&&/^Teste\b/.test(spec.name))return {...spec,rule:'fabula'};
 return spec;
}
