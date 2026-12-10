import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {buildThreatCardData} from '../src/components/threatCardData.js';
import {createCyberpunkSheet} from '../src/systems/cyberpunk/model.js';
const npc=createCyberpunkSheet('pnj');npc.bio.nome='Teste';npc.cpr.notes='SEGREDO';npc.cpr.weapons=[{name:'Arma de teste',damage:'2d6',notes:'SEGREDO'}];const before=structuredClone(npc),card=buildThreatCardData(npc);assert.equal(card.name,'Teste');assert.equal(card.stats[0].value,'35 / 35');assert(card.sections[0].items[0].desc.includes('2d6'));assert(!JSON.stringify(card).includes('SEGREDO'));assert.deepEqual(npc,before);
assert(read('src/cloud/JornadasHub.jsx','utf8').includes("['cyberpunk','Cyberpunk RED / Night City']"));assert(read('src/theme-polish.css','utf8').includes('body.theme-cyberpunk'));assert(read('src/components/ThreatCardWorkspace.jsx','utf8').includes('aria-expanded={mobilePreview}'));assert(read('src/components/threat-card.css','utf8').includes('.pj-threat-card-capture.is-thermal .pj-threat-card-overview'));console.log('✓ Night City, card Cyberpunk, notas privadas e prévia mobile.');
