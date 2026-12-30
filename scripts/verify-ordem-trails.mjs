import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ORDEM_LIBRARY_CATALOG} from '../src/systems/ordemParanormal/libraryCatalog.js';
import {initialOrdemPcData,normalizeOrdemPcData} from '../src/systems/ordemParanormal/data.js';
import {applyOrdemLibrarySelection,setFreeTrail} from '../src/systems/ordemParanormal/libraryActions.js';
import {currentTrail,linkedTrail,matchesTrailClass,stepState} from '../src/systems/ordemParanormal/trailRules.js';
import {ordemEffectBonuses} from '../src/systems/ordemParanormal/featureEffects.js';
import {changeOrdemClass} from '../src/systems/ordemParanormal/progression.js';
const list=ORDEM_LIBRARY_CATALOG.filter(t=>t.tipo==='trilha');
assert.equal(list.length,33);
assert.equal(new Set(list.map(t=>t.nome)).size,list.length);
const get=nome=>list.find(t=>t.nome===nome);
assert.equal(get('Monstruoso').classe,'Combatente');
assert.equal(get('Monstruoso').fonte,'Sobrevivendo ao Horror');
const options=c=>list.filter(t=>matchesTrailClass(t,c));
assert.deepEqual(['Combatente','Especialista','Ocultista','Sobrevivente','Mundano'].map(c=>options(c).length),[10,11,11,3,0]);
const agent=normalizeOrdemPcData({...structuredClone(initialOrdemPcData),bio:{classe:'Combatente',nex:10}});
const choose=(data,t)=>applyOrdemLibrarySelection(data,t,'trilhas').data;
for(const t of list){
 const survivor=t.classe==='Sobrevivente';
 assert.deepEqual(t.progressao.map(s=>s.estagio||s.nex),survivor?[2,4]:[10,40,65,99],t.nome);
 const d=choose(changeOrdemClass(agent,t.classe==='Geral'?'Especialista':t.classe),t);
 assert.equal(currentTrail(d,list),t.id);
 assert.equal(linkedTrail(d).progressao.length,t.progressao.length);
 assert.equal(d.habilidades.length,1);
 for(const step of t.progressao){
  const key=survivor?'estagio':'nex',mark=step[key];
  const at=value=>stepState(t,step,{...d,bio:{...d.bio,[key]:value}});
  assert(!at(mark-1).ready,t.nome);assert(at(mark).ready,t.nome);
  const acquired=applyOrdemLibrarySelection(d,at(mark).entry,'habilidades').data;
  assert.equal(stepState(t,step,acquired).registered,true);
  assert.equal(applyOrdemLibrarySelection(acquired,at(mark).entry,'habilidades').changed,false);
 }
}
const trail=get('Operações Especiais'),active=choose(agent,trail);
const first=stepState(trail,trail.progressao[0],active);
const earned=applyOrdemLibrarySelection(active,first.entry,'habilidades').data;
assert.equal(ordemEffectBonuses(earned).pericias.iniciativa,5);
const free=setFreeTrail(earned,true);
assert.equal(free.habilidades.length,1);assert.equal(free.bio.trilha,'');
free.bio.trilha=trail.nome;assert.equal(ordemEffectBonuses(free).pericias.iniciativa,undefined);
free.bio.trilha='Maré Cinzenta';
const loaded=normalizeOrdemPcData(free);
assert.equal(currentTrail(loaded,list),'homebrew');assert.equal(loaded.bio.trilha,'Maré Cinzenta');
const back=choose(loaded,trail);
assert.equal(setFreeTrail(back,true).bio.trilha,'Maré Cinzenta');
assert.equal(setFreeTrail(back,false).bio.trilha,'');
assert.equal(choose(back,get('Guerreiro')).habilidades.length,2);
assert.equal(currentTrail({...agent,bio:{trilha:'Pescador'}},list),'homebrew');
const xp={...active,opcionais:{nivelExperiencia:true},bio:{...active.bio,nivelExperiencia:8,nex:0}};
assert(stepState(trail,trail.progressao[1],xp).ready);
assert(!stepState(trail,trail.progressao[2],xp).ready);
const rank={...active,opcionais:{evolucaoPatentes:true},bio:{...active.bio,patente:'Agente de elite'}};
const last=stepState(trail,trail.progressao[3],rank);
assert(last.ready);
const elite=applyOrdemLibrarySelection(rank,last.entry,'habilidades').data;
assert(!stepState(trail,trail.progressao[2],elite).ready);
const app=readFileSync('src/PJLiteApp.jsx','utf8');
assert.match(app,/op-open-library[\s\S]{1,850}<\/svg>\s*Biblioteca\s*<\/button>/);
assert(app.includes('nex={Number(data.bio?.nex??5)} sheet={data}'));
console.log('✓ Ordem: 33 trilhas, 126 marcos, classe, estágio, nível, patente, Homebrew e botão de biblioteca.');

const {progressBenefit}=await import('../src/systems/ordemParanormal/advancementGuide.js');
const {CLASSIC_NEX}=await import('../src/systems/ordemParanormal/progression.js');
for(const classe of ['Combatente','Especialista','Ocultista']){
 const a=changeOrdemClass(agent,classe);
 const snapshot=JSON.stringify(a);
 for(const nex of CLASSIC_NEX)assert(progressBenefit(a,{nex}).title);
 for(let rank=0;rank<5;rank++)assert(progressBenefit(a,{rank}).title);
 assert.equal(snapshot,JSON.stringify(a));
}
for(const t of list){
 const d=choose(changeOrdemClass(agent,t.classe==='Geral'?'Especialista':t.classe),t);
 for(const step of t.progressao)assert.ok(progressBenefit(d,{stage:step.estagio,nex:step.nex}).title.includes(step.nome),step.nome);
}
const occult=choose(changeOrdemClass(agent,'Ocultista'),get('Conduíte'));
assert.match(progressBenefit(occult,{nex:5}).title,/1º círculo.*3 rituais/);
assert.match(progressBenefit(occult,{nex:10}).title,/Ampliar Ritual.*\+1 ritual/);
assert.match(progressBenefit(occult,{nex:50}).title,/Versatilidade.*Conexão/);
assert.match(progressBenefit(occult,{nex:85}).title,/4º círculo/);
assert.match(progressBenefit(occult,{nex:99}).notes.join(' '),/22 rituais/);
assert.match(progressBenefit(occult,{rank:4}).title,/ ou .*\+2 rituais/);
assert.match(progressBenefit(free,{nex:10}).title,/MOD/);
assert.equal(progressBenefit(xp,{nex:40}).title,trail.progressao[1].nome);
assert.match(progressBenefit(changeOrdemClass(agent,'Especialista'),{nex:75}).title,/expert.*Poder de especialista/);
assert.match(progressBenefit(agent,{nex:85}).title,/\+20/);
assert.match(progressBenefit(agent,{nex:73}).title,/personalizado/);
console.log('✓ Benefícios por classe, níveis, trilhas, MOD, patentes, estágios e círculos de ritual.');
