import assert from 'node:assert/strict';
import {readMindmapBoards,packMindmapBoards,updateMindmapBoard,mindmapAllNodes,MINDMAP_BOARD_LIMIT} from '../src/cloud/mindmapBoards.js';
import {readFileSync} from 'node:fs';
import {mindmapHttps,mindmapStoragePath,mindmapImagePaths,mindmapImageRef,mindmapImageExtension,cleanMindmapReference,mindmapReferences,mindmapCardRect} from '../src/cloud/mindmapMedia.js';

const read=path=>readFileSync(path,'utf8');
const api=read('src/cloud/jornadasCloud.js');
const panel=read('src/cloud/JornadasPanel.jsx');
const hub=read('src/cloud/JornadasHub.jsx');
const workspace=read('src/cloud/CampaignWorkspace.jsx');
const accountChat=read('src/cloud/AccountChatPanel.jsx');
const migration=read('supabase/migrations/20261120_fix_campaign_storage_and_private_notes.sql');

const must=(data,re,label)=>assert.match(data,re,label);
must(migration,/storage\.foldername\(storage\.objects\.name\)/,'Nome do arquivo deve ser qualificado para não resolver c.name');
assert.ok(!migration.includes('storage.foldername(name)'),'O path precisa ser qualificado');
must(migration,/create policy journey_files_group_read[\s\S]*?visible_to_players/,'Uploads não liberados não podem ser lidos por jogadores');
must(migration,/create policy journey_files_group_upload/,'Uploads precisam verificar grupo');
must(migration,/create policy journey_files_dm_cleanup/,'Apenas mestre limpa uploads removidos');
must(migration,/campaign_dm_notes_owner[\s\S]*?auth\.uid\(\)/,'Notas privadas devem exigir proprietário autenticado');

must(api,/saveJourney[\s\S]*?\.eq\('updated_at',journey\.updated_at\)/,'Salvamento de campanha deve detectar edições concorrentes');
must(api,/saveDmMindmap[\s\S]*?\.eq\('updated_at',expectedRevision\)/,'Mapa mental precisa de controle de versão');
must(api,/saveDmPrivateNotes[\s\S]*?\.eq\('updated_at',expectedRevision\)/,'Notas privadas precisam de controle de versão');
must(api,/listJourneyMessages[\s\S]*?ascending:false[\s\S]*?\.limit/,'Listar mensagens mais recentes antes das antigas');
must(api,/before\.created_at/,'Histórico deve aceitar cursor');
must(api,/removeJourneyResource[\s\S]*?\.remove\(\[item\.url\.slice\(8\)\]\)/,'Remoção do material deve tentar limpar upload');

must(panel,/loadOlderMessages=\(\)=>/,'Chat na campanha precisa de página anterior');
must(panel,/hasOlderMessages&&<button/,'Histórico deve ficar acessível aos jogadores');
must(accountChat,/loadOlder=async/,'Chat da Conta Lite precisa de paginação');
must(accountChat,/loadedOlder\.current=true/,'Atualização não deve reativar histórico já esgotado');
must(panel,/if\(!isDm\)listJourneys\(\)/,'Jogadores devem receber atualizações da campanha inteira');
must(panel,/Atualização parcial: falha em/,'Falha de refresh não pode emitir sucesso falso');
must(panel,/<CampaignNotes campaignId=\{current\.id\}/,'Anotações privadas precisam de ID da campanha');

