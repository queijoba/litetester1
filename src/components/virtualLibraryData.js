import {ARTIFICER_PROFILES} from '../systems/dnd5e/artificerReference.js';
const list=(items,tipo,fonte)=>items.map(x=>({...x,tipo:x.tipo||tipo,fonte:x.fonte||fonte}));
// Livro de Regras Dragonbane v1.1, pp. 14–23. Os nomes anteriores continuam pesquisáveis.
const professions=[
 ['Artesão','FOR','Escolha uma especialização de mestre em carpintaria, curtimento ou ferraria.'],
 ['Bardo','CAR','Habilidade inicial de Músico.'],
 ['Caçador','AGL','Habilidade inicial de Companheiro.'],
 ['Cavaleiro','FOR','Habilidade inicial de Guardião.'],
 ['Comerciante','CAR','Habilidade inicial de Caçador de Tesouros.','Mercador'],
 ['Estudioso','INT','Habilidade inicial de Intuição.','Erudito'],
 ['Guerreiro','FOR','Habilidade inicial de Veterano.'],
 ['Ladrão','AGL','Habilidade inicial de Apunhalar pelas Costas.','Ladino'],
 ['Mago','VON','Começa com magia em lugar de uma habilidade heroica. As perícias dependem da escola escolhida.'],
 ['Marinheiro','AGL','Habilidade inicial de Pernas do Mar.']
].map(([nome,key,desc,alias],i)=>({nome,alias,desc,atributoChave:key,pagina:String(i+14)}));
export const LIBRARY_SYSTEMS=[['ordemParanormal','Ordem Paranormal'],['dnd5e','D&D 2024'],['fabula','Fábula Última'],['skyfall','Skyfall'],['dragonbane','Dragonbane'],['3det','3DeT Victory'],['somdas6','O Som das Seis'],['rotaZero','Rota Zero'],['cyberpunkRed','Cyberpunk RED']];
export const LIBRARY_MENU=LIBRARY_SYSTEMS.filter(([id])=>id!=='rotaZero');
export const VICTORY_LIBRARIES=LIBRARY_SYSTEMS.filter(([id])=>id==='3det'||id==='rotaZero');
export const LIBRARY_ICONS={
 ordemParanormal:'ordo-realitas.webp',dnd5e:'dnd5e.webp',fabula:'fabula.webp',
 skyfall:'skyfall.png',dragonbane:'dragonbane.webp','3det':'victory.png',
 somdas6:'som6.webp',rotaZero:'rota-zero.svg',cyberpunkRed:'cyberpunk-red.svg'
};
export async function loadSystemLibrary(system){
 switch(system){
 case 'ordemParanormal':{
  const [{ORDEM_LIBRARY_CATALOG},{ORDEM_CLASSES,SURVIVOR_STAGE_GUIDE,CLASSIC_NEX},{progressBenefit}]=await Promise.all([
   import('../systems/ordemParanormal/libraryCatalog.js'),import('../systems/ordemParanormal/progression.js'),import('../systems/ordemParanormal/advancementGuide.js')
  ]);
  const classes=ORDEM_CLASSES.map(nome=>{
   const base={nome,tipo:'classe',fonte:'Livro Básico v1.3'};
   if(nome==='Mundano')return {...base,desc:'Personagem de NEX 0%. Consulte a criação de mundanos. Na passagem para agente, a escolha da classe é manual.'};
   if(nome==='Sobrevivente')return {...base,fonte:'Sobrevivendo ao Horror',pagina:'30–32',desc:'NEX 0%. A evolução é dividida em cinco estágios.',marcos:SURVIVOR_STAGE_GUIDE.map(x=>[x.stage+'º estágio',x.name+' — '+x.note])};
   const start=progressBenefit({bio:{classe:nome}},{nex:5});
   return {...base,desc:'NEX 5% · '+start.title+'\n'+start.notes.join('\n'),marcos:CLASSIC_NEX.slice(1).map(nex=>['NEX '+nex+'%',progressBenefit({bio:{classe:nome}},{nex}).title])};
  });
  return [...classes,...ORDEM_LIBRARY_CATALOG.map(x=>x.tipo!=='trilha'||!x.progressao?x:{...x,marcos:x.progressao.map(m=>[m.estagio?m.estagio+'º estágio':'NEX '+m.nex+'%',[m.nome,m.desc].filter(Boolean).join(' — ')])})];
 }
 case 'dnd5e':{const [{DND_AVAILABLE_CLASSES},{getDndLibraryEntries},{default:profiles}]=await Promise.all([import('../systems/dnd5e/classPanels.js'),import('./dndLibraryFilters.js'),import('../systems/dnd5e/phb2024-subclass-profiles.js')]);
 const classLabel=id=>DND_AVAILABLE_CLASSES.find(c=>c.id===id)?.label||id;
 return [...DND_AVAILABLE_CLASSES.flatMap(c=>[{nome:c.label,tipo:'classe',desc:c.summary,fonte:c.fonte||'D&D 2024',paginaLivro:c.paginaLivro,classe:c.label},...c.subclasses.map(n=>({fonte:'D&D 2024',...[...profiles,...ARTIFICER_PROFILES].find(p=>p.classId===c.id&&p.subclasse===n),nome:n,tipo:'subclasse',classe:c.label}))]),...['classe','subclasse','magias','especies','talentos','antecedentes'].flatMap(tab=>getDndLibraryEntries({tab,allClasses:true}).map(({name,entry})=>({...entry,classes:entry.classes?.map(classLabel),nome:entry.nome||name,tipo:tab==='classe'?'característica':tab==='subclasse'?'habilidade de subclasse':tab,classe:entry.classe||DND_AVAILABLE_CLASSES.find(c=>c.id===entry.classId)?.label,fonte:entry.fonte||'D&D 2024'})))];}
 case 'fabula':return (await import('../systems/fabulaUltima/libraryCatalog.js')).FABULA_LIBRARY_CATALOG;
 case 'skyfall':{
  const [{SKYFALL_LIBRARY_CATALOG},{SKY_FEATURES}]=await Promise.all([import('../systems/skyfall/libraryCatalog.js'),import('./playerProgression.js')]);
  return SKYFALL_LIBRARY_CATALOG.map(x=>x.tipo==='classe'?{...x,marcos:SKY_FEATURES[x.nome]?.map((text,i)=>['Nível '+(i+1),text])}:x);
 }
 case 'dragonbane':{const [d,{DRAGONBANE_LIBRARY,DRAGONBANE_ANCESTRIES}]=await Promise.all([import('../systems/dragonbane/libraryCatalog.js'),import('../systems/dragonbane/abilities.js')]);const ancestry=Object.fromEntries(DRAGONBANE_ANCESTRIES);return [...list(professions,'profissão',d.DRAGONBANE_BOOK),...DRAGONBANE_LIBRARY.map(x=>x.tipo==='inata'?{...x,requisito:ancestry[x.ancestralidade]||x.requisito}:x)];}
 case 'somdas6':case '3det':return (await import('./otherSystemLibraryCatalog.js')).SYSTEM_LIBRARIES[system].entries;
 case 'rotaZero':{const d=await import('../systems/rotaZero/data.js'),f='Rota Zero v0.5';return [...list(d.RZ_KITS.map(x=>({...x,desc:'Equipamento: '+x.item,pericias:x.skills.map(k=>d.RZ_SKILLS.find(([id])=>id===k)?.[1]||k),vantagens:x.advantages.map(k=>d.RZ_ADVANTAGES.find(a=>a.id===k)?.nome||k)})),'kit',f),...d.RZ_ADVANTAGES.map(x=>({...x,tipo:'vantagem',desc:x.efeito,fonte:f})),...list(d.RZ_DEFECTS.map(x=>({...x,desc:x.efeito})),'defeito',f),...d.RZ_SKILLS.map(([id,nome,desc])=>({id,nome,desc,tipo:'perícia',fonte:f}))];}
 case 'cyberpunkRed':{const [{CPR_ROLES,CPR_SKILLS},{catalog}]=await Promise.all([import('../systems/cyberpunk/model.js'),import('../systems/cyberpunk/catalog.js')]);return [...CPR_ROLES.flatMap(([nome,desc])=>[{nome,tipo:'papel',desc,fonte:'Cyberpunk RED'},{nome:desc,classe:nome,tipo:'habilidade de papel',desc:'Habilidade do papel '+nome+'. Consulte os efeitos por grau no livro básico.',fonte:'Cyberpunk RED'}]),...CPR_SKILLS.map(x=>({nome:x[0],desc:'Atributo: '+x[1],tipo:'perícia',fonte:'Cyberpunk RED'})),...catalog.map(x=>({...x,nome:x.name,tipo:x.category,desc:x.notes,pagina:x.page,fonte:'Cyberpunk RED'}))];}
 default:return [];
 }
}

