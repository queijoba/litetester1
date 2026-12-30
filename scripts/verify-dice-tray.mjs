import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DICE_SIDES,rollDice,fairDie,rollLabel,defaultDiceTheme} from '../src/components/diceTray/diceRoll.js';
import {themes,renderDiceTray,renderDiceMark} from '../src/components/diceTray/diceArt.js';
const make=(...values)=>()=>values.shift();
const a=rollDice(20,3,-2,'sum',make(8,19,2));assert.equal(a.total,27);assert.equal(a.kept,-1);assert.equal(a.tokens.length,3);
const b=rollDice(20,3,2,'high',make(8,19,2));assert.equal(b.total,21);assert.equal(b.kept,1);assert(b.tokens[1].kept);
const c=rollDice(20,3,-2,'low',make(8,19,2));assert.equal(c.total,0);assert.equal(c.kept,2);
const d=rollDice(100,3,0,'high',make(100,1,97));
assert.equal(d.total,100);assert.deepEqual(d.tokens.map(t=>t.face),['00',0,'00',1,'90',7]);assert.equal(d.tokens.filter(t=>t.kept).length,2);
assert.equal(rollLabel(a),'3d20 − 2');assert.equal(rollLabel(b),'3d20 + 2 · maior');
assert.equal(rollDice(4,900,9000,'sum',()=>4).total,1079);
assert.equal(rollDice(6,0,-1000,'sum',()=>1).total,-998);
assert.equal(rollDice(8,'','',null,()=>3).total,3);
assert.throws(()=>rollDice(3,1,0));assert.throws(()=>rollDice(8,1,0,'sum',()=>9));
let samples=[4294967295,19];assert.equal(fairDie(20,{getRandomValues(a){a[0]=samples.shift();return a}}),20);assert.equal(samples.length,0);
for(const n of DICE_SIDES)for(let i=0;i<300;i++){const v=fairDie(n);assert(v>=1&&v<=n)}
assert.deepEqual(['dossie','floresta','hexatombe','ilha','old'].map(t=>defaultDiceTheme('ordemParanormal',t)),[1,2,3,4,1]);
assert.equal(defaultDiceTheme('fabula','ilha'),0);
const fake=()=>({globalAlpha:1,canvas:{},fillRect(x,y,w,h){assert([x,y,w,h].every(Number.isFinite));},clearRect(){},drawImage(){},fillStyle:''});
for(let t=0;t<themes.length;t++){
 const canvas=fake(),sprite=fake();renderDiceTray(canvas,sprite,t,null,19);
 for(const n of DICE_SIDES){
  const r=rollDice(n,2,0,'sum',()=>n);
  renderDiceMark(canvas,sprite,n,t);
  for(const frame of [0,11,17,19])renderDiceTray(canvas,sprite,t,r,frame);
 }
}
const app=readFileSync('src/PJLiteApp.jsx','utf8');
assert(app.includes('<DiceTrayButton')&&app.includes('ordemTheme={data.ordemTheme}'));
const ui=readFileSync('src/components/diceTray/DiceTrayButton.jsx','utf8');
assert(ui.includes('onClick={()=>onRoll(n)}'));assert(ui.includes('prefers-reduced-motion'));assert(ui.includes('slice(0,12)'));
assert(!ui.includes('setData(')&&!ui.includes('updateField('));
assert(ui.includes('cancelAnimationFrame(raf)')&&ui.includes('showModal()'));
console.log('✓ Bandeja: sete dados, cinco estilos, d100, sorteio, soma/maior/menor, redução de movimento e rolagem manual independente da ficha.');

const {parseFormula,evaluateSpec,ordemTest,dragonbaneTest}=await import('../src/components/diceTray/rollFormula.js');
assert.equal(evaluateSpec(ordemTest('Luta',3,7),make(4,15,8)).total,22);
assert.equal(evaluateSpec(ordemTest('Luta',0,5),make(16,3)).total,8);
assert.equal(evaluateSpec({formula:'2d6+1d8+3'},make(1,6,8)).total,18);
assert.equal(evaluateSpec(dragonbaneTest('Furtividade',12),make(10)).note,'Alvo 12 · Sucesso');
assert.equal(evaluateSpec({formula:'1d10+5',rule:'cyberpunk'},make(1,10)).total,-4);
assert.equal(parseFormula('1d6 + atributo'),null);
assert.equal(parseFormula('1d6d8'),null);
assert.equal(parseFormula('1d8 fogo').formula,'1d8');
assert.equal(parseFormula('3d20+1d6','high'),null);
assert.equal(parseFormula('21d20'),null);
assert.equal(parseFormula('1d20+1000'),null);
const {trays}=await import('../src/components/diceTray/diceArt.js');
for(let t=0;t<trays.length;t++)renderDiceTray(fake(),fake(),t%themes.length,b,19,t);
assert(app.includes('<DiceAutoProvider')&&app.includes('</DiceAutoProvider>'));
const full=readFileSync('src/components/diceTray/FullAuto.jsx','utf8');
assert(full.includes('useState(false)')&&full.includes('Full Auto'));
assert(!full.includes('setData(')&&!full.includes('updateField('));
console.log('✓ Full Auto: Ordem (incluindo atributo zero), fórmulas compostas e presets validados; skins e bandejas independentes.');
