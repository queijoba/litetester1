import {readFile,writeFile} from 'node:fs/promises';
const file='src/PJLiteApp.jsx';
let app=await readFile(file,'utf8');
if(!app.includes('<SheetOptions data={data}>')){
  const dice=app.indexOf('<DiceTrayButton');
  const first=app.indexOf('<button onClick={()=>setShowHistoryModal(true)}',dice);
  const save=app.indexOf('<button onClick={cloudEditing?saveCloudFromEditor',first);
  const close=app.indexOf('</button>',save)+9;
  if(dice<0||first<dice||save<first||close<=save)throw Error('Menu da ficha: barra original não encontrada');
  const saveButton=app.slice(save,close);
  let actions=app.slice(first,save)
    .replace('title="Histórico local">🕘</button>','title="Histórico local de versões">Histórico de versões</button>')
    .replace('title="Baixar ZIP">ZIP</button>','title="Baixar ZIP" aria-label="Baixar ZIP">ZIP</button>');
  // O botão Salvar também fica na lista: exportadores legados descobrem Copiar, ZIP e Salvar no mesmo contêiner.
  const menu='<SheetOptions data={data}>\n'+
    '<button type="button" onClick={()=>downloadSheetJson(data)} title="Baixar arquivo da ficha em JSON">Baixar JSON</button>\n'+
    actions+'\n'+saveButton+'\n</SheetOptions>\n';
  app=app.slice(0,first)+menu+app.slice(save);
  const title='<span className="font-title font-bold text-lg md:text-xl tracking-wider uppercase">';
  const titlePos=app.lastIndexOf(title,dice);
  if(titlePos>=0)app=app.slice(0,titlePos)+'<SheetSystemIcon data={data}/>'+app.slice(titlePos);
  app="import {SheetOptions,downloadSheetJson,SheetSystemIcon} from './components/SheetOptions.jsx';\n"+app;
  await writeFile(file,app,'utf8');
}
console.log('✓ Menu compacto da ficha: JSON, ZIP, PDF, histórico e ações secundárias.');
