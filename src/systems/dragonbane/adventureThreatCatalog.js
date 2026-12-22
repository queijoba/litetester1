import {MODELOS_DRAGONBANE_VARIANTES,MODELOS_DRAGONBANE_SOLO} from './bestiaryCatalog.js';

// Reference index from the user's Portuguese editions. Page = chapter entry,
// not a claim that every creature's stat block is printed on that page.
// The profiles below are independent, editable generic table models; no adventure
// text, unique character stat blocks, art or sequence of locations is reproduced.
export const DRAGONBANE_ADVENTURES=[
 ['castelo','Castelo do Cavaleiro Gatuno','Livro de Regras v1.1','114–119'],
 ['tumba','A Tumba do Cavaleiro','Livro de Aventuras v1.1','33'],
 ['veio','O Veio de Bothild','Livro de Aventuras v1.1','39'],
 ['templo','O Templo da Chama Púrpura','Livro de Aventuras v1.1','47'],
 ['suspiros','A Torre dos Suspiros','Livro de Aventuras v1.1','55'],
 ['oraculo','A Caverna da Oráculo','Livro de Aventuras v1.1','60'],
 ['pinaculo','O Pináculo da Troll','Livro de Aventuras v1.1','67'],
 ['olhos','A Caverna dos Olhos Mortos','Livro de Aventuras v1.1','74'],
 ['malus','O Forte Malus','Livro de Aventuras v1.1','79'],
 ['aldeia','A Aldeia de Ontem','Livro de Aventuras v1.1','86'],
 ['estalagem','A Estalagem do Fim da Estrada','Livro de Aventuras v1.1','95'],
 ['brumas','A Ilha das Brumas','Livro de Aventuras v1.1','102'],
 ['torre','A Torre Submersa','A Torre Submersa v1.1',''],
 ['fenda','Sozinho em Fenda de Quedafunda','Sozinho em Fenda de Quedafunda v1.1',''],
 ['floresta','A Floresta Morta','Caminho da Glória v1.1',''],
 ['portoes','Os Portões do Poder','Caminho da Glória v1.1','55'],
 ['coracao','O Coração das Trevas','Caminho da Glória v1.1','93']
].map(([id,title,book,page])=>({id,title,book,page}));
const advById=new Map(DRAGONBANE_ADVENTURES.map(a=>[a.id,a]));
const references=ids=>ids.split(' ').map(id=>advById.get(id)).filter(Boolean);
function attach(profile,ids){
 const refs=references(ids);
 return {...profile,id:'',system:'dragonbane',grupo:'Aventuras · Fichas prontas',aventuras:refs.map(r=>r.title),referenciasAventura:refs,
   adventureTemplate:true,descricao:profile.descricao||'Modelo genérico editável de NPC ou ameaça para os encontros indicados.',
   notas:[profile.notas,'Referências de aventura (início do capítulo): '+refs.map(r=>r.title+' — '+r.book+(r.page?' · p. '+r.page:'')).join('; ')+'. A ficha é genérica; confira variantes específicas no material.'].filter(Boolean).join('\n')};
}
const VARIANTS=[
 ['Goblin — Batedor','castelo tumba veio malus fenda floresta'],
 ['Goblin — Guerreiro','castelo tumba veio malus'],
 ['Orc — Guerreiro','castelo veio malus brumas portoes coracao fenda'],
 ['Orc — Xamã','portoes coracao'],
 ['Orc — Chefe','portoes coracao'],
 ['Hobgoblin — Batedor','floresta'],
 ['Hobgoblin — Guerreiro','floresta'],
 ['Ogro — Guerreiro','portoes'],
 ['Ogro — Chefe','portoes'],
 ['Esqueleto — Guerreiro','templo brumas torre floresta portoes coracao'],
 ['Esqueleto — Arqueiro','brumas portoes coracao']
];
const existing=VARIANTS.map(([name,ids])=>{const p=MODELOS_DRAGONBANE_VARIANTES.find(x=>x.nome===name);if(!p)throw Error('Perfil Dragonbane ausente: '+name);return attach(p,ids)});
const solo=MODELOS_DRAGONBANE_SOLO.filter(p=>/^(Lacaio|Chefe) solo/.test(p.nome)).map(p=>attach(p,'fenda'));

