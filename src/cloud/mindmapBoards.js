export const MAIN_MINDMAP_ID='main';
export const MINDMAP_BOARD_LIMIT=12;
export const MINDMAP_DEFAULT_TITLE='Mapa principal';
export const mindmapBoardTitle=(title,fallback='Sem título')=>String(title??'').trim().slice(0,80)||fallback;

export function readMindmapBoards(row={}){
 const main={id:MAIN_MINDMAP_ID,title:mindmapBoardTitle(row.main_title,MINDMAP_DEFAULT_TITLE),nodes:row.nodes??[],links:row.links??[]};
 const extras=row.boards??[];
 if(!Array.isArray(extras))throw new Error('Não foi possível ler as abas do mapa mental.');
 const boards=[main,...extras];
 if(boards.length>MINDMAP_BOARD_LIMIT||new Set(boards.map(b=>b?.id)).size!==boards.length||
  boards.some(b=>!b||typeof b.id!=='string'||!b.id||typeof b.title!=='string'||!Array.isArray(b.nodes)||!Array.isArray(b.links)))
  throw new Error('Não foi possível ler as abas do mapa mental.');
 return boards;
}
export function updateMindmapBoard(boards,id,change){
 return boards.map(b=>b.id===id?change(b):b);
}
export function mindmapAllNodes(boards){return boards.flatMap(b=>b.nodes)}
export function packMindmapBoards(boards){
 if(!Array.isArray(boards)||!boards.length||boards.length>MINDMAP_BOARD_LIMIT||boards[0]?.id!==MAIN_MINDMAP_ID||
  new Set(boards.map(b=>b?.id)).size!==boards.length)throw new Error('O mapa mental aceita até 12 abas.');
 const packed=boards.map(b=>{
  if(!b||!Array.isArray(b.nodes)||b.nodes.length>200||!Array.isArray(b.links)||b.links.length>400||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(b.id??''))throw new Error('Cada aba aceita até 200 cartões e 400 ligações.');
  const title=mindmapBoardTitle(b.title,b.id===MAIN_MINDMAP_ID?MINDMAP_DEFAULT_TITLE:'Sem título');
  if(new TextEncoder().encode(JSON.stringify(b.nodes)+JSON.stringify(b.links)).length>250000)
   throw new Error('A aba "'+title+'" atingiu o limite de texto e links. Reduza as anotações ou referências.');
  return {id:b.id,title,nodes:b.nodes,links:b.links};
 });
 const [main,...extras]=packed;
 if(new TextEncoder().encode(JSON.stringify(extras)).length>2750000)throw new Error('O conjunto de abas atingiu o limite de armazenamento.');
 return {nodes:main.nodes,links:main.links,main_title:main.title,boards:extras};
}
