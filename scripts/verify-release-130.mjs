import assert from 'node:assert/strict';import {readFileSync as read} from 'node:fs';import {isLitePath,safeBrowserReturn} from '../src/appRoutes.js';const app=read('src/PJLiteApp.jsx','utf8'),about=read('src/components/ProjectAbout.jsx','utf8');assert.equal(JSON.parse(read('package.json','utf8')).version,'1.5.7-alpha.0');assert(app.includes("versao: '1.5.7v Alpha'")&&app.includes('ProjectAbout supportFirst'));assert(read('index.html','utf8').includes('1.5.7v Alpha'));for(const path of ['/sobre','/apoio','/suporte']){assert(isLitePath(path));assert.equal(safeBrowserReturn(path,'https://pjlite.example'),path);assert(JSON.parse(read('vercel.json','utf8')).rewrites.some(x=>x.source===path));}for(const token of ['Ralseibaiano','inabakaoru','Apoio financeiro / doação','Tester','Copiar mensagem','O envio é concluído por você'])assert(about.includes(token));assert(read('.github/workflows/ci.yml','utf8').includes('PJ Lite 1.5.7v Alpha'));console.log('Release 1.5.7: versão, Sobre, Apoio, contatos, rotas e snapshot OK');

assert(!app.includes("['/apoio','Apoio']"));assert(app.includes("['/sobre','Sobre']"));assert(about.includes('Sobre, suporte e colaboração'));console.log('Menu Sobre unificado; rotas antigas preservadas');

assert(!about.includes('Provedor de materiais autorizados')&&!about.includes('contribuindo com materiais autorizados'));console.log('Opção de provedor removida; suporte e doação preservados');

const log=app.match(/const UPDATE_LOG = \[([\s\S]*?)\n        \];/);assert(log,'Histórico presente');const versions=[...log[1].matchAll(/versao:\s*'(\d+)\.(\d+)\.(\d+)/g)].map(m=>m.slice(1).map(Number));assert.deepEqual(versions[0],[1,5,7]);assert(versions.length>=6);assert(versions.some(v=>v.join('.')==='1.5.5'));for(let i=1;i<versions.length;i++){const a=versions[i-1],b=versions[i];assert((a[0]-b[0]||a[1]-b[1]||a[2]-b[2])>=0,'Log fora de ordem');}assert(app.includes('{UPDATE_LOG[0].versao}:</strong> {UPDATE_LOG[0].resumo || UPDATE_LOG[0].descricao}'));assert(log[1].includes('Cyberpunk RED')&&log[1].includes('quatro abas'));console.log('Sobre e novidades usam a mesma versão e descrição; histórico antigo preservado.');

assert(app.includes("setGuideTab('cyberpunk')")&&app.includes('GUIA DE NIGHT CITY'));assert(!app.includes('Faz a nuvem ficar igual às fichas deste dispositivo'));assert(app.includes('Somente Mesclar da nuvem aplica exclusões registradas'));assert(read('src/systems/cyberpunk/Editor.jsx','utf8').includes('1.5.7v ALPHA'));console.log('Guia Cyberpunk e sincronização atualizados.');

for(const term of ['id="atualizacoes"','UPDATE_LOG.map','Campanhas & Mestre','Grupos & Fórum',"guideTab === 'victory'","guideTab === 'comunidade'",'Adicionar às minhas fichas','Gerenciar links de fichas','Escudo do Mestre','Ícones e tokens de ameaças']) assert(app.includes(term),'Guia 1.5.7: '+term);assert(log[1].includes("versao: '1.4.4v Alpha'"));assert.equal(JSON.parse(read('package-lock.json','utf8')).version,'1.5.7-alpha.0');console.log('✓ 1.5.7: histórico completo, guia de compartilhamento, campanhas e comunidade.');

assert(log[1].includes("versao: '1.4.9v Alpha'"));
for(const text of [app,about])assert(text.includes('https://t.me/pjlite')&&!text.includes('t.me/boost/Baianoviado'));
assert(isLitePath('/biblioteca'));
assert(JSON.parse(read('vercel.json','utf8')).rewrites.some(x=>x.source==='/biblioteca'));
assert(app.includes('<VirtualLibrary/>')&&app.includes('data.atributos:undefined}/>'));
const tray=read('src/components/diceTray/DiceTrayButton.jsx','utf8');
assert(tray.includes('<TrayArt theme={theme}')&&tray.includes('<FabulaCheckControls')&&!tray.includes('FabulaTrayArt'));
console.log('✓ 1.5.7: Biblioteca virtual, Telegram oficial e bandeja clássica de Fábula.');
