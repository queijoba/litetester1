import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ORDEM_LIBRARY_CATALOG,ORDEM_LIBRARY_COUNTS} from '../src/systems/ordemParanormal/libraryCatalog.js';
import {normalizeOrdemPcData,initialOrdemPcData} from '../src/systems/ordemParanormal/data.js';
import {applyOrdemLibrarySelection,getOrdemLibraryWarnings} from '../src/systems/ordemParanormal/libraryActions.js';
import {findAbilityPresets} from '../src/components/abilityPresetLibrary.js';

globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const entries=ORDEM_LIBRARY_CATALOG;
const basic=entries.filter(x=>x.tipo==='ritual'&&x.fonte==='Livro Básico v1.3');
const sah=entries.filter(x=>x.tipo==='ritual'&&x.fonte==='Sobrevivendo ao Horror');
assert.equal(basic.length,82);
assert.equal(sah.length,16);
assert.equal(ORDEM_LIBRARY_COUNTS.ritual,107);
assert.equal(ORDEM_LIBRARY_COUNTS.origem,41);
assert.equal(ORDEM_LIBRARY_COUNTS.trilha,33);
assert.equal(entries.length,382);
for(const rit of [...basic,...sah]){
 assert.ok(rit.nome&&rit.desc.length>=45);
 assert.ok(rit.circulo>=1&&rit.circulo<=4,rit.nome+' círculo não reconhecido');
 assert.ok(rit.elemento&&rit.pagina&&rit.fonte);
 assert.ok(!/playtest|alpha|ordem 2/i.test([rit.nome,rit.fonte,rit.desc].join(' ')));
}
assert.equal(new Set(basic.map(x=>x.nome)).size,82);
assert.equal(new Set(sah.map(x=>x.nome)).size,16);
assert.ok(basic.some(x=>x.nome==='Amaldiçoar Arma'&&x.circulo===1));
assert.ok(basic.some(x=>x.nome==='Inexistir'&&x.circulo===4));
assert.ok(sah.some(x=>x.nome==='Martírio de Sangue'&&x.circulo===4));
assert.ok(entries.some(x=>x.fonte==='Arquivos Secretos #04'&&x.nome==='Granadeiro Blaster'));
assert.ok(entries.some(x=>x.fonte==='Arquivos Secretos #04'&&x.nome==='Foco Gravitacional'));
for(const [fonte,nome] of [
 ['Arquivos Secretos #01','Maledictólogo'],
 ['Arquivos Secretos #03','Combatente Performático'],
 ['Arquivos Secretos #05','Criptologista do Oculto'],
 ['Sobrevivendo ao Horror','Monstruoso'],
 ['Arquivos Secretos #09','Incursor'],
 ['Arquivos Secretos #09','Piloto de Drone']
]) assert.ok(entries.some(x=>x.fonte===fonte&&x.nome===nome&&x.tipo==='trilha'),fonte+': '+nome);
assert.ok(entries.some(x=>x.fonte==='Arquivos Secretos #01'&&x.nome==='Passagem de Conhecimento'&&x.circulo===2));
assert.ok(entries.some(x=>x.fonte==='Arquivos Secretos #06'&&x.nome==='Hesitação Forçada'&&x.circulo===1&&x.elemento==='Conhecimento'));
assert.ok(entries.some(x=>x.fonte==='Arquivos Secretos #05'&&x.nome==='Ácido Corrosivo'&&x.tipo==='poderParanormal'));
const ids=new Set();for(const x of entries){assert.ok(!ids.has(x.id),'ID duplicado '+x.id);ids.add(x.id);}

assert.ok(entries.every(x=>!/playtest|ordem 2|alpha/i.test([x.nome,x.fonte,x.desc].join(' '))));
const category={origem:'origens',trilha:'trilhas',habilidade:'habilidades',poderParanormal:'poderesParanormais',ritual:'rituais'};
for(const [kind,tab] of Object.entries(category))
 assert.ok(findAbilityPresets('ordemParanormal',tab).length>=ORDEM_LIBRARY_COUNTS[kind]);

