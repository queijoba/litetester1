// Prévia PJLite. Exemplos selecionados do Livro de Regras v1.1, pp. 28, 73–74.
// Modelos de exploração são editáveis; não são uma reprodução do catálogo comercial.
export const DB_ITEM_TYPES=['Arma','Escudo','Armadura','Elmo','Munição','Consumível','Ferramenta','Equipamento','Tesouro','Relíquia'];
const weapons=[
 ['Adaga','1M','FOR','D8','9','1 PO','Cortante, perfurante, sutil, arremesso'],
 ['Espada curta','1M','2','D10','12','8 PO','Cortante, perfurante'],
 ['Espada larga','1M','2','2D6','15','12 PO','Cortante, perfurante'],
 ['Cajado','2M','2','D8','9','2 PP','Contundente, derrubada'],
 ['Machadinha','1M','FOR','2D6','9','2 PO','Cortante, derrubada, arremesso'],
 ['Escudo pequeno','1M','2','D8','15','4 PO','Contundente'],
 ['Escudo grande','1M','2','D8','18','12 PO','Contundente']
];
export const DB_ITEM_CATALOG=[
 ...weapons.map(([nome,empunhadura,alcance,dano,durabilidade,preco,tracos],i)=>({id:'db-w-'+i,nome,tipo:nome.startsWith('Escudo')?'Escudo':'Arma',empunhadura,alcance,dano,durabilidade,preco,tracos,peso:1,fonte:'Livro de Regras v1.1 • p. 74'})),
 ...[['Couro','1','2 PO',''],['Couro rebitado','2','10 PO','Revés em Furtividade'],['Cota de malha','4','50 PO','Revés em Evasão e Furtividade'],['Elmo aberto','+1','12 PO','Revés em Percepção']].map(([nome,valor,preco,reves],i)=>({id:'db-a-'+i,nome,tipo:i===3?'Elmo':'Armadura',valor,preco,reves,peso:1,fonte:'Livro de Regras v1.1 • p. 73; confirme carga quando guardado'})),
 ...[['Aljava','Munição',1,'Munição de arco; cada aljava ocupa um item.'],['Tocha','Consumível',1,'Fonte de iluminação.'],['Lanterna','Equipamento',1,'Fonte de iluminação recarregável.'],['Corda','Equipamento',1,'Modelo para exploração.'],['Kit de reparos','Ferramenta',1,'Modelo para manutenção.'],['Gema pequena','Tesouro',0,'Modelo de item minúsculo.'],['Relíquia misteriosa','Relíquia',1,'Modelo original; defina efeito e condições.'],['Óleo de lâmpada','Consumível',1,'Modelo de suprimento.']].map(([nome,tipo,peso,descricao],i)=>({id:'db-e-'+i,nome,tipo,peso,descricao,fonte:i<3?'Livro de Regras v1.1 • p. 28':'Modelo editável PJLite'}))
];
const list=x=>Array.isArray(x)?x:[];
const qty=x=>Math.max(1,Math.min(999,Math.floor(Number(x)||1)));
const weight=x=>Math.max(0,Number.isFinite(Number(x))?Number(x):1);
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
export const normalizeDbItem=x=>({...x,nome:String(x?.nome||''),tipo:DB_ITEM_TYPES.includes(x?.tipo)?x.tipo:'Equipamento',quantidade:qty(x?.quantidade),peso:weight(x?.peso??1),descricao:String(x?.descricao||''),modificacoes:list(x?.modificacoes).map(m=>({...m}))});
export const createDbItem=x=>normalizeDbItem({...x,id:uid(),catalogId:x?.id||'',quantidade:1});
export function addDbInventory(data,item){
 const row=createDbItem(item);if(!row.nome.trim())return data;
 return {...data,dragonbaneInventory:[...list(data.dragonbaneInventory),row]};
}
export const equipmentCount=data=>list(data.armas).filter(x=>String(x?.nome||'').trim()).length;
export function equipDbInventory(data,index){
 const items=list(data.dragonbaneInventory),item=items[index];if(!item||!String(item.nome||'').trim())return {data,error:'Item inválido.'};
 const row=normalizeDbItem(item),isWeapon=['Arma','Escudo'].includes(row.tipo),slot=row.tipo==='Armadura'?'armadura':row.tipo==='Elmo'?'elmo':null;
 if(!isWeapon&&!slot)return {data,error:'Este item não tem espaço de equipamento.'};
 if(isWeapon&&equipmentCount(data)>=3)return {data,error:'Já existem três armas à mão. Guarde uma primeiro.'};
 if(slot&&String(data.defesa?.[slot]?.nome||'').trim())return {data,error:'Espaço ocupado. Guarde o equipamento atual primeiro.'};
 const unit={...row,quantidade:1},remaining=items.flatMap((x,i)=>i!==index?[x]:row.quantidade>1?[{...x,quantidade:row.quantidade-1}]:[]);
 let next={...data,dragonbaneInventory:remaining};
 if(isWeapon)next.armas=[...list(data.armas),{...unit,empunhadura:row.empunhadura||'',alcance:row.alcance||'',dano:row.dano||'',tracos:row.tracos||''}];
 else next.defesa={...data.defesa,[slot]:{...unit,valor:row.valor||'',reves:row.reves||''}};
 return {data:next,error:''};
}
export function stashDbEquipment(data,kind,index=0){
 const isWeapon=kind==='arma',row=isWeapon?list(data.armas)[index]:data.defesa?.[kind];
 if(!row||!String(row.nome||'').trim()||(!isWeapon&&!['armadura','elmo'].includes(kind)))return data;
 const item=normalizeDbItem({...row,id:uid(),tipo:isWeapon?(row.tipo==='Escudo'?'Escudo':'Arma'):kind==='armadura'?'Armadura':'Elmo',quantidade:1,peso:row.peso??1});
 let next={...data,dragonbaneInventory:[...list(data.dragonbaneInventory),item]};
 if(isWeapon)next.armas=list(data.armas).filter((_,i)=>i!==index);
 else next.defesa={...data.defesa,[kind]:{nome:'',valor:'',reves:''}};
 return next;
}
export function consumeDbItem(data,index){
 const rows=list(data.dragonbaneInventory),row=rows[index];if(!row||row.tipo!=='Consumível')return data;
 const count=Math.max(0,Math.floor(Number(row.quantidade)||0));if(!count)return data;
 return {...data,dragonbaneInventory:rows.flatMap((x,i)=>i!==index?[x]:count===1?[]:[{...x,quantidade:count-1}])};
}
