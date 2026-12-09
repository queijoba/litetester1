export const regions=[
 ['neural','Conexão neural','Neuralware',150,39],['audio','Ciberáudio','Cyberaudio',194,65],['eye-r','Ciberolho direito','Cyberoptics',133,69],['eye-l','Ciberolho esquerdo','Cyberoptics',167,69],['arm-r','Ciberbraço direito','Cyberlimbs',87,167],['arm-l','Ciberbraço esquerdo','Cyberlimbs',213,167],['leg-r','Ciberperna direita','Cyberlimbs',125,302],['leg-l','Ciberperna esquerda','Cyberlimbs',175,302],['internal','Cyberware interno','Internal Cyberware',150,154],['external','Cyberware externo','External Cyberware',150,211],['fashion','Fashionware','Fashionware',93,112],['borg','Borgware','Borgware',207,112]];
export const regionById=id=>regions.find(r=>r[0]===id);
export function eligibleRegions(item){
 if(!item)return regions;
 const category=item.category||item.slot;
 return regions.filter(r=>r[2]===category&&(category!=='Cyberlimbs'||(!(item.limb||['arm','leg'].includes(item.id))||r[0].startsWith((item.limb||item.id)+'-'))));
}
export function regionOptions(row,item){const options=eligibleRegions(item||row);return options.length?options:regions}
export function regionRows(rows,region){return (rows||[]).filter(r=>r.region===region)}
export function regionSummary(rows,region,find){
 const entries=regionRows(rows,region).filter(x=>x.installed===true);
 const base=entries.find(x=>find(x.catalogId)?.slots);
 const capacity=base?find(base.catalogId).slots:null;
 const used=entries.filter(x=>find(x.catalogId)?.requiresId===base?.catalogId&&base).length;
 return {installed:entries.length,capacity,used,base:base?.name||''};
}
export const lifeFields=[['culture','Origem cultural'],['personality','Personalidade'],['clothes','Estilo de roupa'],['hair','Cabelo / visual'],['values','O que mais valoriza'],['people','Visão sobre pessoas'],['person','Pessoa importante'],['object','Objeto importante'],['family','Histórico familiar'],['childhood','Ambiente na infância'],['crisis','Crise familiar'],['goal','Objetivo de vida'],['friends','Amigos / contatos'],['romance','Romances trágicos']];
export const skillGroups=[
 ['Consciência','WILL:Concentração|INT:Ocultar / revelar objeto|INT:Leitura labial|INT:Percepção|INT:Rastreamento'],
 ['Corporais','DEX:Atletismo|DEX:Contorcionismo|DEX:Dança|WILL:Resistência|WILL:Resistir a Tortura/Drogas|DEX:Furtividade'],
 ['Controle','REF:Condução de Veículos Terrestres|REF:Pilotar veículo aéreo*|REF:Pilotar veículo marítimo|REF:Montaria'],
 ['Educação','INT:Contabilidade|INT:Lidar com animais|INT:Burocracia|INT:Negócios|INT:Composição|INT:Criminologia|INT:Criptografia|INT:Dedução|INT:Educação|INT:Jogos de azar|INT:Idioma: gíria de rua|INT:Idioma|INT:Pesquisa em Bibliotecas|INT:Conhecimento Local|INT:Ciência|INT:Táticas|INT:Sobrevivência'],
 ['Luta','DEX:Briga|DEX:Esquiva|DEX:Artes Marciais*|DEX:Armas Brancas'],
 ['Performance','COOL:Atuação|TECH:Instrumento'],
 ['Armas à distância','REF:Arco e Flecha|REF:Tiro Automático*|REF:Pistolas|REF:Armas Pesadas*|REF:Armas de Ombro'],
 ['Sociais','COOL:Suborno|EMP:Conversação|EMP:Percepção Humana|COOL:Interrogatório|COOL:Persuasão|COOL:Cuidados pessoais|COOL:Manha|COOL:Comércio|COOL:Estilo Pessoal'],
 ['Técnica','TECH:Tecnologia de veículos aéreos|TECH:Técnica Básica|TECH:Cybertech|TECH:Demolições*|TECH:Eletrônica e Segurança*|TECH:Primeiros Socorros|TECH:Falsificação|TECH:Tecnologia de veículos terrestres|TECH:Pintura / desenho / escultura|TECH:Paramédico*|TECH:Fotografia e Filme|TECH:Arrombamento|TECH:Furto de bolsos|TECH:Tecnologia de veículos marítimos|TECH:Tecnologia de armas']
].map(([group,raw])=>[group,raw.split('|').map(s=>[s.slice(s.indexOf(':')+1).replace(/\*$/,''),s.slice(0,s.indexOf(':')),s.endsWith('*')?2:1]).map(([name,stat,cost])=>[name,stat,cost])]);
// Use first colon (INT/REF/DEX etc. are not all four letters).
export const pdfSkills=skillGroups.flatMap(([group,items])=>items.map(([name,stat,cost])=>[name,stat,group,cost]));
