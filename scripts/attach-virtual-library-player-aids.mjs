import {readFile,writeFile} from 'node:fs/promises';
const file='src/PJLiteApp.jsx';let app=await readFile(file,'utf8');
const replace=(before,after)=>{if(!app.includes(before))throw Error('Biblioteca / consulta: não encontrou '+before);app=app.replace(before,after)};
if(!app.includes('<VirtualLibrary/>')){
 app="import VirtualLibrary from './components/VirtualLibrary.jsx';\nimport SheetQuickAid from './components/SheetQuickAid.jsx';\n"+app;
 replace("const onAbout=['/sobre','/apoio','/suporte'].includes(litePath.replace(/\\/+$/,''));","const onAbout=['/sobre','/apoio','/suporte'].includes(litePath.replace(/\\/+$/,''));\nconst onLibrary=litePath.split('?')[0].replace(/\\/+$/,'')==='/biblioteca';");
 replace("['/grupos','Grupos']","['/grupos','Grupos'],['/biblioteca','Biblioteca']");
 replace('hidden={!!campaignTab||onAccount||onAbout||!!sharedToken}','hidden={!!campaignTab||onAccount||onAbout||onLibrary||!!sharedToken}');
 replace('{campaignTab&&!onAccount&&<JornadasHub','{onLibrary&&!onAccount&&<VirtualLibrary/>}\n{campaignTab&&!onAccount&&<JornadasHub');
 replace('system={data.system} ordemTheme={data.ordemTheme}/>','system={data.system} ordemTheme={data.ordemTheme} attributes={data.system===\'fabula\'&&data.type===\'pc\'?data.atributos:undefined}/>');
 replace("{data?.type === 'pc' && (()=>{","<SheetQuickAid key={'aid-'+(data.id||data.system)} data={data}/>\n{data?.type === 'pc' && (()=>{");
 await writeFile(file,app);
}
const route='src/appRoutes.js';let routes=await readFile(route,'utf8');if(!routes.includes("'/biblioteca'")){routes=routes.replace("'/fichas','/ameacas'","'/fichas','/ameacas','/biblioteca'");if(!routes.includes("'/biblioteca'"))throw Error('Rota biblioteca não encontrada');await writeFile(route,routes);}
console.log('✓ Biblioteca virtual, consulta rápida por sistema e atributos atuais na bandeja.');

// Keep the same labelled book button in every sheet after all legacy editors
// have been assembled; do not change the card/PNG or any modal's mechanism.
let ready=await readFile(file,'utf8');
const book='<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true"><path d="M12 6C9 4 6 4 2 4.5v14C6 18 9 18 12 20c3-2 6-2 10-1.5v-14C18 4 15 4 12 6Zm0 0v14M5 9l4 .5M5 12.5l4 .5M15 9.5l4-.5M15 13l4-.5"/></svg><span>Biblioteca</span>';
const toolbarStart=ready.indexOf('className="lite-editor-actions');
const toolbarEnd=ready.indexOf('<DiceTrayButton',toolbarStart);
if(toolbarStart<0||toolbarEnd<toolbarStart)throw Error('Barra da ficha não localizada');
const toolbar=ready.slice(toolbarStart,toolbarEnd);
const labeled=toolbar.replace(/>📚<\/button>/g,'>'+book+'</button>');
if(labeled!==toolbar){ready=ready.slice(0,toolbarStart)+labeled+ready.slice(toolbarEnd);await writeFile(file,ready);}
console.log('✓ Biblioteca identificada por texto e ícone em todas as barras disponíveis.');

// Attach theme to the complete shell only after the legacy cloud and toolbar
// transforms have consumed their existing anchors.
let finalApp=await readFile(file,'utf8');
const shellAnchor='<div style={getWindowStyle()} className={`${isRotaZero ?';
const themedShell='<div data-dnd-theme={isDnd&&data.type===\'pc\'?normalizeDndTheme(data.dndTheme):undefined} style={getWindowStyle()} className={`${isRotaZero ?';
if(!finalApp.includes(themedShell)){
 if(!finalApp.includes(shellAnchor))throw Error('D&D: shell do editor não localizado');
 finalApp=finalApp.replace(shellAnchor,themedShell);
 await writeFile(file,finalApp);
}
console.log('✓ D&D: modelo aplicado à barra, consulta e ficha completa.');