let state=normalizeOrdemPcData({...structuredClone(initialOrdemPcData),bio:{...structuredClone(initialOrdemPcData.bio),nome:'Agente antigo',classe:'Ocultista',nex:50},habilidades:[{nome:'Meu poder',tipo:'Poder',desc:'Texto personalizado'}]});
const ac=entries.find(x=>x.tipo==='origem'&&x.nome==='Acadêmico');
const newOrigin=entries.find(x=>x.tipo==='origem'&&x.nome==='Caçador de Recompensas');
assert.ok(ac&&newOrigin);
const originalCrime=state.pericias.crime.grau;
let r=applyOrdemLibrarySelection(state,ac,'origens');
assert.ok(r.changed);
assert.equal(state.pericias.ciencias.grau,0,'não mutar a ficha de entrada');
assert.equal(r.data.pericias.ciencias.grau,5);
assert.equal(r.data.pericias.investigacao.grau,5);
assert.ok(r.data.habilidades.some(x=>x.nome==='Meu poder'));
r.data.pericias.investigacao.grau=10;
let rr=applyOrdemLibrarySelection(r.data,newOrigin,'origens');
assert.equal(rr.data.bio.origem,'Caçador de Recompensas');
assert.equal(rr.data.pericias.ciencias.grau,0,'desfazer apenas treino automático anterior');
assert.equal(rr.data.pericias.investigacao.grau,10,'não apagar melhoria manual');
assert.equal(rr.data.pericias.crime.grau,5);
assert.equal(state.pericias.crime.grau,originalCrime);
let re=applyOrdemLibrarySelection(rr.data,newOrigin,'origens');
assert.equal(re.data.habilidades.filter(x=>x.tipo==='Origem'&&x.bibliotecaOrigem==='pj-op-official-index').length,1);
const trail=entries.find(x=>x.nome==='Granadeiro Blaster');
assert.ok(getOrdemLibraryWarnings(trail,'trilhas',{classe:'Combatente',nex:5}).length>=2);
const tr=applyOrdemLibrarySelection(rr.data,trail,'trilhas');
const droneTrail=entries.find(x=>x.nome==='Piloto de Drone');
const hasDrone=applyOrdemLibrarySelection(rr.data,droneTrail,'trilhas');
assert.deepEqual(hasDrone.data.habilidades.find(x=>x.tipo==='Trilha').progressao.map(x=>x.nex),[10,40,65,99]);
assert.equal(tr.data.bio.trilha,'Granadeiro Blaster');
assert.equal(tr.data.habilidades.filter(x=>x.tipo==='Trilha').length,1);
const ritual=basic.find(x=>x.nome==='Amaldiçoar Arma');
const spell=applyOrdemLibrarySelection(tr.data,ritual,'rituais');
assert.ok(spell.changed);
assert.equal(spell.data.rituais.at(-1).circulo,1);
assert.equal(spell.data.rituais.at(-1).elemento,'Variável');
assert.equal(spell.data.rituais.at(-1).elementosPossiveis.length,4);
assert.equal(applyOrdemLibrarySelection(spell.data,ritual,'rituais').changed,false);
const hidden=getOrdemLibraryWarnings(basic.find(x=>x.nome==='Inexistir'),'rituais',{classe:'Combatente',nex:5});
assert.ok(hidden.length>=2);

const app=readFileSync('src/PJLiteApp.jsx','utf8');
const editor=readFileSync('src/systems/ordemParanormal/components/CharacterEditor.jsx','utf8');
const modal=readFileSync('src/systems/ordemParanormal/OrdemLibraryModal.jsx','utf8');
const css=readFileSync('src/systems/ordemParanormal/ordem-theme.css','utf8');
assert.ok(app.includes('applyOrdemLibrarySelection'));
assert.ok(editor.includes('ordem-paper-sheet')&&editor.includes('ordem-view-toggle'));
assert.ok(css.includes('.ordem-sheet.ordem-paper-sheet'));
assert.ok(modal.includes('Filtrar círculo')&&modal.includes('Filtrar elemento')&&modal.includes('getOrdemLibraryWarnings'));
console.log('✓ Ordem completa: 82 rituais básicos, 16 SaH, 19 AS04, filtros, NEX, origens reversíveis, sem playtest.');

const as02=entries.filter(e=>e.fonte==='Arquivos Secretos #02');
assert.equal(as02.length,35);
assert.equal(as02.filter(e=>e.tipo==='ritual').length,4);
assert.equal(as02.filter(e=>e.elemento==='Intenção'&&e.contextoEspecial&&e.custo==='0 PE').length,5);
assert.equal(as02.find(e=>e.nome==='Disparo da Morte').custo,'2 PE');
assert.ok(as02.some(e=>e.nome==='Mapa Sanguíneo'&&e.pagina==='65'&&e.circulo===2));
const {AS02_REFERENCE_ENTRIES}=await import('../src/systems/ordemParanormal/as02PlayerIndex.js');
assert.equal(AS02_REFERENCE_ENTRIES.length,41);
assert.ok(AS02_REFERENCE_ENTRIES.every(e=>e.consultaApenas&&e.pagina));
assert.ok(modal.includes('referenceTab')&&modal.includes('Consulta apenas'));
const power=as02.find(e=>e.nome==='Filho da Dor');
assert.ok(getOrdemLibraryWarnings(power,'poderesParanormais',{classe:'Combatente',nex:50}).length);
const inserted=applyOrdemLibrarySelection(state,power,'poderesParanormais');
assert.ok(inserted.changed&&inserted.data.poderesParanormais.at(-1).elemento==='Intenção');
assert.equal(applyOrdemLibrarySelection(inserted.data,power,'poderesParanormais').changed,false);

