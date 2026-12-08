
export const CPR_STATS=[['INT','Inteligência'],['REF','Reflexos'],['DEX','Destreza'],['TECH','Técnica'],['COOL','Frieza'],['WILL','Vontade'],['LUCK','Sorte'],['MOVE','Movimento'],['BODY','Corpo'],['EMP','Empatia']];
export const CPR_ROLES=[['Rockerboy','Impacto Carismático'],['Solo','Consciência de Combate'],['Netrunner','Interface'],['Tech','Fabricante'],['Medtech','Medicina'],['Media','Credibilidade'],['Exec','Trabalho em Equipe'],['Lawman','Reforços'],['Fixer','Operador'],['Nomad','Moto']];
export const CPR_SKILLS=[
 ['Percepção','INT'],['Concentração','WILL'],['Educação','INT'],['Conhecimento Local','INT'],['Idioma','INT'],['Percepção Humana','EMP'],['Conversação','EMP'],['Persuasão','COOL'],['Atuação','COOL'],['Estilo Pessoal','COOL'],['Furtividade','DEX'],['Atletismo','DEX'],['Esquiva','DEX'],['Briga','DEX'],['Armas Brancas','DEX'],['Artes Marciais','DEX'],['Pistolas','REF'],['Armas de Ombro','REF'],['Arco e Flecha','REF'],['Tiro Automático','REF'],['Armas Pesadas','REF'],['Condução de Veículos Terrestres','REF'],['Primeiros Socorros','TECH'],['Técnica Básica','TECH'],['Cybertech','TECH'],['Eletrônica e Segurança','TECH'],['Arrombamento','TECH'],['Falsificação','TECH'],['Pesquisa em Bibliotecas','INT'],['Táticas','INT'],['Rastreamento','INT'],['Resistir a Tortura/Drogas','WILL'],['Interrogatório','COOL'],['Comércio','COOL'],['Manha','COOL'],['Composição','INT'],['Dança','DEX'],['Fotografia e Filme','TECH'],['Dedução','INT']
];
const num=(n,f=0)=>Number.isFinite(Number(n))?Number(n):f;
export function cprDerived(stats={},humanityLoss=0){
 const body=num(stats.BODY,5),will=num(stats.WILL,5),emp=num(stats.EMP,5);
 const hp=10+5*Math.ceil((body+will)/2);
 return {hp,serious:Math.ceil(hp/2),death:body,humanity:emp*10,currentEmp:Math.max(0,Math.floor((emp*10-num(humanityLoss))/10))};
}
export function createCyberpunkSheet(type='pc'){
 const stats=Object.fromEntries(CPR_STATS.map(([key])=>[key,5]));
 return {system:'cyberpunkRed',type,id:'',nome:type==='pc'?'':'Novo NPC',bio:{nome:type==='pc'?'Novo Edgerunner':'Novo NPC',profissao:'Solo',imagem:'',jogador:'',historia:'',apelido:''},meta:{favorite:false,campanha:'',createdAt:'',updatedAt:''},cpr:{stats,rank:4,hp:35,humanity:50,humanityMax:50,luck:5,money:0,ip:0,reputation:0,headSP:0,bodySP:0,deathPenalty:0,skillLevels:{},customSkills:[],weapons:[],gear:[],cyberware:[],injuries:[],programs:[],netNotes:'',notes:'',lifepath:'',roleNotes:'',style:'red'}};
}
export function cprCheck(stat,skill,roll=()=>Math.floor(Math.random()*10)+1,modifier=0){
 const first=roll(),extra=first===10||first===1?roll():0;
 return {first,extra,total:num(stat)+num(skill)+num(modifier)+first+(first===10?extra:first===1?-extra:0)};
}
export function cyberpunkChat(item){
 const c=item.cpr||{},b=item.bio||{},s=c.stats||{},d=cprDerived(s);
 return ['**CYBERPUNK RED | '+(b.nome||item.nome||'Edgerunner')+'**', 'Função: '+(b.profissao||'—')+' • Grau '+(c.rank??4),'PV '+(c.hp??d.hp)+'/'+d.hp+' • Humanidade '+(c.humanity??d.humanity)+' • Sorte '+(c.luck??s.LUCK??0),'Atributos: '+CPR_STATS.map(([k])=>k+' '+(s[k]??5)).join(' | '),'Armadura: cabeça '+(c.headSP||0)+' • corpo '+(c.bodySP||0),'Eurodólares: '+(c.money||0),...(c.weapons||[]).map(w=>'• '+w.name+' — '+(w.damage||'—'))].join('\n');
}
