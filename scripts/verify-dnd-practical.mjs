import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {classReferenceRows,makeClassReference,isClassProfile,hasClassReference} from '../src/systems/dnd5e/classReferenceModel.js';
import {makeDocument,makeLine,copyDocument,readWorkshop,saveWorkshop,FORMATS,DOCUMENT_FONTS,LOGO_PRESETS,SEAL_PRESETS,summarizeLines,formatWorkshopTotal,workshopKey,GENERIC_CATALOG} from '../src/cloud/dndShopDocuments.js';
import {campaignSections,allowedPage,selectedSection} from '../src/cloud/campaignFlow.js';
import {renderShopDocument} from '../src/cloud/dndShopRender.js';
const items=[
 {name:'B',entry:{nome:'B',classId:'mago',nivelMinimo:4,catalogId:'b'}},
 {name:'A',entry:{nome:'A',classId:'mago',nivelMinimo:1,catalogId:'a'}},
 {name:'C',entry:{nome:'C',classId:'mago',nivelMinimo:3,origem:'subclasse',subclasse:'Evocador',catalogId:'c'}},
 {name:'D',entry:{nome:'D',classId:'mago',nivelMinimo:1,origem:'subclasse',subclasse:'Ilusionista'}},
 {name:'E',entry:{nome:'E',classId:'ladino',nivelMinimo:1}}
];
assert.deepEqual(classReferenceRows(items,'mago','Evocador',3).map(x=>x.name),['A','C']);
assert.deepEqual(classReferenceRows(items,'mago','Evocador',3,true).map(x=>x.name),['A','C','B']);
const added=makeClassReference(items[2].entry,'mago','Evocador');assert.equal(added.tipo,'classe');assert.equal(added.subclasse,'Evocador');assert(hasClassReference([added],items[2].entry));assert(!hasClassReference([added],items[1].entry));assert(isClassProfile({nome:'Visão geral — exemplo'}));
const dmDnd=campaignSections(true,'dnd5e');assert.equal(allowedPage(dmDnd,'oficina'),'oficina');assert.equal(selectedSection(dmDnd,'oficina').id,'mais');
assert.equal(allowedPage(campaignSections(false,'dnd5e'),'oficina'),'fichas');for(const system of ['dnd5e','ordemParanormal','fabula','skyfall','dragonbane','3det','somdas6','rotaZero','cyberpunkRed','guardioesLimbo']){
 assert.equal(allowedPage(campaignSections(true,system),'oficina'),'oficina');
 assert.equal(allowedPage(campaignSections(false,system),'oficina'),'fichas');
}
assert.equal(workshopKey('one'),'pjlite:dm-workshop:dnd:v1:one');
assert.notEqual(workshopKey('one','ordemParanormal'),workshopKey('one','dnd5e'));
assert(GENERIC_CATALOG.every(i=>i.price===''&&i.coin===''));
const manual=[{...makeLine({name:'Hospedagem',price:2.25,coin:'créditos'},'skyfall'),qty:2},makeLine({name:'Reparo',price:3,coin:'fichas'},'skyfall'),makeLine({name:'Transporte'},'skyfall')];
const genericSum=summarizeLines(manual,'skyfall');
assert.equal(genericSum.missing,1);assert.equal(genericSum.total,null);assert.equal(formatWorkshopTotal(genericSum,'skyfall'),'4,5 créditos · 3 fichas');
const doc={...makeDocument(),fontStyle:'handwritten',logoPreset:'smith',sealStyle:'waxRed',sealSymbol:'guild',sealText:'Aprovado',lines:[makeLine({name:'Adaga',price:2,coin:'PO'})]};
const memory=new Map();const storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
assert(saveWorkshop(storage,'one',{docs:[doc],active:doc.id,custom:[]}));assert.equal(readWorkshop(storage,'one').docs[0].sealText,'Aprovado');assert.equal(readWorkshop(storage,'two').docs[0].sealStyle,'none');assert.equal(copyDocument(doc).fontStyle,'handwritten');
assert(Object.keys(LOGO_PRESETS).length>=8&&Object.keys(SEAL_PRESETS).length>=5&&Object.keys(DOCUMENT_FONTS).length>=5);
// Stub Canvas drawing to exercise each renderer configuration, dimensions, and drawing commands.
let strokes=0, fills=0,fontLoads=0,fontsUsed=[],drawnWords=[];
const ctx={set font(v){fontsUsed.push(v)},measureText:t=>({width:String(t).length*7}),stroke(){strokes++},fill(){fills++},fillText(t){fills++;drawnWords.push(t)}};
for(const method of ['save','restore','translate','scale','rotate','beginPath','moveTo','lineTo','strokeRect','closePath','arc','setLineDash','fillRect','bezierCurveTo','drawImage'])ctx[method]=()=>{};
globalThis.document={fonts:{load:async()=>{fontLoads++}},createElement:()=>({getContext:()=>ctx})};
for(const format of Object.keys(FORMATS)){
 for(const sealStyle of Object.keys(SEAL_PRESETS)){
  const result=await renderShopDocument({...doc,format,sealStyle,logoPreset:'archive'});
  assert.equal(result.width,FORMATS[format].width);assert(result.height>=190&&result.height<=26000);
 }
}
for(const format of Object.keys(FORMATS)){
 const result=await renderShopDocument({...doc,format,lines:manual},'skyfall');assert.equal(result.width,FORMATS[format].width);
}
assert(drawnWords.some(t=>t.includes('créditos'))&&drawnWords.some(t=>t.includes('fichas')));
assert(strokes>100&&fills>20&&fontLoads>0&&fontsUsed.some(x=>x.includes('PJ Caveat')));
for(const [f,token] of [
 ['src/cloud/JornadasPanel.jsx',"tab==='oficina'&&isDm&&"],
 ['src/systems/dnd5e/components/CharacterEditorBase.jsx','<SubclassSelect data={data}'],
 ['src/systems/dnd5e/components/CharacterEditor.jsx','<ClassProgressCatalog'],
 ['src/cloud/DndShopWorkshop.jsx','aria-label="Logo pronta"']
])assert(readFileSync(f,'utf8').includes(token),f);
assert(!readFileSync('src/cloud/GmShieldReference.jsx','utf8').includes('<DndShopWorkshop'));
console.log('✓ D&D: seleção, nível, isolamento de classes, oficina exclusiva de mestre, persistência de estilo e renderização dos formatos e selos.');