const matar=as02.find(e=>e.nome==='Especialista em Matar');
for(const value of ['2 PE = +5','NEX 40%: 3 PE = +10','NEX 70%: 4 PE = +15','Perito','próximo turno'])assert.ok(matar.desc.includes(value),'Mecânica Especialista em Matar: '+value);
const savedMatar=applyOrdemLibrarySelection(state,matar,'habilidades');
assert.equal(savedMatar.data.habilidades.at(-1).desc,matar.desc);
assert.equal(savedMatar.data.habilidades.at(-1).requisito,matar.requisito);
assert.equal(savedMatar.data.habilidades.at(-1).pagina,'59');
for(const spell of as02.filter(e=>e.tipo==='ritual')){
 assert.ok(spell.desc.includes('Discente (+3 PE)')&&spell.desc.includes('Verdadeiro (+7 PE)'));
 const result=applyOrdemLibrarySelection(state,spell,'rituais');
 assert.equal(result.data.rituais.at(-1).desc,spell.desc);
}
assert.ok(as02.some(e=>e.nome==='Liturgia de Fortalecimento Ritualístico'&&e.pagina==='93'));
assert.ok(as02.some(e=>e.nome==='Engolir Sangue'&&e.pagina==='93'));
assert.ok(AS02_REFERENCE_ENTRIES.some(e=>e.nome==='Faca Predadora'&&e.pagina==='93'));
assert.ok(AS02_REFERENCE_ENTRIES.some(e=>e.nome==='Juan como aliado'&&e.pagina==='93'));
assert.ok(AS02_REFERENCE_ENTRIES.filter(e=>e.categoria==='Aliado').every(e=>e.desc.startsWith('Bônus:')));
assert.ok(readFileSync('src/systems/ordemParanormal/ordem-library.css','utf8').includes('white-space:pre-line'));
console.log('✓ AS02: efeitos, progressão, aprimoramentos, requisitos, aliados e página 93.');

const reviewedBasic=basic.filter(e=>e.mecanicaRevisada);assert.equal(reviewedBasic.length,82);
assert.ok(reviewedBasic.every(e=>e.custo&&e.execucao&&e.alcance&&e.duracao));
assert.ok(ritual.desc.includes('+4d6'));assert.equal(ritual.pagina,'124');
assert.equal(spell.data.rituais.at(-1).custo,'1 PE');

const reviewedRituals=entries.filter(x=>x.tipo==='ritual');
assert.equal(reviewedRituals.length,107);
for(const r of reviewedRituals){assert(r.mecanicaRevisada&&r.efeitoNormal&&r.area&&r.execucao&&r.alcance&&r.duracao&&r.resistencia&&r.custo&&/^\d/.test(r.pagina),r.nome);const cost=Number.parseInt(r.custo,10);assert.equal(cost,[0,1,3,6,10][r.circulo],r.nome);for(const v of r.formas){assert.equal(v.total,cost+v.adicional,r.nome);assert(v.efeito)}const selected=applyOrdemLibrarySelection(state,r,'rituais');assert.equal(selected.data.rituais.at(-1).area,r.area);assert.deepEqual(selected.data.rituais.at(-1).formas,r.formas);}
console.log('✓ Ordem: 107 rituais com parâmetros, efeitos, custos e formas conferidos; inserção conserva mecânica.');

const coreOrigins=entries.filter(e=>e.fonte==='Livro Básico v1.3'&&e.tipo==='origem');assert.equal(coreOrigins.length,26);assert(coreOrigins.every(e=>e.mecanicaRevisada&&e.desc));const coreTrails=entries.filter(e=>e.fonte==='Livro Básico v1.3'&&e.tipo==='trilha');assert.equal(coreTrails.length,15);for(const trail of coreTrails){assert.deepEqual(trail.progressao.map(s=>s.nex),[10,40,65,99]);assert(trail.progressao.every(s=>s.desc));}assert.equal(entries.filter(e=>e.id.startsWith('op-core-power-')).length,79);assert(entries.filter(e=>e.id.startsWith('op-core-power-')).every(e=>e.desc&&e.pagina));console.log('✓ Ordem: 26 origens, 15 trilhas/60 habilidades de progressão e 79 novas referências de poderes e características.');

const {OP_CATALOG}=await import('../src/systems/ordemParanormal/inventory.js');const {OP_MODS}=await import('../src/systems/ordemParanormal/inventoryMods.js');assert(OP_CATALOG.length>0&&OP_MODS.length>0);assert(modal.includes('const equipmentReferences=OP_CATALOG.map')&&modal.includes('const modificationReferences=OP_MODS.map')&&modal.includes('referenceTab?REFERENCE_ENTRIES.filter'));console.log('✓ Biblioteca: '+OP_CATALOG.length+' itens e '+OP_MODS.length+' modificações disponíveis para consulta.');
