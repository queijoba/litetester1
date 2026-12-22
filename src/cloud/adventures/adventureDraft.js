export const DEMO_ADVENTURE_ID='castelo-demo';
// Titles are references to the user's Dragonbane materials; preparation cards are original and editable.
export const ADVENTURE_OPTIONS=[
 {id:'castelo',title:'Castelo do Cavaleiro Gatuno',reference:'Dragonbane · Livro de Aventuras v1.1'},
 {id:'torre',title:'A Torre Submersa',reference:'Dragonbane · A Torre Submersa v1.1'},
 {id:'fenda',title:'Sozinho em Fenda de Quedafunda',reference:'Dragonbane · Sozinho em Fenda de Quedafunda v1.1'},
 {id:'gloria',title:'Caminho da Glória',reference:'Dragonbane · Caminho da Glória v1.1'},
 {id:'personalizada',title:'Aventura personalizada',reference:''}
];
export const sceneStates=['Pendente','Em andamento','Concluída','Ignorada'];
export function originalAdventure(example=false){
 return {
  title:example?'Castelo do Cavaleiro Gatuno':'Nova aventura', reference:example?'Dragonbane · Livro de Aventuras v1.1 · consulte o capítulo correspondente':'', 
  summary:example?'Modelo de preparação para uma aventura de exploração de castelo. Os cartões e encontros são exemplos originais, não o roteiro oficial. Substitua-os pelas suas anotações de leitura.':'',
  scenes:example?[
   {id:'intro',title:'Preparar a expedição',type:'evento',note:'Defina o objetivo do grupo, suprimentos necessários e o gancho de entrada. Consulte suas anotações no livro.',state:'Pendente',next:['explorar','contato'],sheets:[]},
   {id:'explorar',title:'Exploração',type:'local',note:'Registre os locais visitados, obstáculos e descobertas. Adicione uma cena para cada área importante.',state:'Pendente',next:['contato','desafio'],sheets:[]},
   {id:'contato',title:'Contato e negociação',type:'pessoa',note:'Exemplo: um viajante pode trocar informações por ajuda. Anote o que ele sabe e quais escolhas o grupo tem.',state:'Pendente',next:['desafio','fim'],sheets:['db-viajante']},
   {id:'desafio',title:'Encontro opcional',type:'evento',note:'Exemplo: uma sentinela protege um objeto. Os jogadores podem evitar o encontro, negociar quando possível ou enfrentar o obstáculo.',state:'Pendente',next:['fim'],sheets:['db-sentinela']},
   {id:'fim',title:'Desfecho e consequências',type:'evento',note:'Anote resultados, novos ganchos, recompensas e o que mudou na região.',state:'Pendente',next:[],sheets:[]}
  ]:[],
  locations:'',clues:'',rewards:'',notes:'',sheetIds:example?['db-viajante','db-sentinela']:[]
 };
}
// Keep the original sample key for Castle, so older demo work is not lost.
export const demoAdventureKey=(id,option='castelo')=>'pjlite:demo:adventure:v1:'+id+(option==='castelo'?'':':'+option);
export const adventureSelectionKey=id=>'pjlite:demo:adventure:v1:selection:'+id;
export function readSelection(id,storage){
 try{const chosen=storage.getItem(adventureSelectionKey(id));if(ADVENTURE_OPTIONS.some(a=>a.id===chosen))return chosen}catch{}
 return id===DEMO_ADVENTURE_ID?'castelo':'personalizada';
}
export function readAdventure(id,storage,option='castelo'){
 try{
  const data=JSON.parse(storage.getItem(demoAdventureKey(id,option)));
  if(data&&Array.isArray(data.scenes))return {...data,sheetIds:[...new Set([...(data.sheetIds||[]),...data.scenes.flatMap(s=>s.sheets||[])])]};
 }catch{}
 if(option==='castelo'&&id===DEMO_ADVENTURE_ID)return originalAdventure(true);
 const choice=ADVENTURE_OPTIONS.find(a=>a.id===option)||ADVENTURE_OPTIONS.at(-1);
 const base=originalAdventure(false);
 if(choice.id==='personalizada')return {...base,title:'Nova aventura'};
 const stages=[
  {id:'inicio',title:'Introdução',type:'evento',note:'Registre o gancho, o objetivo e como os personagens começam a aventura.',next:['exploracao']},
  {id:'exploracao',title:'Exploração',type:'local',note:'Adicione os locais, as descobertas e os caminhos disponíveis consultando o material.',next:['encontro','desfecho']},
  {id:'encontro',title:'Encontros',type:'evento',note:'Associe os NPCs, ameaças e outros desafios que pretende usar.',next:['desfecho']},
  {id:'desfecho',title:'Desfecho',type:'evento',note:'Anote as consequências, recompensas e próximos ganchos.',next:[]}
 ].map(s=>({...s,state:'Pendente',sheets:[]}));
 return {...base,title:choice.title,reference:choice.reference,summary:'',scenes:stages};
}
export function adventureSheetIds(data){return [...new Set([...(data.sheetIds||[]),...data.scenes.flatMap(s=>s.sheets||[])])]}

export function newScene(id){return {id,title:'Nova etapa',type:'evento',note:'',state:'Pendente',next:[],sheets:[]}}
export function removeScene(adventure,id){return {...adventure,scenes:adventure.scenes.filter(s=>s.id!==id).map(s=>({...s,next:s.next.filter(n=>n!==id)}))}}
export function adventureBoard(adventure,id){
 const scenes=adventure.scenes;
 const cols=Math.min(3,Math.max(1,Math.ceil(Math.sqrt(scenes.length))));
 const rows=Math.max(1,Math.ceil(scenes.length/cols));
 const ids=new Set(scenes.map(s=>s.id));
 return {id,title:('Roteiro · '+adventure.title).slice(0,80),nodes:scenes.map((s,i)=>({id:s.id,type:s.type,title:s.title.slice(0,160),note:(s.state+'\n'+s.note).slice(0,3000),x:5+(i%cols)*(cols===1?0:60/(cols-1)),y:6+Math.floor(i/cols)*(rows===1?0:74/(rows-1))})),links:scenes.flatMap(s=>[...new Set(s.next)].filter(n=>ids.has(n)&&n!==s.id).map((n,i)=>({id:s.id+'-'+i,from:s.id,to:n})))};
}
