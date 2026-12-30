import {readFile,writeFile} from 'node:fs/promises';
const file='src/PJLiteApp.jsx';let app=await readFile(file,'utf8');
const replace=(before,after)=>{if(!app.includes(before))throw Error('Biblioteca / consulta: não encontrou '+before);app=app.replace(before,after)};
if(!app.includes('<VirtualLibrary/>')){
 app="import VirtualLibrary from './components/VirtualLibrary.jsx';\nimport SheetQuickAid from './components/SheetQuickAid.jsx';\n"+app;
 replace("const onAbout=['/sobre','/apoio','/suporte'].includes(litePath.replace(/\\/+$/,''));","const onAbout=['/sobre','/apoio','/suporte'].includes(litePath.replace(/\\/+$/,''));\nconst onLibrary=litePath.split('?')[0].replace(/\\/+$/,'')==='/biblioteca';");
 replace("['/grupos','Grupos']","['/grupos','Grupos'],['/biblioteca','Biblioteca']");
 replace('hidden={!!campaignTab||onAccount||onAbout||!!sharedToken}','hidden={!!campaignTab||onAccount||onAbout||onLibrary||!!sharedToken}');
 replace('{campaignTab&&!onAccount&&<JornadasHub','{onLibrary&&!onAccount&&<VirtualLibrary/>}\n{campaignTab&&!onAccount&&<JornadasHub');
 replace('system={data.system} ordemTheme={data.ordemTheme}/>','system={data.system} ordemTheme={data.ordemTheme} attributes={data.system===\'fabula\'&&data.type===\'pc\'?data.atributos:undefined} fabulaTheme={data.fabulaTheme} fabulaDiceStyle={data.fabulaDiceStyle} onFabulaDiceStyleChange={value=>updateField(\'fabulaDiceStyle\',value)}/>');
 replace("{data?.type === 'pc' && (()=>{","<SheetQuickAid key={'aid-'+(data.id||data.system)} data={data}/>\n{data?.type === 'pc' && (()=>{");
 await writeFile(file,app);
}
const route='src/appRoutes.js';let routes=await readFile(route,'utf8');if(!routes.includes("'/biblioteca'")){routes=routes.replace("'/fichas','/ameacas'","'/fichas','/ameacas','/biblioteca'");if(!routes.includes("'/biblioteca'"))throw Error('Rota biblioteca não encontrada');await writeFile(route,routes);}
console.log('✓ Biblioteca virtual, consulta rápida por sistema e atributos atuais na bandeja.');
