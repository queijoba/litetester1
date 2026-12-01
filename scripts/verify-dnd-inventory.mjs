import assert from 'node:assert/strict';import {DND_CATALOG,dndInventoryStats,dndAddInventory,DND_MODS} from '../src/systems/dnd5e/inventory.js';const data={atributos:{for:10},itensSincronizados:[],sintonizacao:[]};assert.equal(dndInventoryStats(data).limit,70);assert.equal(dndInventoryStats({...data,dndInventario:{tamanho:'Grande'}}).limit,135);assert.equal(dndInventoryStats({...data,dndInventario:{limite:0}}).limit,0);const row=DND_CATALOG.find(x=>x.nome==='Espada Longa');let a=dndAddInventory(data,row,2);assert.equal(dndInventoryStats(a).weight,3);assert.equal(a.itensSincronizados[0].maestria,'Drenar');assert.equal(dndInventoryStats({...a,sintonizacao:['x','y'],dndInventario:{limiteSintonizacao:4}}).attuned,2);assert(DND_CATALOG.length>=150);assert.equal(new Set(DND_CATALOG.map(x=>x.id)).size,DND_CATALOG.length);console.log('D&D: '+DND_CATALOG.length+' equipamentos, '+DND_MODS.length+' modelos, peso e sintonização OK');
assert(DND_CATALOG.some(x=>x.nome==='Anel de Proteção'&&x.requerSintonizacao));assert(DND_CATALOG.some(x=>x.material==='SRD 5.2.1'));assert.equal(dndAddInventory(data).itensSincronizados[0].nome,'');console.log('D&D catálogo expandido: '+DND_CATALOG.length+' registros; origem e raridade OK');

assert(DND_CATALOG.filter(x=>x.material==='Livro do Mestre 2024').length>230);assert(DND_CATALOG.some(x=>x.nome==='Flechas (20)'&&x.peso===.5));const wagon=DND_CATALOG.find(x=>x.nome==='Carroça');assert.equal(dndInventoryStats(dndAddInventory(data,wagon)).weight,0);assert.equal(new Set(DND_CATALOG.map(x=>x.id)).size,DND_CATALOG.length);console.log('D&D: '+DND_CATALOG.length+' registros; LDM '+DND_CATALOG.filter(x=>x.material==='Livro do Mestre 2024').length+'; LDJ '+DND_CATALOG.filter(x=>x.material==='Livro do Jogador 2024').length+'; carga externa OK');

assert(DND_CATALOG.some(x=>x.nome==='Bandura de Fochlucan'&&x.requerSintonizacao));assert(DND_CATALOG.some(x=>x.nome==='Poção de Força de Gigante — Tempestade'));assert(DND_CATALOG.some(x=>x.nome==='Jarro Alquímico'&&x.peso===6));console.log('D&D revisão: '+DND_CATALOG.length+' registros; variantes e valor de referência OK');

// V10.1: ajustes de perícias persistentes e cálculo compartilhado.
import {normalizeDndSkill,dndSkillBreakdown} from '../src/systems/dnd5e/skillAdjustments.js';
import {fillDndPdf} from '../src/systems/dnd5e/pdf/map.js';
import {readFileSync} from 'node:fs';
const attrs={des:16,for:14,sab:12,car:8};
const skill=normalizeDndSkill({id:'prestidigitacao',prof:2,bonusExtra:10,fonteExtra:'Luvas'});
assert.equal(dndSkillBreakdown(attrs,'des',skill,2).total,17);
assert.equal(dndSkillBreakdown(attrs,'des',{...skill,atributoBase:'for',bonusExtra:-3},2).total,3);
assert.equal(dndSkillBreakdown(attrs,'des',{...skill,modBase:0,bonusExtra:-2},2).total,2);
assert.equal(dndSkillBreakdown(attrs,'des',{prof:1},2).total,5);
assert.deepEqual(normalizeDndSkill(JSON.parse(JSON.stringify(skill))),skill);
assert.equal(normalizeDndSkill({bonusExtra:'NaN',atributoBase:'invalid'}).bonusExtra,0);
const captured={};const mock={getTextField:k=>({setText:v=>{captured[k]=v}}),getCheckBox:()=>({check(){},uncheck(){}})};
fillDndPdf(mock,{bio:{nivel:1},atributos:attrs,pericias:[skill,{id:'percepcao',prof:1,bonusExtra:3},{id:'lidaranimais',prof:1,bonusExtra:2}]});
assert.equal(captured.pericia_prestidigitacao,'+17');assert.equal(captured.percepcao_passiva,'16');assert.equal(captured.pericia_lidar_com_animais,'+5');
assert.ok(readFileSync('src/PJLiteApp.jsx','utf8').includes('normalizeDndSkill(oldSkillMap.get(sk.id), sk.id)'));
console.log('D&D perícias: atributo alternativo, base manual, bônus/penalidades, persistência e PDF OK');

