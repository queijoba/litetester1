import assert from 'node:assert/strict';
import {DRAGONBANE_ADVENTURES,MODELOS_DRAGONBANE_AVENTURAS} from '../src/systems/dragonbane/adventureThreatCatalog.js';
const adventures=DRAGONBANE_ADVENTURES;
const models=MODELOS_DRAGONBANE_AVENTURAS;
assert.equal(new Set(adventures.map(a=>a.id)).size,17);
assert.equal(new Set(models.map(m=>m.nome)).size,models.length);
for(const m of models){
 assert(m.aventuras.length && m.referenciasAventura.length, m.nome);
 assert(m.referenciasAventura.every(r=>adventures.some(a=>a.id===r.id&&a.title===r.title&&m.aventuras.includes(a.title))),m.nome);
 assert(m.status.pv.max>0,m.nome);
 if(m.type==='pnj'){assert(m.armas.length&&m.pericias.length,m.nome)}
 else {assert.equal(m.ataques.length,6,m.nome);assert.deepEqual(m.ataques.map(a=>a.id),[1,2,3,4,5,6]);assert(m.ataques.every(a=>a.descricao.length>15),m.nome)}
}
for(const a of adventures){const associated=models.filter(m=>m.aventuras.includes(a.title));assert(associated.some(m=>m.type==='pnj'),a.title+': NPC');assert(associated.some(m=>m.type==='ameaca'),a.title+': ameaça')}
console.log('Dragonbane: '+models.length+' modelos, '+adventures.length+' aventuras; fichas, referências e cobertura verificadas.');
