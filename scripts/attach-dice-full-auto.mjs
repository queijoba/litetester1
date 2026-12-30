import {readFile,writeFile} from 'node:fs/promises';
const path='src/PJLiteApp.jsx';let app=await readFile(path,'utf8');
if(!app.includes('<DiceAutoProvider ')){
 const start='<div style={getWindowStyle()} className={';
 const a=app.lastIndexOf(start),end='</div></React.Fragment>';
 const b=app.lastIndexOf(end);
 if(a<0||b<a)throw Error('Full Auto: raiz de editor não encontrada');
 app=app.slice(0,b)+'</div></DiceAutoProvider></React.Fragment>'+app.slice(b+end.length);
 app=app.slice(0,a)+"<DiceAutoProvider key={data.id||data.system||'sheet'} sheetId={data.id} system={data.system}>"+app.slice(a);
 app="import {DiceAutoProvider} from './components/diceTray/FullAuto.jsx';\n"+app;
 await writeFile(path,app,'utf8');
}
console.log('✓ Full Auto: contexto ligado após preparar todos os editores.');
