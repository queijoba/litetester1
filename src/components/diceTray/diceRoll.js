export const DICE_SIDES=Object.freeze([4,6,8,10,12,20,100]);
export const ROLL_MODES=Object.freeze([['sum','Somar'],['high','Maior'],['low','Menor']]);
export const MAX_DICE=20;
export const MAX_MODIFIER=999;
export const clampInt=(value,min,max,fallback=0)=>{
 const n=value===''?fallback:Number(value);
 return Number.isFinite(n)?Math.min(max,Math.max(min,Math.trunc(n))):fallback;
};
// Rejection sampling. A roll always chooses its result before the animation.
export function fairDie(sides,random=globalThis.crypto){
 if(!DICE_SIDES.includes(sides))throw Error('Dado não suportado');
 const limit=4294967296-(4294967296%sides),word=new Uint32Array(1);
 do{random.getRandomValues(word)}while(word[0]>=limit);
 return word[0]%sides+1;
}
export function rollDice(sides,count,modifier,mode='sum',rollOne=fairDie){
 if(!DICE_SIDES.includes(sides))throw Error('Dado não suportado');
 const qty=clampInt(count,1,MAX_DICE,1),mod=clampInt(modifier,-MAX_MODIFIER,MAX_MODIFIER);
 if(!ROLL_MODES.some(([id])=>id===mode))mode='sum';
 const values=Array.from({length:qty},()=>rollOne(sides));
 if(values.some(v=>!Number.isInteger(v)||v<1||v>sides))throw Error('Resultado de dado inválido');
 const base=mode==='high'?Math.max(...values):mode==='low'?Math.min(...values):values.reduce((a,b)=>a+b,0);
 const kept=mode==='sum'?-1:values.indexOf(base);
 const tokens=values.flatMap((v,i)=>{
  if(sides!==100)return [{sides,face:v,kept:i===kept}];
  const p=v===100?0:v; // 00 e 0 = 100; demais pares 01–99.
  return [{sides:10,face:String(Math.floor(p/10)*10).padStart(2,'0'),variant:32,kept:i===kept},{sides:10,face:p%10,kept:i===kept}];
 });
 return {sides,qty,mod,mode,values,base,total:base+mod,kept,tokens};
}
export function rollLabel(roll){
 if(!roll)return '';
 if(roll.formula)return (roll.name?roll.name+' · ':'')+roll.formula+(roll.mode==='sum'?'':roll.mode==='high'?' · maior':' · menor');
 const suffix=roll.mod>0?' + '+roll.mod:roll.mod<0?' − '+Math.abs(roll.mod):'';
 return roll.qty+'d'+roll.sides+suffix+(roll.mode==='sum'?'':roll.mode==='high'?' · maior':' · menor');
}
export function defaultDiceTheme(system,ordemTheme){
 if(!['ordem','ordemParanormal'].includes(system))return 0;
 return {dossie:1,floresta:2,hexatombe:3,ilha:4}[ordemTheme]??1;
}
