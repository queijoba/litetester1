// A escolha pertence à ficha, não ao tema global nem às regras.
export const ORDEM_SHEET_THEMES=[
 {id:'dossie',name:'Dossiê Ordo Realitas'},
 {id:'hexatombe',name:'Hexatombe'}
];
export const normalizeOrdemTheme=v=>ORDEM_SHEET_THEMES.some(t=>t.id===v)?v:'dossie';
export const hexatombePowerSummary=data=>['habilidades','poderesParanormais','rituais'].flatMap(key=>Array.isArray(data?.[key])?data[key]:[]).filter(x=>x&&String(x.nome||'').trim()).slice(0,3).map(x=>({nome:String(x.nome),custo:String(x.custo??''),desc:String(x.desc||'')}));