// Original generic NPC profiles. Numbers and play styles are house models;
// they are not the official unique NPC sheet.
const NPC=[
 ['Chefe goblin','Goblin','Líder de bando','chefe',12,8,10,'Couro',1,'—','Espada curta',13,'D10','Percepção:12,Furtividade:13,Persuasão:12','castelo'],
 ['Bandido','Humano','Patife','lacaio',10,6,10,'Couro',1,'—','Espada curta',12,'D10','Evasão:11,Furtividade:12,Percepção:10','suspiros oraculo'],
 ['Cultista','Humano','Devoto','lacaio',10,10,10,'Couro',1,'—','Adaga',12,'D8','Evasão:10,Mitos e Lendas:12,Percepção:10','templo olhos malus brumas fenda coracao'],
 ['Guarda','Humano','Sentinela','lacaio',13,7,10,'Couro batido',2,'FOR +D4','Lança curta',12,'D10','Evasão:10,Percepção:13,Briga:11','malus aldeia floresta portoes coracao torre'],
 ['Cavaleiro','Humano','Guerreiro','chefe',18,12,10,'Cota de malha',4,'FOR +D4','Espada longa',14,'2D8','Evasão:11,Equitação:13,Percepção:12','malus brumas coracao'],
 ['Batedor orc','Orc','Batedor','lacaio',10,8,12,'Couro',1,'—','Arco curto',12,'D10','Evasão:12,Furtividade:14,Percepção:13','brumas'],
 ['Mago errante','Humano','Erudito','chefe',10,16,10,'Sem armadura',0,'—','Cajado',10,'D8','Idiomas:14,Mitos e Lendas:15,Encontrar:12','aldeia floresta coracao torre'],
 ['Troll feiticeiro','Troll','Ermitão','chefe',22,14,8,'Couro',1,'FOR +D4','Cajado',12,'D8','Cura:13,Mitos e Lendas:14,Percepção:11','pinaculo'],
 ['Estalajadeiro','Humano','Comerciante','lacaio',10,8,10,'Sem armadura',0,'—','Faca',9,'D8','Permuta:14,Persuasão:13,Percepção:11','estalagem'],
 ['Explorador','Humano','Aventureiro','lacaio',11,9,12,'Couro',1,'—','Espada curta',12,'D10','Evasão:12,Furtividade:11,Encontrar:13','torre fenda floresta'],
 ['Necromante','Humano','Ocultista','chefe',15,16,10,'Sem armadura',0,'—','Cajado',11,'D8','Mitos e Lendas:15,Idiomas:13,Percepção:12','portoes coracao'],
 ['Sacerdote','Humano','Curandeiro','lacaio',11,12,10,'Sem armadura',0,'—','Cajado',10,'D8','Cura:14,Persuasão:12,Mitos e Lendas:13','portoes coracao']
];
const SPELLS={
 'Mago errante':[{nome:'Faísca arcana (modelo)',desc:'Gasta 2 PD, testa Elementalismo; a até 10 m causa 2D6 de dano em caso de sucesso.'}],
 'Troll feiticeiro':[{nome:'Remendo natural (modelo)',desc:'Gasta 2 PD e testa Animismo; sucesso recupera D6 PV de um alvo tocado.'}],
 'Necromante':[{nome:'Pulso sombrio (modelo)',desc:'Gasta 2 PD e testa Mentalismo; sucesso causa 2D6 de dano a um alvo a até 10 m.'}],
 'Sacerdote':[{nome:'Amparo vital (modelo)',desc:'Gasta 2 PD e testa Animismo; sucesso restaura D6 PV de um alvo tocado.'}]
};
const SCHOOLS={'Mago errante':'Elementalismo','Troll feiticeiro':'Animismo','Necromante':'Mentalismo','Sacerdote':'Animismo'};
const npcs=NPC.map(([nome,ancestralidade,profissao,tipoPnj,pv,pd,movimento,arm,valor,danoBonus,arma,pericia,dano,skills,ids])=>attach({
 type:'pnj',categoria:'NPC',nome,ancestralidade,profissao,tipoPnj,movimento:String(movimento),danoBonus,
 armaduraTipica:{nome:arm,valor:String(valor)},status:{pv:{atual:pv,max:pv},pd:{atual:pd,max:pd}},
 pericias:[...skills.split(',').map(s=>{const [nome,valor]=s.split(':');return {nome,valor:Number(valor)}}),...(SCHOOLS[nome]?[{nome:SCHOOLS[nome],valor:12}]:[])],
 armas:[{nome:arma,pericia,dano}],feiticos:SPELLS[nome]||[],equipamento:'',atitude:'',motivacao:'',tracoMarcante:'',
 fonte:'PJLite · Modelos de aventura',modeloAdaptado:true,
 descricao:'Perfil original de '+profissao.toLowerCase()+' para usar e personalizar na mesa.'
},ids));