// V10.2: tema individual, fallback para fichas antigas e biblioteca vinculada.
import {DND_SHEET_THEMES,normalizeDndTheme} from '../src/systems/dnd5e/sheetThemes.js';
assert.equal(DND_SHEET_THEMES.length,5);assert.equal(new Set(DND_SHEET_THEMES.map(t=>t.id)).size,5);
assert.equal(normalizeDndTheme(undefined),'classic');assert.equal(normalizeDndTheme('invalid'),'classic');
const themeCSS=readFileSync('src/systems/dnd5e/dnd-sheet-themes.css','utf8');
for(const t of DND_SHEET_THEMES){assert.equal(normalizeDndTheme(JSON.parse(JSON.stringify({dndTheme:t.id})).dndTheme),t.id);assert.ok(themeCSS.includes('[data-dnd-theme="'+t.id+'"]'));}
assert.ok(readFileSync('src/PJLiteApp.jsx','utf8').includes('theme={data.dndTheme}'));
assert.ok(readFileSync('src/PJLiteApp.jsx','utf8').includes('clone.dndTheme = normalizeDndTheme(clone.dndTheme)'));
assert.ok(readFileSync('src/systems/dnd5e/components/CharacterEditor.jsx','utf8').includes("updateField('dndTheme',t.id)"));
assert.ok(readFileSync('src/components/DndLibraryModal.jsx','utf8').includes('data-dnd-theme={normalizeDndTheme(theme)}'));
console.log('D&D temas: 5 aparências, fallback clássico, persistência e biblioteca vinculada OK');

// V10.3: cada modelo possui geometria e composição real.
import {DND_SHEET_LAYOUTS} from '../src/systems/dnd5e/sheetThemes.js';
assert.equal(Object.keys(DND_SHEET_LAYOUTS).length,5);assert.equal(new Set(Object.values(DND_SHEET_LAYOUTS).map(x=>x.shape)).size,5);
const layoutCss=readFileSync('src/systems/dnd5e/dnd-sheet-layouts.css','utf8');
const modelEditor=readFileSync('src/systems/dnd5e/components/CharacterEditorBase.jsx','utf8');
for(const t of DND_SHEET_THEMES){assert.ok(DND_SHEET_LAYOUTS[t.id].inner);assert.ok(layoutCss.includes('[data-dnd-theme="'+t.id+'"]'));}
assert.ok(modelEditor.includes('dnd-constellation-portrait')&&modelEditor.includes('layout.shape')&&modelEditor.includes('renderAttributeBoard()'));
assert.ok(modelEditor.includes('proficienciasResistencia.')&&modelEditor.includes('atributos.'));
assert.ok(layoutCss.includes('grid-template-areas:"for portrait int"')&&layoutCss.includes('grid-template-areas:"portrait identity attributes"'));
console.log('D&D modelos: 5 geometrias de atributos, composição diferenciada e edição preservada OK');

// V10.4: biblioteca usa uma faixa flexível para resultados e navegação compacta em telas estreitas.
const libCss=readFileSync('src/components/dndLibraryModal.css','utf8');const libSource=readFileSync('src/components/DndLibraryModal.jsx','utf8');
assert.ok(libCss.includes('grid-template-rows:auto auto auto minmax(0,1fr) auto'));assert.ok(libCss.includes('.has-selection .pjlite-dnd-library-results'));assert.ok(libSource.includes('Voltar aos resultados')&&libSource.includes('pjlite-dnd-library-credits'));assert.ok(!libSource.includes('<input autoFocus type="search"'));
assert.ok(layoutCss.includes('V10.4')&&layoutCss.includes('height:54px;max-width:70px'));assert.ok(modelEditor.includes('dnd-underdark-photo-actions'));
console.log('D&D V10.4: estrutura de biblioteca compacta, retorno aos resultados e Umbreterra reduzida OK');
