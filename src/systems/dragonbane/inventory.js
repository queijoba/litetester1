// Amostra de equipamento: dados mecânicos do Livro de Regras v1.1, pp. 28, 73–79; descrições resumidas em linguagem própria.
import {DB_EXTRA_ITEMS} from './inventoryExtra.js';
export const DB_ITEM_TYPES=['Arma','Escudo','Armadura','Elmo','Munição','Consumível','Ferramenta','Equipamento','Tesouro','Relíquia'];
const source=page=>'Livro de Regras v1.1 • p. '+page;
const weapons=[
 ['Adaga','1M','—','FOR','D8','9','1 PO','Comum','Cortante, perfurante, sutil, arremesso','Lâmina pequena, própria para ataques precisos e arremessos.'],
 ['Espada curta','1M','7','2','D10','12','8 PO','Comum','Cortante, perfurante','Espada de uma mão para golpes de corte ou estocadas.'],
 ['Espada larga','1M','10','2','2D6','15','12 PO','Comum','Cortante, perfurante','Lâmina robusta para combate próximo.'],
 ['Cajado','2M','7','2','D8','9','2 PP','Comum','Contundente, derrubada','Bastão longo de duas mãos, útil para derrubar adversários.'],
 ['Machadinha','1M','7','FOR','2D6','9','2 PO','Comum','Cortante, derrubada, arremesso','Machado compacto que também serve como arma de arremesso.'],
 ['Escudo pequeno','1M','7','2','D8','15','4 PO','Comum','Contundente','Escudo para aparar e golpear; conta como arma à mão.'],
 ['Escudo grande','1M','13','2','D8','18','12 PO','Comum','Contundente','Escudo robusto; exige mais FOR e ocupa um espaço de arma à mão.'],
 ['Arco curto','2M','7','30','D10','3','25 PO','Comum','Perfurante; requer aljava','Arma de disparo de duas mãos; precisa de uma aljava.'],
 ['Arco longo','2M','13','100','D12','6','50 PO','Incomum','Perfurante; requer aljava','Arco de maior alcance, com requisito de FOR elevado.']
];
const armor=[
 ['Couro','1','2 PO','Comum','Sem revés específico','Proteção leve de couro.'],
 ['Couro rebitado','2','10 PO','Incomum','Revés em Furtividade','Couro reforçado; atrapalha movimentos furtivos.'],
 ['Cota de malha','4','50 PO','Incomum','Revés em Evasão e Furtividade','Proteção de anéis metálicos; restringe esquivas e discrição.'],
 ['Elmo aberto','+1','12 PO','Incomum','Revés em Percepção','Proteção adicional para a cabeça; limita a percepção.'],
 ['Armadura de placas','6','500 PO','Rara','Revés em Acrobatismo, Evasão e Furtividade','Armadura rígida de proteção elevada.'],
 ['Elmo grande','+2','100 PO','Raro','Revés em Percepção e ataques à distância','Elmo fechado que limita a visão.']
];
const misc=[
 ['Aljava de flechas com ponta de ferro','Munição',1,'2 PO','Comum','Permite usar arcos e bestas; uma aljava representa a reserva de flechas.','76'],
 ['Tocha','Consumível',1,'5 PC','Comum','Luz em raio de 10 m. Dura até um período; D6 após cada entretempo ou ataque com a tocha: 1 apaga a chama.','78'],
 ['Lanterna','Equipamento',1,'10 PO','Comum','Luz em raio de 10 m por até um período. D8 após cada entretempo: 1 exige óleo e reacender com uma ação.','78'],
 ['Corda de cânhamo (10 m)','Equipamento',1,'1 PO','Comum','Se presa a um apoio, concede dádiva em Acrobatismo para escalada.','76'],
 ['Kit de reparos','Ferramenta',1,'','Modelo','Modelo autoral; defina ferramentas e usos de Manufatura.',''],
 ['Gema pequena','Tesouro',0,'','Modelo','Exemplo autoral de tesouro minúsculo; preço depende da avaliação.',''],
 ['Relíquia misteriosa','Relíquia',1,'','Modelo','Exemplo autoral: registre a origem, ativação, efeito e riscos.',''],
 ['Óleo de lâmpada','Consumível',1,'3 PP','Comum','Frasco com 10 doses; cada dose abastece uma fonte de luz por até um período. Consumir uma unidade remove o frasco inteiro; registre doses nas notas.','78'],
 ['Aljava de flechas com ponta de madeira','Munição',1,'5 PP','Comum','Permite disparar arcos e bestas; a proteção da armadura do alvo vale o dobro.','76'],
 ['Corda de seda (10 m)','Equipamento',0,'10 PO','Incomum','Item minúsculo; dádiva em Acrobatismo para escalada quando fixada.','76'],
 ['Pederneira e isqueiro','Ferramenta',0,'5 PP','Comum','Permite acender fontes de luz e fogueiras.','78'],
 ['Poção de cura (dose)','Consumível',1,'50 PO','Raro','Recupera 2D6 PV imediatamente; a ficha não rola nem aplica a cura automaticamente.','79'],
 ['Ferramentas de ferraria','Ferramenta',1,'20 PO','Incomum','Equipamento para testes de Manufatura ligados à ferraria.','78'],
 ['Mapa','Equipamento',0,'5 PO','Incomum','Evita revés em Sobrevivência ao guiar uma jornada.','77']
];
export const DB_ITEM_CATALOG=[
 ...weapons.map(([nome,empunhadura,forMin,alcance,dano,durabilidade,preco,disponibilidade,tracos,descricao],i)=>({id:'db-w-'+i,nome,tipo:nome.startsWith('Escudo')?'Escudo':'Arma',empunhadura,forMin,alcance,dano,durabilidade,preco,disponibilidade,tracos,descricao,efeito:tracos,peso:1,fonte:source(i>=7?75:74)})),
 ...armor.map(([nome,valor,preco,disponibilidade,reves,descricao],i)=>({id:'db-a-'+i,nome,tipo:nome.startsWith('Elmo')?'Elmo':'Armadura',valor,preco,disponibilidade,reves,descricao,efeito:'Proteção '+valor+'. '+reves,peso:1,fonte:source(73)+' • carga ao guardar: padrão editável'})),
 ...misc.map(([nome,tipo,peso,preco,disponibilidade,descricao,page],i)=>({id:'db-e-'+i,nome,tipo,peso,preco,disponibilidade,descricao,efeito:descricao,fonte:page?source(page):'Modelo original PJLite'}))
];
DB_ITEM_CATALOG.push(...DB_EXTRA_ITEMS,{id:'db-backpack',nome:'Mochila',tipo:'Equipamento',peso:0,preco:'3 PO',disponibilidade:'Comum',descricao:'Recipiente para transporte pessoal.',efeito:'+2 capacidade; apenas uma mochila em uso.',fonte:'Livro de Regras v1.1 • pp. 28, 79',destino:'mochila'},{id:'db-rations',nome:'Ração de campo',tipo:'Consumível',peso:.25,preco:'1 PP',disponibilidade:'Comum',descricao:'Alimento para um dia de viagem.',efeito:'Uma ração diária evita fome; quatro rações equivalem a uma carga.',fonte:'Livro de Regras v1.1 • pp. 28, 77',destino:'racoes'});
const list=x=>Array.isArray(x)?x:[];
const qty=x=>Math.max(1,Math.min(999,Math.floor(Number(x)||1)));
const weight=x=>Math.max(0,Number.isFinite(Number(x))?Number(x):1);
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
export const normalizeDbItem=x=>({...x,nome:String(x?.nome||''),tipo:DB_ITEM_TYPES.includes(x?.tipo)?x.tipo:'Equipamento',quantidade:qty(x?.quantidade),peso:weight(x?.peso??1),descricao:String(x?.descricao||''),modificacoes:list(x?.modificacoes).map(m=>({...m}))});
export const createDbItem=x=>normalizeDbItem({...x,id:uid(),catalogId:x?.id||'',quantidade:qty(x?.quantidade)});
export function addDbInventory(data,item){
 const row=createDbItem(item);if(!row.nome.trim())return data;
 if(item.destino==='racoes')return {...data,dragonbaneRations:Math.max(0,Number(data.dragonbaneRations)||0)+row.quantidade};
 if(item.destino==='mochila')return {...data,dragonbaneBackpack:true,...(data.status?.manterDerivados?{}:{derivados:{...data.derivados,limiteSobrecarga:Math.ceil(Math.max(0,Number(data.atributos?.for?.valor)||0)/2)+Math.max(0,Math.min(99,Math.floor(Number(data.dragonbaneBackpackBonus??2)||0)))}})};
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
