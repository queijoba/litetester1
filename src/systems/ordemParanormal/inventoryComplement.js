// Registros complementares: dados de jogo e referências, sem transcrição de descrições comerciais.
// Quando o efeito integral não foi verificado, a consulta é explicitamente indicada.
const basic=[
['Munição Jurada','Conhecimento','II',1,150,'Munição paranormal vinculada a um alvo; confira bônus e penalidades.'],
['Pergaminho da Pertinácia','Conhecimento','II',1,150,'5 PE temporários; teste de Ocultismo a cada uso.'],
['Arcabuz dos Moretti','Energia','II',1,150,'Dano de Energia variável conforme d6; crítico x3; consulte tabela.'],
['Bateria Reversa','Energia','II',1,150,'Transfere carga entre dispositivos; risco paranormal a cada uso.'],
['Peitoral da Segunda Chance','Energia','II',1,150,'Reanimação com 5 PE e 4d10 PV; risco de falha fatal em jogo.'],
['Relógio de Arnaldo','Energia','II',1,150,'Rerrolagem de resultado 1; custo crescente em PE; item único.'],
['Talismã da Sorte','Energia','II',1,150,'Reação e 3 PE; resultado do d4 determina a proteção ou consequência.'],
['Teclado de Conexão Neural','Energia','II',1,150,'Acesso paranormal a computador; custo em dano mental.'],
['Tela do Pesadelo','Energia','II',1,151,'Ilusão paranormal; teste de Vontade.'],
['Veículo Energizado','Energia','II',null,151,'Veículo paranormal; registre separadamente, fora da mochila.'],
['Jaqueta de Veríssimo','Medo','IV',1,151,'RD paranormal 15; reação e 2 PE para receber dano de aliado adjacente; item único.'],
['Dedo Decepado','Variável','II',1,151,'Concede poder paranormal; penalidades de descanso e interação.'],
...['I','II','III','IV'].map((c,i)=>['Selo Paranormal — '+(i+1)+'º círculo','Variável',c,1,151,'Ritual escolhido; consumido ao ativar. Consulte requisitos e custo do paranormal.'])
];
const sahArms=[
['Pregador pneumático','0',1,'1d4','x4','Curto','P','Simples'],
['Estilingue','0',1,'1d4','x2','Curto','I','Simples'],
['Revólver compacto','I',1,'2d4','19/x3','Curto','P','Simples'],
['Baioneta','0',1,'1d4','19','—','P','Tática'],
['Faca tática','I',1,'1d6','19','Curto','C','Tática'],
['Gancho de carne','0',1,'1d4','x4','—','P','Tática'],
['Bastão policial','I',1,'1d6','x2','Curto','I','Tática'],
['Picareta','0',1,'1d6','x4','—','P','Tática'],
['Shuriken','I',.5,'1d4','x2','Curto','P','Tática'],
['Pistola pesada','I',1,'2d8','18','Curto','B','Tática'],
['Espingarda de cano duplo','II',2,'4d6','x3','Curto','B','Tática']
];
const sahCursed=[
['Ampulheta do tempo sofrido','Morte','II',1],['Arreio neural','Energia','II',1],['Câmera obscura','Conhecimento','III',1],['Centrifugador existencial','Energia','III',1],['Conector de membros','Sangue','III',1],['Dose d’A Praga','Sangue','III',1],['Enxame fantasmagórico','Conhecimento','III',1],['Espelho refletor','Energia','II',1],['Fuzil alheio','Energia','IV',2],['Injeção de Lodo','Morte','II',.5],['Instantâneo mortal','Morte','II',.5],['Mandíbula agonizante','Sangue','II',1],['A Primeira Adaga','Medo','III',1],['Projétil de Lodo, curto','Morte','I',1],['Projétil de Lodo, longo','Morte','II',1],['Rádio chiador','Morte','II',1],['Repositório do fracasso','Conhecimento','II',1],['Retalho tenebroso','Sangue','II',1],['Tablet do saber custoso','Conhecimento','II',1]
];
const secrets=[
['02','Machado do Mutilador','Arma','IV',1,'Sangue','p. 41'],['02','Punhal X','Arma','IV',1,'Conhecimento','p. 53'],['02','Sniper Fantasma','Arma','IV',2,'Morte','p. 59'],['02','A Antena','Arma','IV',2,'','p. 67'],['02','Faca Predadora','Arma','IV',1,'Sangue','p. 93'],
['03','Paçoca','Operacional','0',.5],['03','Garra do Harpia','Arma','II',2],['03','Bloody Mary Batizada','Operacional','II',1],['03','Crânio Dominador','Paranormal','III',1],['03','Camiseta Psikolera','Paranormal','II',1,'Sangue'],['03','Dupla Obsessiva','Arma','III',2,'Sangue'],
['04','Lacrimogêneo','Explosivo','I',1],['04','Granada de Tinta','Explosivo','0',1],['04','Granada Ctrl+C Ctrl+V','Explosivo','II',1,'Energia'],['04','Lançador de Granadas','Arma','II',2],
['05','Faixas da Vidência','Paranormal','III',1,'Morte'],['05','Joias da Mente','Paranormal','III',1,'Conhecimento'],['05','Larva da Fúria','Paranormal','II',1,'Sangue'],['05','Skate Caótico','Paranormal','II',2,'Energia'],['05','Tênis Lépidos','Paranormal','III',1,'Energia'],
['06','Adrenalina','Operacional','I',1],['06','Lança-nitrogênio','Arma','III',2],
['07','Carranca Caçadora','Paranormal','II',2],['07','Cajado da Cruz de Sangue','Arma','III',2,'Sangue'],['07','Pé de Coelho','Paranormal','I',1],['07','Terço Maculado','Paranormal','II',1,'Sangue'],
['09','Aríete Portátil','Operacional','I',2],['09','Capacete Tático','Proteção','II',1],['09','Designated Marksman Rifle','Arma','III',3],['09','Espingarda Serrada','Arma','I',1],['09','Escudo Balístico LED','Proteção','II',2],['09','Machado Tático','Arma','II',1],['09','Dardos Condutores','Munição','I',1],['09','Pistola Taser','Arma','II',1]
];
export const OP_COMPLEMENT=[
 ...basic.map(([nome,elemento,categoria,espacos,p,desc],i)=>({id:'op-basic-more-'+i,nome,elemento,categoria,espacos:espacos??0,tipo:nome==='Arcabuz dos Moretti'?'Arma':nome==='Munição Jurada'?'Munição':'Paranormal',desc,material:'Livro Básico',fonte:'Livro Básico • p. '+p,referencia:espacos===null,amaldiçoado:true})),
 ...sahArms.map(([nome,categoria,espacos,dano,critico,alcance,tipoDano,proficiencia],i)=>({id:'op-sah-weapon-'+i,nome,categoria,espacos,dano,critico,alcance,tipoDano,proficiencia,tipo:'Arma',desc:'Dados de jogo da tabela 1.4; consulte características específicas na p. 37.',material:'Sobrevivendo ao Horror',fonte:'Sobrevivendo ao Horror • pp. 37–38'})),
 ...sahCursed.map(([nome,elemento,categoria,espacos],i)=>({id:'op-sah-curse-'+i,nome,elemento,categoria,espacos,tipo:'Paranormal',desc:'Item amaldiçoado. Categoria e espaços conforme tabela 1.6. Consulte o efeito completo nas pp. 57–61.',material:'Sobrevivendo ao Horror',fonte:'Sobrevivendo ao Horror • tabela 1.6, p. 58',referencia:true,amaldiçoado:true})),
 ...secrets.map(([n,nome,tipo,categoria,espacos,elemento='',page='seção de itens'],i)=>({id:'op-as-more-'+i,nome,tipo,categoria,espacos,elemento,desc:'Registro de consulta: categoria e espaços conferidos; consulte o efeito e os requisitos no material de origem.',material:'Arquivos Secretos',fonte:'Arquivos Secretos #'+n+' • '+page,referencia:true,amaldiçoado:!!elemento}))
];
