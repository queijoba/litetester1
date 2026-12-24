// Índice editorial complementar. Nomes e assuntos identificados em sumários e índices públicos.
// Não é uma transcrição ou uma confirmação de mecânicas. Não contém arte de IA.
export const DB_SOURCE = 'Dragão Brasil';
export const DB_PUBLISHER = 'https://site.jamboeditora.com.br/dragao-brasil/';
const reference = (system, issue, slug, categoria, nome, desc, extra={}) => ({
 id: 'db-'+system+'-'+issue+'-'+slug, system, issue, categoria, nome, desc,
 fonte: DB_SOURCE+' #'+issue, pagina: '', mecanicaRevisada: false, ...extra
});
const f = (issue,slug,categoria,nome,desc,extra) => reference('fabula',issue,slug,categoria,nome,desc,extra);
const o = (issue,slug,categoria,nome,desc,extra) => reference('ordemParanormal',issue,slug,categoria,nome,desc,extra);
const fc = (issue,slug,nome,desc,pagina='') => f(issue,slug,'Classe',nome,desc,{tipo:'classe',source:'dragaoBrasil',pagina,adicionavel:true});
const trail = (issue,slug,nome,classe) => o(issue,slug,'Trilha',nome,'Trilha complementar para '+classe+'. Confira a progressão, os requisitos e as habilidades na revista.',{tipo:'trilha',classe,adicionavel:true,bibliotecaOrigem:'pj-op-db-index'});
export const FABULA_DB_ENTRIES = [
 f(216,'aperte-start','Personagens prontos','Encarte para Aperte Start','Personagens de Tormenta adaptados a Fábula Última; referência para uso com o cenário introdutório.'),
 fc(219,'astrologo','Astrólogo','Conecta sua prática mágica às constelações.'),
 fc(219,'bandoleiro','Bandoleiro','Classe de inspiração sertaneja, voltada a liderança e resistência às autoridades.'),
 fc(219,'malandro','Malandro','Classe ligada à esperteza, improviso e artimanhas.'),
 f(220,'final-fantasy','Adaptação','Arquétipos de Final Fantasy','Construções de personagem inspiradas nos arquétipos dos jogos, incluindo Dragoon. Não é uma classe inédita confirmada.'),
 f(221,'kanegam','NPC / ameaça','Lorde Kanegam','Antagonista de campanha tecnomágica. Ficha mecânica a conferir.'),
 f(221,'tecnofascinoras','NPC / ameaça','Tecnofascínoras','Grupo de antagonistas ligado à tecnomagia; consulte os perfis individuais na edição.'),
 f(221,'eletroforja','Cenário','Eletroforja','Local de aventura tecnomágica.'),
 fc(222,'atleta','Atleta','Classe complementar voltada à prática esportiva e às façanhas físicas.'),
 f(222,'espadas','Equipamento','Espadas mágicas','Armas especiais apresentadas para Fábula Última e Tormenta20; use somente a versão do sistema escolhido.'),
 f(223,'farol','Cenário','Farol dos Heróis','Local com oportunidades de exploração e ganchos de campanha.',{pagina:'32'}),
 f(224,'livraria','Cenário','Livraria do Umbral','Local de aventura ligado a livros e mistério.',{pagina:'28'}),
 f(224,'armas-arcanas','Equipamento','Armas arcanas literárias','Equipamentos de tema literário e arcano.'),
 fc(225,'psicopompo','Psicopompo','Classe ligada à passagem das almas entre a vida e a morte.','26'),
 f(226,'javert','NPC / ameaça','Inspetor Javert McGee','Vilão para aventuras de Fábula Última.',{pagina:'26'}),
 f(227,'imperio','Cenário','Império de Mana','Cenário centrado no encontro entre uma civilização a vapor e magia.'),
 f(227,'monte-viga','Cenário','Monte Viga','Base de resistência para aventuras.',{pagina:'26'}),
 f(228,'impares','Regras e apoio','Ímpares','Material temático para construir conflitos de campanha.',{pagina:'76'}),
 f(229,'luz-estatica','Regras e apoio','Luz, Estática e Aço!','Opções de ambientação retrofuturista.',{pagina:'70'}),
 f(230,'fantasia-urbana','Cenário','Fantasia Urbana','Orientações para histórias de fantasia no cotidiano de uma cidade.',{pagina:'70'}),
 f(231,'alacritas','Cenário','Sombras em Alacritas','Reino de alta fantasia marcado por mistério e ameaça sobrenatural.'),
 f(232,'calibur','Equipamento','Fragmentos da Deus Calibur','Itens de campanha relacionados a fragmentos de cristal.'),
 f(232,'cristaloide','NPC / ameaça','Cristaloide','Modelo de adversário associado à transformação cristalina; ficha mecânica a conferir.'),
 f(233,'fire-emblem','Adaptação','Fire Emblem','Referência a armas, artefatos e mecânicas inspiradas na série; detalhes a conferir na edição.')
];
export const ORDEM_DB_ENTRIES = [
 o(182,'contra-outro-lado','Missão','Contra o Outro Lado — parte 1','Material de investigação posteriormente reunido em Carga Mortal.'),
 o(182,'musica','Missão','Música e Mortos','Miniaventura de horror.'),
 o(183,'contra-outro-lado','Missão','Contra o Outro Lado — parte 2','Continuação da investigação posteriormente reunida em Carga Mortal.'),
 o(183,'jean-jacket','NPC / ameaça','Jean Jacket','Adaptação de criatura de horror.'),
 o(184,'devaneio','Missão','Hora do Devaneio','Miniaventura.'),
 o(185,'fummu','NPC / ameaça','Fummu','Criatura paranormal; estatísticas a conferir.'),
 o(185,'interflorado','NPC / ameaça','Interflorado','Criatura paranormal; estatísticas a conferir.'),
 o(186,'inspiracao','Regras e apoio','Inspiração macabra','Referências de horror para criar histórias.'),
 o(187,'palcos','NPC / ameaça','Palcos Paranormais','Coletânea de perfis de ameaças.'),
 o(187,'fumodromo','Missão','Fumódromo','Miniaventura.'),
 o(188,'fatos','Regras e apoio','Baseado em fatos reais','Ideias para investigações.'),
 o(188,'lestat','NPC / ameaça','Lestat','Adaptação de chefe.'),
 o(189,'wick','Poder','Poderes inspirados em John Wick','Opções de combate; confira os requisitos de cada poder.'),
 o(190,'abandonados','Cenário','Locais abandonados','Inspiração de lugares para investigações.'),
 o(191,'sementes','Missão','Sementes da Discórdia','Missão paranormal.'),
 o(192,'clausuras','Regras e apoio','Clausuras e Grilhões da Realidade','Regras especiais para o paranormal.'),
 o(193,'japao','Regras e apoio','Horror japonês','Referências para histórias de horror.'),
 o(194,'investigacao','Regras e apoio','Criação de investigações','Apoio ao planejamento de missões.'),
 o(195,'tatica','Regras e apoio','Treinamento tático','Opções de preparação dos agentes.'),
 o(196,'alan-wake','NPC / ameaça','Ameaças de Alan Wake','Adaptações de inimigos.'),
 o(196,'freddy','NPC / ameaça','Freddy Fazbear','Adaptação de chefe de Five Nights at Freddy’s.'),
 o(197,'perseguicao','Regras e apoio','Cenas de perseguição','Regras para perseguições.'),
 o(197,'redpurple','Cenário','Bar Redpurple','Base ou local para campanha.'),
 o(198,'nicholas','NPC / ameaça','Nicholas','Ameaça natalina.'),
 o(198,'duenbrete','NPC / ameaça','Duenbrete','Ameaça natalina.'),
 trail(199,'detetive','Detetive Espiritual','Especialista'),
 o(200,'dragonesa','NPC / ameaça','Helena Dragonesa','Perfil de ameaça.'),
 o(201,'scp-1','NPC / ameaça','Fundação SCP — parte 1','Adaptações de entidades e conceitos.'),
 o(202,'scp-2','NPC / ameaça','Fundação SCP — parte 2','Continuação das adaptações.'),
 o(202,'agente-scp','Origem','Agente SCP','Origem de adaptação; perícias e poder precisam de conferência.'),
 o(203,'corvo','NPC / ameaça','Corvo','Adaptação de chefe.'),
 o(204,'scp-3','NPC / ameaça','Fundação SCP — parte 3','Continuação das adaptações.'),
 o(205,'transcender','Poder','Profundezas do Transcender','Material adicional sobre a conexão paranormal.'),
 o(206,'mar','Regras e apoio','Terrores Marinhos','Apoio para exploração e conflito aquático.'),
 o(206,'equipamento-mar','Equipamento','Equipamento aquático','Itens adicionais para cenas aquáticas.'),
 ...[['homem-afogado','Homem Afogado'],['carcharos','Carcharos'],['lusca','Lusca'],['baleia','Baleia do Inferno Verde']].map(([id,nome])=>o(207,id,'NPC / ameaça',nome,'Ameaça marinha; mecânicas a conferir.')),
 o(207,'beetlejuice','NPC / ameaça','Beetlejuice','Adaptação de chefe.'),
 o(208,'silent-hill','NPC / ameaça','Ameaças de Silent Hill 2','Perfis de criaturas de horror do jogo.'),
 o(208,'auxiliar','Origem','Auxiliar de Escritório','Origem de adaptação; perícias e poder a conferir.'),
 trail(209,'espiritualista','Espiritualista','Ocultista'),
 o(209,'dandadan','Poder','Poderes de Dandadan','Opções paranormais temáticas.'),
 o(209,'esferas','Ritual','Esferas de Sangue','Ritual de adaptação; círculo e demais regras a conferir.',{elemento:'Sangue'}),
 o(210,'ano-novo','Missão','Feliz Ano Novo','Missão para NEX 20%.'),
 o(211,'perigos','Regras e apoio','Perigos complexos','Ferramentas para desafios que se resolvem em etapas.'),
 o(211,'nosferatu','NPC / ameaça','Nosferatu','Adaptação de chefe.'),
 o(212,'itens','Equipamento','Itens cotidianos amaldiçoados','Objetos cotidianos com efeitos paranormais; custos e categorias a confirmar.'),
 o(213,'relacoes','Regras e apoio','Relacionamentos paranormais','Apoio a relações de personagem em jogo.'),
 o(214,'nex5','Poder','Poderes gerais para NEX 5%','Conjunto de 50 opções para personagens; nomes e efeitos a conferir.'),
 ...[['palhaco','Palhaço de Mola'],['marionete','Marionete Possessora'],['boneco','Boneco Assassino'],['costurado','Costurado'],['bela','Bela']].map(([id,nome])=>o(215,id,'NPC / ameaça',nome,'Criatura de horror em forma de boneco; estatísticas a conferir.')),
 o(216,'rituais','Ritual','16 rituais de 1º círculo','Coletânea de rituais; confira a lista completa e cada efeito.'),
 o(216,'arsenal','Ritual','Arsenal de Sangue','Ritual de primeiro círculo ligado à criação de uma arma de Sangue. Registre a referência e complete a mecânica.',{tipo:'ritual',elemento:'Sangue',circulo:1,adicionavel:true,bibliotecaOrigem:'pj-op-db-index'}),
 o(216,'infectado','NPC / ameaça','Infectado da Raiva','Ameaça ligada à doença apresentada na edição.'),
 o(216,'virus','Regras e apoio','Vírus da Raiva','Doença de horror para uso narrativo e mecânico.'),
 ...[['porcelana','Boneca de Porcelana'],['bruxa','Bruxa de Palha'],['figura','Figura Que Imita'],['apresentador','O Apresentador'],['vampiro','Vampiro Pecador']].map(([id,nome])=>o(217,id,'NPC / ameaça',nome,'Ameaça ou adaptação de horror; estatísticas a conferir.')),
 trail(218,'gangue','Membro de Gangue','Combatente'),
 trail(218,'traceur','Traceur','Combatente'),
 trail(218,'arqueologo','Arqueólogo de Campo','Especialista'),
 trail(218,'piloto','Piloto Profissional','Especialista'),
 trail(218,'sangue','Amaldiçoado de Sangue','Ocultista'),
 trail(218,'cartomante','Cartomante','Ocultista'),
 o(218,'naked-snake','NPC / ameaça','Naked Snake','Adaptação de personagem de Metal Gear.'),
 o(219,'agentes','Regras e apoio','Tabelas de criação de agentes','Ferramenta para criar conceitos de personagens.'),
 o(220,'habilidades','Regras e apoio','Habilidades para ameaças','Material para personalizar perfis de inimigos.'),
 o(220,'fim-linha','Missão','Fim da Linha','Miniaventura.'),
 o(221,'poderes','Poder','Poderes para agentes','Opções adicionais de personagem.'),
 o(222,'instrumentos','Equipamento','Instrumentos amaldiçoados','Instrumentos musicais com efeitos paranormais.'),
 o(223,'despedida','Regras e apoio','Encerramento de Arquivos Secretos na Dragão Brasil','A coluna foi encerrada; a publicação independente Arquivos Secretos é outra fonte.')
];
export const FABULA_DB_CLASSES=FABULA_DB_ENTRIES.filter(x=>x.adicionavel);
export const ORDEM_DB_PLAYER_ENTRIES=ORDEM_DB_ENTRIES.filter(x=>x.adicionavel);
export function magazineEntries(system,{threatsOnly=false}={}){
 const entries=system==='fabula'?FABULA_DB_ENTRIES:system==='ordemParanormal'?ORDEM_DB_ENTRIES:[];
 return threatsOnly?entries.filter(e=>e.categoria==='NPC / ameaça'):entries;
}
export const magazineFold=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();
export function filterMagazineEntries(entries,{issue='',categoria='',query=''}={}){
 return entries.filter(e=>(!issue||String(e.issue)===String(issue))&&(!categoria||e.categoria===categoria)&&(!query.trim()||magazineFold([e.nome,e.fonte,e.categoria,e.classe,e.desc].join(' ')).includes(magazineFold(query))));
}
