import assert from 'node:assert/strict';
import {evaluateSpec,fabulaCheckSpec} from '../src/components/diceTray/rollFormula.js';
import {DND_XP,SKY_XP,SKY_FEATURES,SOM_LEVELS,FABULA_LEVELS,dndMilestones,dndSlots} from '../src/components/playerProgression.js';
const seq=(...values)=>()=>values.shift();
const spec=fabulaCheckSpec({des:{atual:'d6'},ast:{atual:'d10'}},'des','ast',2,10);
assert.equal(spec.formula,'1d6+1d10+2');
let roll=evaluateSpec(spec,seq(6,6));assert.equal(roll.total,14);assert.equal(roll.hr,6);assert.match(roll.note,/Sucesso crítico/);
roll=evaluateSpec(spec,seq(1,1));assert.match(roll.note,/Falha crítica/);
roll=evaluateSpec(spec,seq(2,6));assert.equal(roll.hr,6);assert.match(roll.note,/ND 10 · Sucesso/);
roll=evaluateSpec({formula:'2d8',mode:'sum'},seq(6,6));assert.equal(roll.hr,undefined);
assert.equal(DND_XP.length,20);assert.equal(SKY_XP.length,12);Object.values(SKY_FEATURES).forEach(r=>assert.equal(r.length,12));assert.equal(SOM_LEVELS.length,6);assert.equal(FABULA_LEVELS.length,46);assert.equal(FABULA_LEVELS.at(-1)[0],50);
assert(dndMilestones('guerreiro',6).includes('Talento / melhoria de atributo'));assert(dndMilestones('guerreiro',3).includes('Escolha de subclasse'));assert.equal(dndSlots('mago',5),'4 / 3 / 2');assert.equal(dndSlots('paladino',5),'4 / 2');
console.log('✓ Fábula: dados mistos, HR, críticos, ND; tabelas de avanço verificadas.');

import {statSync} from 'node:fs';
import {LIBRARY_SYSTEMS,LIBRARY_MENU,VICTORY_LIBRARIES,LIBRARY_ICONS,loadSystemLibrary} from '../src/components/virtualLibraryData.js';
import {DICE_STYLES,resolveDiceStyle} from '../src/systems/fabulaUltima/components/fabulaDiceStyles.js';
assert.equal(new Set(LIBRARY_SYSTEMS.map(([s])=>s)).size,9);
assert(!LIBRARY_SYSTEMS.some(([s])=>s==='guardioesLimbo'));
assert.deepEqual(await loadSystemLibrary('guardioesLimbo'),[]);
assert.equal(resolveDiceStyle('auto','delta3'),'tv');
for(const [id] of DICE_STYLES)if(id!=='auto')assert.equal(resolveDiceStyle(id,'delta5'),id);
assert.deepEqual(evaluateSpec(spec,seq(4,9)).tokens.map(t=>[t.sides,t.face]),[[6,4],[10,9]]);
console.log('✓ Catálogos ativos e faces dos dados de Fábula verificados.');

import {desc,groups,referenceFields,searchText,title} from '../src/components/virtualLibraryDetails.js';
import {DRAGONBANE_LIBRARY} from '../src/systems/dragonbane/abilities.js';
assert.equal(LIBRARY_MENU.length,8);
assert(!LIBRARY_MENU.some(([id])=>id==='rotaZero'));
assert.deepEqual(VICTORY_LIBRARIES.map(([id])=>id),['3det','rotaZero']);
for(const [id] of LIBRARY_SYSTEMS){
 const file=LIBRARY_ICONS[id];
 assert(file&&statSync(new URL('../public/system-icons/'+file,import.meta.url)).size>0,id);
}
const data={};
for(const [id] of LIBRARY_SYSTEMS){
 const entries=data[id]=await loadSystemLibrary(id);
 assert(entries.length>0,id);
 for(const x of entries){
  const context=id+' / '+title(x);
  assert(title(x)!=='Sem nome'&&desc(x)&&x.fonte,context);
  assert.doesNotMatch(searchText(x),/undefined|\[object object\]|\bnan\b/i,context);
 }
}
const field=(x,key)=>Object.fromEntries(referenceFields(x))[key];
for(const x of DRAGONBANE_LIBRARY)assert(data.dragonbane.some(row=>row.id===x.id&&row.nome===x.nome));
assert(data.dragonbane.some(x=>x.nome==='Ladrão'&&x.pagina==='21'&&searchText(x).includes('ladino')));
for(const spell of data.fabula.filter(x=>x.tipo==='feitico'))assert(field(spell,'Custo em PM')&&field(spell,'Área / alvo'),spell.nome);
for(const x of data.dnd5e.filter(x=>x.tipo==='subclasse'))assert(x.resumoPt&&x.paginaLivro,x.nome);
const fire=data.dnd5e.find(x=>x.tipo==='magias'&&x.nome==='Bola de Fogo');
assert(groups(fire).includes('Mago')&&groups(fire).includes('Feiticeiro')&&groups(fire).includes('Evocação'));
assert(searchText(fire).includes('fireball'));
assert(data.skyfall.filter(x=>x.tipo==='classe').every(c=>c.marcos.length===12));
assert(data.ordemParanormal.find(x=>x.nome==='Sobrevivente'&&x.tipo==='classe').marcos.length===5);
console.log('✓ Biblioteca: '+Object.values(data).flat().length+' entradas com nome, descrição e fonte nos nove sistemas.');

import {sectionsFor,sectionOf,facetsFor,visibleEntries,progressionLevel} from '../src/components/libraryNavigation.js';
for(const [system,entries] of Object.entries(data)){
 const sections=sectionsFor(system,entries);
 assert(!sections.includes('')&&!sections.includes('rules'));
 assert.equal(sections.flatMap(t=>entries.filter(x=>sectionOf(system,x)===t)).length,entries.length);
 for(const entry of entries)for(const [label,value] of entry.marcos||[])assert(label&&value&&!String(label+value).includes('undefined'),entry.nome);
}
const rituals=data.ordemParanormal.filter(x=>x.tipo==='ritual');
assert.deepEqual(facetsFor('ordemParanormal','ritual',rituals,{}).map(x=>x.key),['elemento','circulo','fonte']);
assert.deepEqual(data.ordemParanormal.find(x=>x.tipo==='classe'&&x.nome==='Especialista').marcos.at(-1)[0],'NEX 99%');
const careers=data.dnd5e.filter(x=>sectionOf('dnd5e',x)==='classe');
assert(careers.some(x=>x.tipo==='subclasse'));
const wizard=visibleEntries(careers,{classe:'Mago'},'',new Map(),'dnd5e','classe');
assert(wizard.some(x=>x.tipo==='habilidade de subclasse'));
assert(wizard.every((x,i)=>!i||progressionLevel(wizard[i-1])<=progressionLevel(x)));
const spells=data.dnd5e.filter(x=>x.tipo==='magias');
const fields=facetsFor('dnd5e','magias',spells,{});
assert(!fields.find(x=>x.key==='classe').options.includes('Evocação'));
assert(fields.find(x=>x.key==='escola').options.includes('Evocação'));
console.log('✓ Biblioteca: categorias, filtros, progressão e subclasses.');
