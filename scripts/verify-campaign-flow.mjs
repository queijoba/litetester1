import assert from 'node:assert/strict';
import {campaignSections,allowedPage,selectedSection,readInvite,campaignInvite,
 campaignPath,joinedCampaigns,createAtTable} from '../src/cloud/campaignFlow.js';
import {navigateLite} from '../src/appRoutes.js';

for(const dm of [false,true]){
 for(const system of ['dnd5e','ordemParanormal','3det','Livre']){
  const nav=campaignSections(dm,system);
  assert.deepEqual(nav.map(s=>s.label),dm?['Mesa','Combate','Mestre','Chat','Mais']:['Mesa','Minha ficha','Combate','Chat','Mais']);
  const ids=nav.flatMap(s=>s.pages.map(([key])=>key));
  assert.equal(new Set(ids).size,ids.length);
  for(const page of ['fichas','jogadores','combate','chat','tabelas','biblioteca','investigacao','anotacoes','relatorios','resumo']){
   assert.ok(ids.includes(page),page);
  }
  for(const page of ['npcs','mapamental','escudo'])assert.equal(ids.includes(page),dm);
  assert.equal(ids.includes('ordem-operacoes'),system==='ordemParanormal');
  assert.equal(ids.includes('minha'),!dm);
  assert.equal(allowedPage(nav,'desconhecida'),'fichas');
  assert.equal(allowedPage(nav,'npcs'),dm?'npcs':'fichas');
  assert.equal(selectedSection(nav,'biblioteca').id,dm?'mestre':'mais');
  assert.equal(selectedSection(nav,'jogadores').id,'mesa');
 }
}
const origin='https://app.example';
const parsed=readInvite(campaignInvite(origin,'LITE-Q8R72','c2'),origin);
assert.deepEqual(parsed,{code:'LITE-Q8R72',id:'c2'});
assert.equal(new URL(campaignInvite(origin,parsed.code,'c2')).search,'');
assert.deepEqual(readInvite(' lite-q8r72 ',origin),{code:'LITE-Q8R72',id:''});
for(const bad of ['','https://other.example/campanhas#convite=X','https://app.example/conta#convite=X','xx/yy','?','X'.repeat(41)])assert.equal(readInvite(bad,origin),null);
const groups=[{id:'g',invite_code:parsed.code},{id:'other'}];
const rows=[{id:'c1',group_id:'g'},{id:'c2',group_id:'g'},{id:'secret',group_id:'other'}];
for(const result of ['g',{id:'g'},{group_id:'g'},null]){
 assert.equal(joinedCampaigns(result,groups,rows,parsed).target.id,'c2');
 assert.equal(joinedCampaigns(result,groups,rows,{...parsed,id:'secret'}).target,null);
 assert.equal(joinedCampaigns(result,groups,rows,{...parsed,id:''}).rows.length,2);
 assert.equal(joinedCampaigns(result,groups,rows.slice(0,1),{...parsed,id:''}).target.id,'c1');
}
const calls=[];
let fail=true;
const api={
 async createGroup(name){calls.push('create '+name);return {id:'new'}},
 async setGroupMaster(id,flag){assert.equal(id,'new');assert.equal(flag,true);calls.push('activate')},
 async createJourney(id,name,system){
  if(fail){fail=false;throw new Error('offline')}
  calls.push([id,name,system].join(' '));return {id:'mesa',group_id:id};
 }
};
const req={name:'  Sepulcro ',groupId:'',groups,system:'dnd5e',retry:{current:null}};
await assert.rejects(createAtTable({...req,name:' '},api));
await assert.rejects(createAtTable({...req,groupId:'other'},api));
assert.equal(calls.length,0);
await assert.rejects(createAtTable(req,api),/offline/);
assert.equal((await createAtTable(req,api)).group_id,'new');
assert.equal(calls.filter(c=>c==='create Sepulcro').length,1);
assert.equal(req.retry.current,null);
assert.equal((await createAtTable({...req,groups:[{id:'g',isOwner:true,is_dm:true}],groupId:'g'},api)).group_id,'g');
assert.equal(calls.at(-1),'g Sepulcro dnd5e');
assert.equal(campaignPath('../x'),'/campanhas');
const previous=globalThis.window;
try{
 let location=new URL(origin+'/?editSheet=s1&campaignId=c2&secao=minha');
 globalThis.window={get location(){return location},history:{replaceState(s,t,next){location=new URL(next,origin)}},scrollTo(){},dispatchEvent(){}};
 assert.ok(navigateLite('/campanhas'));
 assert.equal(location.pathname+location.search,campaignPath('c2','minha'));
 assert.equal(location.searchParams.has('editSheet'),false);
}finally{if(previous)globalThis.window=previous;else delete globalThis.window}
console.log('✓ DM Lite, mesa e perfil, convite por link ou código, retorno do editor e criação com recuperação.');