must(workspace,/if\(!loaded\)return <section className="campaign-workspace">/,'Mapa deve bloquear edições após falha de leitura');
must(workspace,/saveDmMindmap\(campaignId,payload\.nodes,payload\.links,revision,/,'Mapa deve salvar apenas sobre revisão conhecida');
must(workspace,/getDmPrivateNotes\(campaignId\)/,'Campo privado deve ler local próprio');
must(workspace,/saveDmPrivateNotes\(campaignId,secret,revision\)/,'Campo privado deve salvar separadamente');
must(workspace,/isDm&&<div className="campaign-workspace__box">[\s\S]*?Planejamento privado do mestre/,'Campo privado deve ficar oculto aos jogadores');
must(workspace,/setInterval\(refresh,10000\)/,'Biblioteca deve renovar links temporários');

must(hub,/PJ LITE · 1\.4\.9v ALPHA/,'Cabeçalho de campanhas deve refletir a versão atual');
assert.ok(!panel.includes("tormenta20:'Tormenta20'"),'Tormenta20 não deve ser habilitado nesta alteração');
console.log('✓ Revisão DM Lite: segurança de anexos, acesso privado, concorrência, chat, biblioteca, interface e T20 preservado fora do seletor.');

const cc='aa000000-0000-4000-8000-000000000000',other='bb000000-0000-4000-8000-000000000000';
const ref='storage:'+cc+'/mindmap/cc000000-0000-4000-8000-000000000000.webp';
assert.equal(mindmapStoragePath(cc,ref),ref.slice(8));
assert.equal(mindmapStoragePath(other,ref),'');
assert.equal(mindmapStoragePath(cc,'storage:'+cc+'/cc000000-0000-4000-8000-000000000000.webp'),'');
assert.equal(mindmapImageRef(cc,'javascript:alert(1)'),'');
assert.equal(mindmapHttps('https://example.com/arquivo'), 'https://example.com/arquivo');
for(const bad of ['javascript:alert(1)','data:text/html,abc','http://example.com','https://demo:senha@example.com','https://example.com/'+'a'.repeat(2100)])assert.equal(mindmapHttps(bad),'');
assert.deepEqual(mindmapImagePaths(cc,[{image:ref},{image:ref},{image:'https://example.com/img.png'},{image:ref.replace(cc,other)}]),[ref.slice(8)]);
assert.equal(mindmapImageExtension({size:2000,type:'image/webp'}),'webp');
assert.throws(()=>mindmapImageExtension({size:1,type:'application/pdf'}));
assert.throws(()=>mindmapImageExtension({size:13*1024*1024,type:'image/png'}));
assert.deepEqual(cleanMindmapReference({url:'https://example.com/',label:' Referência '},'1'),{id:'1',label:'Referência',url:'https://example.com/'});
assert.equal(mindmapReferences({references:[{id:'a',url:'https://example.com'},{id:'b',url:'javascript:alert(1)'}]}).length,1);
for(const [w,h] of [[520,480],[900,580]])for(const hasImage of [true,false]){
 const r=mindmapCardRect({x:100,y:100},w,h,hasImage);assert(r.x>=0&&r.y>=0&&r.x+r.width<=w&&r.y+r.height<=h);
}
const css=read('src/cloud/campaign-workspace.css');
must(css,/\.jornadas-night \.campaign-mindmap-workspace\{[\s\S]*?--mm-canvas:var\(--j-bg/,'O mapa deve respeitar o tema escuro');
must(css,/\.campaign-mindmap-workspace \.campaign-mindmap-node\{[\s\S]*?background:var\(--mm-card\)!important/,'O cartão deve respeitar a cor do tema');
must(api,/uploadDmMindmapImage[\s\S]*?assertMindmapOwner\(campaignId\)[\s\S]*?\/mindmap\//,'Imagens do mural usam pasta privada e validação do mestre');
must(api,/getDmMindmapImageUrls[\s\S]*?createSignedUrls\(paths,30\*60\)/,'Imagens privadas usam URLs temporárias');
must(workspace,/uploadDmMindmapImage\(campaignId,file\)/,'Editor aceita arquivo local');
must(workspace,/cleanMindmapReference/,'Editor valida endereços externos');
must(workspace,/imageRef\(n\)/,'Cartões mostram imagem');
must(workspace,/savedImages\.current=keep;pendingImages\.current\.clear\(\)/,'Salvar conserva apenas os anexos referenciados');
console.log('✓ Mapa mental: tema escuro, imagens privadas, links HTTPS, limites e cartões dentro do mural.');

const demo=read('demo/localTable.js');for(const name of ['uploadDmMindmapImage','getDmMindmapImageUrls','removeDmMindmapImages'])assert(demo.includes(name),'Demonstração deve manter contrato de mídia: '+name);

const original={nodes:[{id:'a',title:'Pista original',image:ref}],links:[{id:'l',from:'a',to:'b'}]};
const initial=readMindmapBoards(original);
assert.deepEqual(initial,[{id:'main',title:'Mapa principal',...original}]);
const expanded=[...initial,{id:'map-2',title:'NPCs',nodes:[{id:'second',title:'NPC',image:'https://example.com/npc.webp'}],links:[]}];
const updated=updateMindmapBoard(expanded,'map-2',b=>({...b,title:'Sessão 2',nodes:[...b.nodes,{id:'third'}]}));
assert.deepEqual(updated[0],initial[0]);
assert.equal(updated[1].nodes.length,2);
assert.deepEqual(readMindmapBoards(packMindmapBoards(updated)),updated);
assert.deepEqual(mindmapImagePaths(cc,mindmapAllNodes(updated)),[ref.slice(8)]);
assert.deepEqual(packMindmapBoards(updated.filter(b=>b.id==='main')).nodes,original.nodes);
assert.throws(()=>packMindmapBoards([...initial,...Array.from({length:MINDMAP_BOARD_LIMIT},(_,i)=>({id:'b'+i,title:'Mapa',nodes:[],links:[]}))]));
assert.throws(()=>packMindmapBoards([...initial,{id:'map-2',title:'Mapa cheio',nodes:Array(201).fill({}),links:[]}]));
assert.throws(()=>packMindmapBoards([...initial,{id:'map-2',title:'Mapa cheio',nodes:[],links:Array(401).fill({})}]));
assert.throws(()=>packMindmapBoards([...initial,{id:'map-2',title:'Mapa cheio',nodes:[{note:'a'.repeat(250001)}],links:[]}]));
must(workspace,/mindmapImagePaths\(campaignId,mindmapAllNodes\(incoming\)\)/,'Limpeza deve preservar imagens de todas as abas');
must(workspace,/activeBoard\.id===MAIN_MINDMAP_ID\)return/,'Mapa principal não pode ser excluído');
must(workspace,/Salvar todos os mapas/,'Um salvamento deve abranger todas as abas');
console.log('Abas do mapa mental: legado, isolamento, limites e persistência OK');
