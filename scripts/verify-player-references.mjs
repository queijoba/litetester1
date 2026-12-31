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
assert.deepEqual(facetsFor('ordemParanormal','ritual',rituals,{}).map(x=>x.key),['elemento','circulo','material','fonte']);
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

/* Keep the catalog synchronized with the canonical styles, irrespective of the saved theme. */
import {readFileSync as readThemeFile} from 'node:fs';
const readStyle=path=>readThemeFile(new URL('../src/'+path,import.meta.url),'utf8');
const baseStyles=readStyle('components/system-base-themes.css');
const luminance=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 .map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4)
 .reduce((total,x,i)=>total+x*[.2126,.7152,.0722][i],0);
const styles={};
for(const [id] of LIBRARY_SYSTEMS){
 const block=baseStyles.split('[data-vl-system="'+id+'"],')[1]?.split('}')[0];
 assert(block?.includes('body:has(.vl-catalog[data-vl-system="'+id+'"])'),id);
 const colors=styles[id]=Object.fromEntries([...block.matchAll(/--vl-([a-z-]+):(#[a-f0-9]{6});/gi)].map(m=>[m[1],m[2]]));
 for(const [a,b] of [['ink','paper'],['ink','field'],['ink','soft'],['accent','soft'],['accent','paper'],['muted','paper'],['head-ink','head'],['edge','head'],['action','on']]){
  const [light,dark]=[luminance(colors[a]),luminance(colors[b])].sort((x,y)=>y-x);
  assert((light+.05)/(dark+.05)>=4.5,id+' '+a+' / '+b);
 }
}
function compareSheet(id,file,selector,mapping){
 const rule=readStyle('systems/'+file).split(selector)[1]?.split('}')[0];
 assert(rule,file);
 for(const [name,property] of Object.entries(mapping)){
  assert(rule.includes('--'+property+':'+styles[id][name]+';'),id+' '+name+' must match '+property);
 }
}
compareSheet('ordemParanormal','ordemParanormal/components/archive-styles.css','[data-ordem-archive="physical"]{',
 {bg:'ar-bg',paper:'ar-panel',soft:'ar-raised',field:'ar-field',ink:'ar-ink',muted:'ar-muted',line:'ar-edge',accent:'ar-accent',action:'ar-tab',on:'ar-tab-ink'});
compareSheet('dnd5e','dnd5e/dnd-sheet-themes.css','[data-dnd-theme="classic"]{',
 {bg:'dnd-t-bg',paper:'dnd-t-paper',soft:'dnd-t-soft',ink:'dnd-t-ink',muted:'dnd-t-muted',line:'dnd-t-line',accent:'dnd-t-accent',head:'dnd-t-header'});
compareSheet('fabula','fabulaUltima/components/character-sheet.css','body .fu-paper-editor{',
 {bg:'fu-paper',ink:'fu-ink',muted:'fu-muted',soft:'fu-soft',line:'fu-line',accent:'fu-heading'});
compareSheet('3det','3det/components/victory-sheet-themes.css','.tresdet-custom{',
 {bg:'td-paper',ink:'td-ink',head:'td-head',action:'td-accent',on:'td-accent-ink'});
for(const [id,file,keys] of [
 ['skyfall','../scripts/refine-skyfall-pdf-colors.mjs',['head','bg','ink','paper','action']],
 ['dragonbane','pjlite.css',['head','bg','ink']],
 ['somdas6','pjlite.css',['head','paper','ink']],
 ['rotaZero','systems/rotaZero/rota-zero.css',['paper','head','soft']],
 ['cyberpunkRed','systems/cyberpunk/style.css',['paper','bg','accent','edge']]
]){
 const css=readStyle(file);
 for(const key of keys)assert(css.includes(styles[id][key]),id+' '+key);
}
console.log('✓ Nove paletas da Biblioteca alinhadas às fichas-base e com contraste verificado.');


import {materialType,MATERIAL_LABELS,MATERIAL_CODES} from '../src/components/materialSource.js';
assert.deepEqual(Object.keys(MATERIAL_CODES).sort(),Object.keys(MATERIAL_LABELS).sort());
assert.equal(new Set(Object.values(MATERIAL_CODES)).size,Object.keys(MATERIAL_LABELS).length);
assert(Object.values(MATERIAL_CODES).every(code=>code.length<=4));
assert.equal(MATERIAL_CODES.supplement,'SUP');
assert.equal(MATERIAL_CODES.homebrew,'HB');
const materialCounts={};
for(const [system,entries] of Object.entries(data)){
 const counts={};
 for(const x of entries){const tag=materialType(x,system);assert(tag in MATERIAL_LABELS);counts[tag]=(counts[tag]||0)+1}
 assert(!counts.unknown,system+' possui fonte sem classificação');
 materialCounts[system]=counts;
}
assert.equal(materialType({fonte:'Rota Zero v0.5'}),'homebrew');
assert.equal(materialType({fonte:'D&D SRD 5.2.1 · CC BY 4.0'}),'srd');
assert.equal(materialType({fonte:'Arquivos Secretos #02'}),'supplement');
assert.equal(materialType({fonte:'Codex Extra'}),'supplement');
assert.equal(materialType({fonte:'Outro livro'}),'unknown');
assert.equal(materialType({fonte:'Livro Básico'},'fabula',true),'personal');
assert.equal(materialType({homebrew:true,fonte:'Livro Básico'}),'homebrew');
assert(visibleEntries(rituals,{material:'Suplemento'},'',new Map(),'ordemParanormal','ritual').every(x=>materialType(x)==='supplement'));
console.log('✓ Proveniência por sistema:',JSON.stringify(materialCounts));

import {readBackupCurrent,planBackupRestore,commitBackupRestore} from '../src/components/backupRestore.js';
const curr={characters:[{id:'1',bio:{nome:'Local'}}],threats:[],history:{'1':[{at:'antes',data:{id:'1'}}]}};
const incoming={pjLiteBackup:true,characters:[{id:'1',bio:{nome:'Importado'}},{id:'2'}],threats:[{id:'3'}],history:{'1':[{at:'outra',data:{id:'1'}}],'2':[{at:'nova',data:{id:'2'}}]}};
const plan=planBackupRestore(incoming,curr);
assert.equal(plan.conflicts,1);assert.equal(plan.newCharacters,1);assert.equal(plan.newThreats,1);
assert.deepEqual(plan.characters,[curr.characters[0],{id:'2'}]);assert.deepEqual(plan.history['1'],curr.history['1']);
assert.throws(()=>planBackupRestore({...incoming,characters:[{id:'__proto__'}]},curr));
assert.throws(()=>planBackupRestore({...incoming,characters:[{id:'3'}]},curr));
const keys=['c','t','h'];const before=keys.map((k,i)=>JSON.stringify([curr.characters,curr.threats,curr.history][i]));const map=new Map(keys.map((k,i)=>[k,before[i]]));
let failed=false;
const storage={getItem:k=>map.get(k)??null,setItem(k,v){if(k==='t'&&!failed){failed=true;throw Error('quota')}map.set(k,v)},removeItem:k=>map.delete(k)};
assert.deepEqual(readBackupCurrent(storage,keys),curr);
assert.throws(()=>commitBackupRestore(storage,keys,plan));assert.deepEqual(keys.map(k=>map.get(k)),before);
commitBackupRestore(storage,keys,plan);
assert.deepEqual(readBackupCurrent(storage,keys).characters,plan.characters);
console.log('✓ Importação de backup: fusão sem substituir fichas, validação e reversão em caso de falha.');

import {resolvePresetRule} from '../src/components/diceTray/rollFormula.js';
const cyberPreset={name:'Teste',id:'default-0',formula:'1d10+4',mode:'sum'};
assert.equal(evaluateSpec(resolvePresetRule('cyberpunkRed',cyberPreset),seq(10,4)).total,18);
assert.equal(evaluateSpec(resolvePresetRule('cyberpunkRed',cyberPreset),seq(1,4)).total,1);
assert.equal(evaluateSpec(resolvePresetRule('cyberpunkRed',{...cyberPreset,id:'custom',name:'Dano'}),seq(10)).total,14);
assert.equal(resolvePresetRule('fabula',{id:'default-0',name:'Teste de atributos',formula:'2d8',mode:'sum'}).rule,'fabula');
console.log('✓ Presets críticos: Cyberpunk usa a regra no teste, não no dano.');


await import("./verify-dnd-workshop.mjs");


// D&D visual and player consultation regression checks.
import {DND_PLAYER_RULES,DND_HOMEBREW_RULES,GUIDE_URL} from '../src/components/dndPlayerRules.js';
assert(DND_PLAYER_RULES.length>=3&&DND_HOMEBREW_RULES.length>=3);
assert(DND_HOMEBREW_RULES.every(table=>table.source.includes('PDF p')&&table.rows.length>=3));
assert(GUIDE_URL.includes('1InsBYV4JKhYsQLBQSdT7WcNexfUIP6co'));
const sheetShell=readStyle('PJLiteApp.jsx');
assert(sheetShell.includes("data-dnd-theme={isDnd&&data.type==='pc'?normalizeDndTheme(data.dndTheme):undefined}"));
const dndLayout=readStyle('systems/dnd5e/dnd-sheet-layouts.css');
for(const id of ['classic','underdark','strahd','eberron','baldurs-gate'])assert(dndLayout.includes('/dnd-model-art/'+id+'.webp'));
const quickReference=readStyle('components/SheetQuickAid.jsx');
assert(quickReference.includes("['homebrew','Homebrew']")&&quickReference.includes("['rules','Regras']"));
assert(readStyle('cloud/JornadasHub.jsx').includes('sistema=dnd5e&mesa=demo-dnd-taverna&secao=escudo'));
console.log('✓ D&D: cabeçalho e consultas seguem o modelo; arte por cenário; regras opcionais separadas; acesso direto à demonstração.');

await import("./verify-dnd-practical.mjs");
