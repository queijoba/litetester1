import {createT20Sheet,syncT20,T20_CLASSES,T20_RACES} from './model.js';
export const T20_SOURCES=[
 ['basico','Jogo do Ano','Regras e opções básicas'],['herois','Heróis de Arton','Opções de personagem'],['deuses','Deuses de Arton','Devoção e divindades'],['atlas','Atlas de Arton','Cenário e origens'],['ameacas','Ameaças de Arton','Criaturas e opções'],['bestiario','Bestiário de Arton v1.1','Criaturas e regras'],['npcs','Guia de NPCs','Personagens, poderes e itens'],['menores','Guia de Deuses Menores','Devoções'],['distincoes','Distinções','Opções e requisitos'],['revista','Revista Tormenta20','Edições 1–34'],['db','Dragão Brasil','Artigos por edição'],['errata','Errata nov. 2026 v1.1','Correções de regras']
].map(([id,nome,desc])=>({id,nome,desc}));
export const sourceLabel=id=>T20_SOURCES.find(x=>x.id===id)?.nome||id||'Personalizado';
export const EDITIONS={revista:Array.from({length:34},(_,i)=>i+1),db:[120,145,155,156,159,163,166,168,172,175,179,180,181,182,183,184,185,186,187,188,189,190,191,192,...Array.from({length:42},(_,i)=>i+193)]};
const ref=(fonte,tipo,nome,pagina='',extra={})=>({id:[fonte,tipo,nome,pagina,extra.edicao||''].join('|'),fonte,tipo,nome,pagina:String(pagina||''),...extra});
const sourceRefs=[
 ...T20_SOURCES.map(s=>ref(s.id,'Material',s.nome,'',{resumo:s.desc})),
 ...T20_CLASSES.map(c=>ref('basico','Classe',c.nome,c.pagina)),
 ...T20_RACES.map(([nome,pagina])=>ref('basico','Raça',nome,pagina)),
 ...['Acólito','Amigo dos Animais','Amnésico','Aristocrata','Artesão','Artista','Assistente de Laboratório','Batedor','Capanga','Charlatão','Circense','Criminoso','Curandeiro','Eremita','Escravo','Estudioso','Fazendeiro','Forasteiro','Gladiador','Guarda','Herdeiro','Herói Camponês','Marujo','Mateiro','Membro de Guilda','Mercador','Minerador','Nômade','Pivete','Refugiado','Seguidor','Selvagem','Soldado','Taverneiro','Trabalhador'].map(n=>ref('basico','Origem',n,'85–95')),
 ...['Aharadak','Allihanna','Arsenal','Azgher','Hyninn','Kallyadranoch','Khalmyr','Lena','Lin-Wu','Marah','Megalokk','Nimb','Oceano','Sszzaas','Tanna-Toh','Tenebra','Thwor','Thyatis','Valkaria','Wynna'].map(n=>ref('basico','Divindade',n,'96–105')),
 ...['Poderes de Combate','Poderes de Destino','Poderes de Magia','Poderes Concedidos','Poderes da Tormenta'].map((n,i)=>ref('basico','Material',n,[124,129,131,132,134][i])),
 ...[['Investida Tempestade','7','Concedido'],['Liberdade Irrestrita','17','Concedido'],['Ginete Altivo','20','Concedido'],['Salto Anurídeo','23','Concedido'],['Serpentes Dracônicas','25','Arcanista'],['Caminho da Mão Vazia','27','Combate']].map(([n,p,c])=>ref('npcs','Poder',n,p,{categoria:c})),
 ...[['Armadura de Crânio Negro','9'],['Anel da Felicidade de Vallen','9'],['Pistola-Tambor','19'],['Punhal Escarlate','26'],['Braceletes das Escamas','26'],['Face Dracônica','26'],['Coroa de Allihanna','32'],['Armadura de Khalmyr','41'],['Batina Consagrada','69']].map(([n,p])=>ref('npcs','Item',n,p)),
 ...['Arma Mágica','Curar Ferimentos','Luz','Escuridão','Seta Infalível de Talude','Proteção Divina','Armadura Arcana','Compreensão','Sono','Benção','Bola de Fogo','Dissipar Magia','Voo','Relâmpago'].map(n=>ref('basico','Magia',n,'Cap. 4')),
 ...['Adaga','Espada longa','Espada curta','Machado de batalha','Arco curto','Arco longo','Clava','Lança','Cajado','Escudo leve','Escudo pesado','Armadura de couro','Cota de malha','Mochila','Corda','Tocha','Kit de ferramentas','Ração de viagem'].map(n=>ref('basico','Item',n,'Cap. 3')),
 ...EDITIONS.revista.map(edicao=>ref('revista','Material','Revista Tormenta20 #'+edicao,'',{edicao})),
 ...EDITIONS.db.map(edicao=>ref('db','Material','Dragão Brasil #'+edicao,'',{edicao})),
 ...[[189,'Armas de fogo; ladino e bucaneiro'],[190,'Lutador e escolas de combate'],[193,'Índoles'],[194,'Distinções'],[195,'Nobre e bucaneiro'],[196,'Licantropia'],[197,'Ameaças e licantropia'],[198,'Bárbaro e inventor'],[199,'Opções de classe'],[200,'Poderes dracônicos'],[201,'Caçador de dragões e samurai'],[202,'Distinções revistas'],[203,'Distinções revistas'],[204,'Druidas e distinções'],[205,'Distinções revistas'],[206,'Complicações'],[207,'Perigos complexos'],[208,'Distinção'],[209,'Clérigo e frade'],[234,'Peregrinações e jornadas']].map(([edicao,nome])=>ref('db','Material',nome,'',{edicao})),
 ref('revista','Material','Aventuras, NPCs e itens', '20–21',{edicao:34}),
 ref('errata','Material','Livro básico e correções de suplementos','2–15')
];
const NPC_META={
 'Investida Tempestade':{custo:'2',resumo:'Investida com eletricidade; consulte resolução de dano e resistência.'},
 'Liberdade Irrestrita':{resumo:'Resistência a restrições de movimento e determinados efeitos.'},
 'Ginete Altivo':{resumo:'Benefícios enquanto cavalga; confira requisitos de devoção.'},
 'Salto Anurídeo':{custo:'2',resumo:'Salto associado ao ataque; confira execução e efeitos.'},
 'Serpentes Dracônicas':{custo:'+1',requisitos:'Medusa; feiticeiro de linhagem dracônica',resumo:'Aprimoramento de dano da linhagem.'},
 'Caminho da Mão Vazia':{custo:'1',resumo:'Técnica para ataques desarmados; consulte requisitos completos.'},
 'Pistola-Tambor':{preco:2100,espacos:1,categoria:'Arma de fogo',resumo:'Arma de fogo de uma mão; consulte recarga e regras.'},
 'Punhal Escarlate':{preco:41000,categoria:'Arma específica'},'Braceletes das Escamas':{preco:21000,categoria:'Acessório'},'Face Dracônica':{preco:25000,categoria:'Acessório'},'Batina Consagrada':{preco:80000,categoria:'Armadura específica'}
};
export const T20_LIBRARY=sourceRefs.map(r=>r.fonte==='npcs'?{...r,...(NPC_META[r.nome]||{})}:r);
export const T20_ADVENTURES=['Coração de Rubi — Jogo do Ano','Guerra Artoniana','Fim dos Tempos — Arco 1','Fim dos Tempos — Arco 2','A Voz das Mares','Libertação de Valkaria','Só Aventuras'];
// Playable original templates; never present these as printed official stat blocks.
const specs=[
 ['Guarda de estrada','pnj','Humanoide','1/2',18,4,14,3,'Lança','1d6+2','npcs'],
 ['Mercador viajante','pnj','Humanoide','1/4',9,3,11,1,'Adaga','1d4','npcs'],
 ['Salteador','pnj','Humanoide','1',23,5,14,5,'Espada curta','1d6+3','npcs'],
 ['Batedor da floresta','pnj','Humanoide','1',20,6,14,4,'Arco curto','1d6+3','npcs'],
 ['Veterano da guarda','pnj','Humanoide','3',52,12,19,8,'Espada longa','1d8+5','npcs'],
 ['Arcanista errante','pnj','Humanoide','2',25,15,13,4,'Cajado','1d6+1','npcs'],
 ['Lobo das colinas','ameaca','Animal','1/2',16,0,13,4,'Mordida','1d6+2','ameacas'],
 ['Aranha das cavernas','ameaca','Monstro','1',28,0,15,5,'Mordida','1d8+3','bestiario'],
 ['Guardião de ossos','ameaca','Morto-vivo','2',40,0,17,7,'Golpe','1d8+4','ameacas'],
 ['Construto de pedra','ameaca','Construto','4',80,0,21,10,'Punho','2d8+5','bestiario']
];
export const T20_THREATS=specs.map(([nome,type,tipo,nd,pv,pm,defesa,bonus,arma,dano,fonte])=>{let d=createT20Sheet(type);
 return syncT20({...d,nome,bio:{...d.bio,nome,classe:tipo},categoria:type==='pnj'?'NPC':'Criatura',desafio:nd,fonte:'PJLite · Modelo original',fonteReferencia:fonte,descricao:'Perfil genérico independente, pronto para personalizar. Não é ficha oficial do suplemento.',status:{...d.status,pvAtual:pv,pvMax:pv,pmAtual:pm,pmMax:pm,defesa},t20:{...d.t20,nd,tipoCriatura:tipo,fontes:['basico',fonte]},ataques:[{nome:arma,pericia:'Luta',bonusManual:bonus,dano,critico:'20/x2',alcance:'Corpo a corpo',desc:''}],pericias:d.pericias.map(x=>x.nome==='Luta'||x.nome==='Pontaria'?{...x,manual:bonus}:x.nome==='Iniciativa'?{...x,manual:Math.max(0,bonus-2)}:x),notas:'Adaptação original PJLite. Guia de consulta sugerido: '+sourceLabel(fonte)+'.'});});