// Original short attack tables for generic creatures. All six outcomes have
// playable damage or an explicit resolution; nothing reproduces the printed table.
function ataques(verb,damage,style){
 const extras={
 animal:['Finta: causa '+damage+' e o alvo testa AGL; falha: cai.','Investida: avança até seu movimento e causa '+damage+'.','Recuo: move-se até metade do movimento, sem causar dano.','Área de ameaça: um alvo adjacente sofre '+damage+'; outro alvo adjacente sofre D6.'],
 espectro:['Arrepiante: um alvo próximo testa VON; falha: sofre a condição Assustado.','Passagem sombria: move-se até metade do movimento e causa '+damage+' a um alvo próximo.','Sussurro: um alvo testa VON; falha: fica Aturdido.','Recuo: afasta-se até metade do movimento, sem causar dano.'],
 bruto:['Impacto: causa '+damage+'; o alvo testa FOR ou cai.','Investida: move-se até seu movimento e causa '+damage+'.','Varredura: até dois alvos adjacentes sofrem D8 cada.','Passo pesado: move-se até metade do movimento e causa D6 a um alvo adjacente.'],
 enxame:['Cerco: até dois alvos adjacentes sofrem D6 cada.','Dispersar: move-se até metade do movimento, sem dano.','Distração: alvo sofre '+damage+' e testa AGL; falha: Aturdido.','Investida: causa '+damage+' a um alvo próximo.'],
 arcano:['Pulso: alvo a até 6 m sofre '+damage+'.','Impacto: causa '+damage+'; o alvo testa AGL ou cai.','Pressão: um alvo próximo testa VON; falha: Assustado.','Recuo: move-se até metade do movimento, sem causar dano.']
 }[style]||[];
 return [verb+': causa '+damage+' a um alvo adjacente.',...extras,verb+' intenso: causa '+damage+' + D6 a um alvo adjacente.'].map((descricao,i)=>({id:i+1,descricao}));
}
const MONSTERS=[
 // title, style, attack, damage, ferocity, size, movement, armour, HP, adventure tags
 ['Vulto','espectro','Golpe espectral','2D6',2,'Normal',10,3,30,'castelo tumba floresta portoes coracao'],
 ['Fantasma','espectro','Toque gélido','D8',1,'Normal',10,0,18,'tumba veio brumas torre floresta portoes coracao'],
 ['Aranha Gigante','animal','Mordida','2D6',2,'Grande',14,1,28,'tumba templo oraculo torre'],
 ['Aranha colossal','animal','Mandíbulas','2D8',2,'Grande',12,2,44,'oraculo'],
 ['Enxame de aranhas','enxame','Mordidas','D6',1,'Pequeno',10,0,12,'oraculo'],
 ['Worg','animal','Mordida','2D6',1,'Grande',16,1,22,'veio'],
 ['Mantícora','animal','Garras','2D8',2,'Grande',16,2,38,'templo portoes'],
 ['Gigante','bruto','Pancada','2D8',2,'Grande',12,2,48,'suspiros'],
 ['Harpia','animal','Garras','D8',1,'Normal',18,0,14,'pinaculo'],
 ['Sapo gigante','animal','Mordida','D8',1,'Grande',8,0,20,'pinaculo'],
 ['Basilisco','arcano','Bicada','2D6',2,'Grande',12,3,34,'olhos'],
 ['Serpente venenosa','animal','Mordida','D8',1,'Pequeno',10,0,10,'olhos'],
 ['Troll','bruto','Clava','2D8',2,'Grande',12,2,38,'malus aldeia brumas floresta coracao'],
 ['Demônio','arcano','Garras','2D8',2,'Grande',12,2,42,'aldeia brumas fenda coracao'],
 ['Demônio do Fogo','arcano','Rajada ardente','2D6',2,'Normal',12,2,30,'brumas coracao'],
 ['Morcegos vampíricos','enxame','Mordidas','D6',1,'Pequeno',16,0,12,'tumba brumas floresta'],
 ['Cão morto-vivo','animal','Mordida','D8',1,'Pequeno',14,1,14,'estalagem'],
 ['Predador morto-vivo','animal','Garras','D8',1,'Normal',10,1,14,'estalagem'],
 ['Espírito hostil','espectro','Chicote sombrio','2D6',2,'Normal',12,0,26,'estalagem'],
 ['Enguia monstruosa','animal','Mordida','2D6',2,'Grande',14,2,28,'torre'],
 ['Construto de madeira','bruto','Golpe','D8',1,'Normal',8,3,22,'torre'],
 ['Lindorme','animal','Mordida','2D8',2,'Grande',10,3,48,'torre'],
 ['Centauro','bruto','Coice','2D6',2,'Grande',18,1,28,'floresta'],
 ['Minotauro','bruto','Chifrada','2D6',2,'Grande',12,1,30,'floresta'],
 ['Urso','animal','Garras','2D6',1,'Grande',12,1,24,'olhos floresta coracao'],
 ['Golem','bruto','Punho','2D8',2,'Grande',8,4,46,'portoes'],
 ['Múmia','espectro','Golpe','2D6',2,'Normal',8,2,28,'coracao'],
 ['Grifo','animal','Bico','2D6',2,'Grande',20,1,32,'coracao'],
 ['Lobo Selvagem','animal','Mordida','D8',1,'Normal',14,0,12,'floresta portoes coracao fenda']
];
const monsters=MONSTERS.map(([nome,style,verb,damage,ferocidade,tamanho,movimento,armadura,pv,ids])=>attach({
 type:'ameaca',categoria:'Monstro',nome,ferocidade,tamanho,movimento:String(movimento),armadura:String(armadura),
 status:{pv:{atual:pv,max:pv}},habilidades:[],ataques:ataques(verb,damage,style),
 fonte:'PJLite · Modelos de aventura',modeloAdaptado:true,descricao:'Adaptação genérica de mesa · tabela D6 original e editável.'
},ids));

export const MODELOS_DRAGONBANE_AVENTURAS=[...existing,...solo,...npcs,...monsters];
