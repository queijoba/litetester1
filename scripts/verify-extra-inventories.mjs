import assert from 'node:assert/strict';
import {EXTRA_ITEM_CATALOGS,catalogEntry,skyVolume,skyVolumeLimit} from '../src/systems/shared/extraItemCatalog.js';
import {journeyTab,accountTab} from '../src/appRoutes.js';
import {readFileSync} from 'node:fs';
for(const [sys,rows] of Object.entries(EXTRA_ITEM_CATALOGS)){assert(rows.length>30);assert.equal(new Set(rows.map(x=>x.id)).size,rows.length);assert(rows.every(x=>x.nome&&x.categoria&&x.pagina&&x.descricao));console.log(sys+': '+rows.length+' referências de equipamentos')}
assert.equal(skyVolumeLimit(10),16);assert.equal(skyVolumeLimit(16),25);assert.equal(skyVolumeLimit(18),28);assert.equal(skyVolumeLimit(4),10);
const sword=EXTRA_ITEM_CATALOGS.skyfall.find(x=>x.nome==='Espada longa');assert.equal(sword.volume,2);assert.equal(sword.dano,'1d8');assert.equal(skyVolume({atributos:{for:10},equipamentos:[catalogEntry('skyfall',sword,3),{nome:'Desconhecido',volume:''}]}).total,6);assert.equal(skyVolume({equipamentos:[{nome:'Desconhecido',volume:''}]}).unknown,1);
assert.equal(EXTRA_ITEM_CATALOGS.fabulaUltima.filter(x=>x.pi).length,5);const lance=EXTRA_ITEM_CATALOGS.fabulaUltima.find(x=>x.nome==='Lança pesada');assert.equal(lance.maos,2);assert.equal(catalogEntry('fabulaUltima',lance,1,'Mão dominante').slot,'Mão dominante');assert.equal(catalogEntry('somdas6',EXTRA_ITEM_CATALOGS.somdas6.find(x=>x.nome==='Revólver'),1).municaoMax,6);
assert.equal(journeyTab('/campanhas'),'campaigns');assert.equal(journeyTab('/grupos'),'groups');assert.equal(journeyTab('/','?jornadas=1&tab=chat'),'chat');assert.equal(accountTab('/conta/recebidos'),'inbox');assert.equal(accountTab('/','?openAccount=1&accountTab=groups'),'groups');assert.equal(journeyTab('/conta'),null);
for(const sys of ['skyfall','fabulaUltima','somDasSeis'])assert(readFileSync('src/systems/'+sys+'/components/CharacterEditor.jsx','utf8').includes('<ExtraInventoryLibrary'));
console.log('Inventários adicionais, limites, rotas e integração OK');
