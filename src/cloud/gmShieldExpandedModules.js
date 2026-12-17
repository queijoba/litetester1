// A source-linked index and original table-side reminders. Enabling a module
// displays a reference; it never changes character calculations or combat rules.
const drive=id=>'https://drive.google.com/file/d/'+id+'/view';
const ref=(id,title,source,file,page,items,kind='Consulta complementar')=>({id,title,source,url:drive(file),page,items,kind,description:kind==='Regra opcional'?'Variante: combine sua adoção com a mesa.':kind==='Homebrew'?'Material não oficial; adote somente com aprovação do mestre.':'Referência adicional para consulta durante a sessão.'});
const sh='1CXTBOfII8buhmQ84HOZQr8nN9VrU-AT9',db='1lf2LyOVpzGSFGbnhQvmCrYWG7wLre1b7',solo='1ndEjqc_LrxrR7VZyzvl4ACkNr5xJ0O3p',dnd='1B57bA4-basAogHsZLmrrm2yqjEC91bqs',high='1MyJMpZ6dGtNxHswtQGXlcHkxYuVUMUy7',natural='1fP_nr0Go8KNEPDq5Jmg61CxN5HuYZAqb',tech='1TGmxxJEexHVYs66KGfx-nl_PfVugAgSv',v='11i99R9OGPbJQohLXuCxJOkP4qlyyhs8z',grid='1Nyuqh41lpikSn_YFfHJ1Olhz-ZmyBmiE',sky='1vNRJS-kipHn0tfR9v7fc7kscxlvcfCuA',som='1T-9OGFSb9uIBT8fVMpFmvzbfkUC-32or',red='1q5Kj8vuMkUkcuR8zDGbIJreFVkUGtpWn',rz='1tjgf89WnMgOWPct7WK4ca7O__7ZOWFHS';
const make=(source,file,kind='Consulta complementar')=>(id,title,page,items)=>ref(id,title,source,file,page,items,kind);
const op=make('Sobrevivendo ao Horror',sh),dragon=make('Dragonbane • Livro de Regras',db),ds=make('Dragonbane • Sozinho em Fenda de Quedafunda',solo,'Regra opcional'),dd=make('D&D 2024 • Livro do Mestre',dnd),hf=make('Atlas High Fantasy',high),nf=make('Atlas Natural Fantasy',natural),tf=make('Atlas Techno Fantasy',tech),victory=make('3D&T Victory • Livro básico',v),gr=make('Grids e Arcas v1.0 • Lungas Neto',grid,'Homebrew'),sk=make('Skyfall RPG 1.25',sky),six=make('O Som das Seis • Ramon Mineiro (CC BY-SA 4.0: regras)',som),cp=make('Cyberpunk RED • Livro básico (tradução de fãs)',red),zero=make('Rota Zero v0.5 • material autoral',rz);
export const EXPANDED_SHIELD_MODULES={
 ordemParanormal:[
 op('sh-events','Eventos de investigação',82,[['Preparação','Anote o acontecimento, o momento de disparo e suas consequências; consulte os eventos do capítulo para a resolução.'],['Controle','Registre as rodadas restantes, pistas descobertas e alterações no cenário.'],['Exemplo: interrupção','Um personagem gasta sua ação para resolver a interrupção; caso ninguém o faça, a investigação perde uma rodada.'],['Pressão psicológica','Um dos eventos faz os investigadores perderem 1 PE a cada falha em ação de investigação até o fim da cena.']]),
 op('sh-terror','Condução de horror',63,[['Tom','Combine limites de conteúdo antes da sessão. Alterne tensão com momentos de alívio e deixe pistas suficientes para escolhas significativas.']]),
 op('sh-survivor','Sobreviventes e progressão',30,[['Consulta','Verifique os recursos da classe e as opções de evolução antes de ajustar ameaças para personagens iniciantes.']]),
 ref('as4-chaos','Regras caóticas','Arquivos Secretos #04','1k5KA26LTJJlEt231cTxR3vlL0xXWbp7f',62,[['Consulta','Separe efeitos caóticos autorizados, seus gatilhos, duração e consequências.']], 'Regra opcional'),
 ref('as5-alheios','Regras Alheias','Arquivos Secretos #05','1M3ZvMHx1-gArhv9tNFZDmID3hl-6LTWZ',52,[['Consulta','Opções de personagens e efeitos associados aos Alheios; confira pré-requisitos no capítulo.']]),
 ref('as6-panacea','Regras Intoxicantes','Arquivos Secretos #06','1WggvwQNTT5Zo9t09PG-4Ng75xuNJdJZn',64,[['Consulta','Registre os efeitos experimentais adotados e as condições de encerramento de cada efeito.']]),
 ref('as7-fe','Regulae Obscurae','Arquivos Secretos #07','11yifYTVkCfrMbO0RneYcOy1y39CwR4mQ',74,[['Consulta','Opções associadas à fé e ao horror; confira custos, requisitos e limites no material.']]),
 ref('as9-merc','Regras mercenárias','Arquivos Secretos #09','1--nf200q2p0kdFkneq2nXp4TeKWuB3it',18,[['Consulta','Organize os recursos autorizados para a equipe, os preparativos e as consequências das missões.']])
 ],
 dragonbane:[
 dragon('db-weak','Ponto fraco e armadura',null,[['Variante de ataque','Ataque com arma perfurante e perdição; em caso de acerto, ignore a armadura conforme a regra opcional.']]),
 dragon('db-mishap','Falhas críticas e medo',null,[['Consulta','Use os quadros de d6 para falhas em combate e d8 para medo já disponíveis no escudo.']]),
 dragon('db-injury','Ferimentos graves',null,[['Consulta','Use a tabela de lesões quando a regra de ferimentos graves se aplicar. Registre a duração e as penalidades.']]),
 ds('db-solo','Jogo solo e oráculos',null,[['Personagem','O suplemento concede uma habilidade heroica extra na criação; evite habilidades que exijam aliados.'],['Oráculo','Formule perguntas quando a ficção não determinar a resposta e consulte a tabela apropriada.']]),
 ds('db-solo-npc','PNJs e monstros no solo',null,[['PNJs simples','Não possuem FV nem habilidades heroicas nesse modo.'],['Monstros','Consulte as tabelas próprias de ataque solo quando aplicáveis.']]),
 ref('db-dungeon','Masmorras e armadilhas','Guia de Masmorras e Armadilhas • material adicional','135kF5i8DQwgYmTahkAkhdJ5lfVPIEvwC',null,[['Preparação','Registre salas, saídas, pistas, mecanismo de armadilha, teste e consequência.']],'Homebrew'),
 ref('db-magic','Magia intuitiva','Dragonbane • Magia Intuitiva (homebrew)','1Ru2rKvLUHQvHCU4DvNkuZDhsrWEP2bhv',null,[['Consulta','Regras alternativas de magia; confira aprendizado, custo e limites.']],'Homebrew'),
 ref('db-prof','Profissões adicionais','Dragonbane • Novas Profissões (material adicional)','1nZ6KhVVe2lSzRmN33xb312Pi-fXvwRTl',null,[['Consulta','Selecione quais profissões extras e habilidades iniciais poderão ser usadas.']],'Homebrew')
 ],
 dnd5e:[
 dd('dnd-bastion','Bastiões',null,[['Regra opcional','Bastiões são propriedades dos personagens. Disponibilizados a partir do nível 5 se o grupo adotar o subsistema.'],['Controle','Registre instalações, ordens, eventos e o turno de bastião, normalmente de sete dias.']]),
 dd('dnd-traps','Armadilhas e perigos',null,[['Preparação','Defina gatilho, forma de perceber/desarmar, CD, dano e área de efeito.']]),
 dd('dnd-environment','Efeitos ambientais',66,[['Consulta','Organize o efeito, sua duração, salvaguarda e condições impostas.']]),
 dd('dnd-curse','Maldições e contágios',null,[['Controle','Registre como a condição começou, suas consequências e o procedimento de cura.']]),
 dd('dnd-craft','Criação de itens mágicos',64,[['Consulta','A seção trata de criar novos itens para o jogo; diferencie design de item das regras de fabricação pelos personagens.']]),
 dd('dnd-encounter','Ajuste de encontros',48,[['Preparação','Use o orçamento de XP e a dificuldade da edição 2024, considerando o número de personagens e seus recursos.']]),
 dd('dnd-rewards','Evolução e recompensas',48,[['Escolha','Defina progressão por XP ou marcos, e registre recompensas e objetivos.']])
 ],
 fabula:[
 hf('fu-high-weapons','Armas personalizadas • High',106,[['Consulta','Escolha características e efeitos da arma pelo procedimento do atlas. Registre preço, tipo, requisitos e efeitos.']]),
 hf('fu-high-rare','Itens raros e artefatos • High',76,[['Consulta','Compare os itens com o nível dos heróis e o limite de recompensa. Artefatos merecem tratamento próprio na história.']]),
 hf('fu-high-afterlife','Vida após a morte',73,[['Preparação','Decida a cosmologia do cenário e como a morte, as almas e os rituais afetam a história.']]),
 hf('fu-high-villains','Vilões de alta fantasia',164,[['Controle','Anote motivações, estágios, Pontos de Ultima e condições de rendição.']]),
 nf('fu-natural-material-gen','Gerador de materiais',78,[['Controle','Registre origem, valor e uso de cada material obtido. Consulte o gerador original para resultados.']]),
 nf('fu-natural-vertical','Mundos verticais',18,[['Preparação','Considere altitude, trajetos, acesso entre níveis e perigos de exploração.']]),
 nf('fu-natural-env','Antagonistas ambientais',174,[['Preparação','Estruture a ameaça ambiental e os objetivos da cena; consulte exemplos do atlas para os valores.']]),
 nf('fu-natural-rare','Itens raros e artefatos • Natural',82,[['Consulta','Use a lista e as opções de materiais para preparar recompensas.']]),
 tf('fu-tech-group','Veículo de grupo',66,[['Controle','Registre funções, atributos e módulos do veículo, escala e recursos conforme a configuração adotada.']]),
 tf('fu-tech-net','Magia 2.0 e Rede de Almas',73,[['Consulta','Defina a relação entre tecnologia, magia e a rede do cenário antes de usar suas mecânicas.']]),
 tf('fu-tech-cyber','Cibernéticos',77,[['Consulta','Registre as modificações tecnológicas autorizadas e os efeitos correspondentes.']]),
 tf('fu-tech-space','Viagem espacial',78,[['Preparação','Defina trajetos, riscos, escala e objetivo de cada viagem.']]),
 tf('fu-tech-rare','Itens raros e artefatos • Techno',80,[['Consulta','Prepare equipamentos e recompensas tecnológicas com os limites do atlas.']])
 ],
 '3det':[
 gr('v-grid','Grid e medidas de alcance',null,[['Perto','H quadrados ou hexágonos.'],['Longe','2 × H; sem Aceleração, deslocar-se até esse alcance consome também a ação.'],['Muito longe','3 × H; exige Aceleração para deslocamento e não permite atacar no mesmo turno.'],['Exemplo','H 3: 3, 6 e 9 casas. Esta conversão é de fã, não do livro básico.']]),
 victory('v-maneuvers','Manobras adicionais',171,[['Consulta','Use a tabela nativa de manobras e os requisitos do capítulo antes de resolver movimentos e ações especiais.']]),
 victory('v-privation','Privações e desgaste',null,[['Controle','Acompanhe fome, sede, sono, esforço e as metas de Resistência; a tabela nativa reúne os valores de referência.']]),
 victory('v-magic','Magia e efeitos prolongados',null,[['Consulta','Compare custo da vantagem simulada, duração, PM e requisitos.']]),
 victory('v-inventory','Inventário e raridades',null,[['Controle','A vantagem Inventário define quantos itens comuns, incomuns e raros podem ser carregados. Consulte a tabela nativa.']]),
 victory('v-pa','Pontos de ação e opções extras',null,[['Consulta','Inspiração, poderes surpreendentes e recuperação espantosa usam PA. Registre gastos e devoluções.']])
 ],
 rotaZero:[
 zero('rz-noise','Ruído',31,[['Controle','Use o capítulo para graduar o ruído causado pelo grupo, a atenção das ameaças e as consequências.']]),
 zero('rz-mystery','Construção de mistérios',32,[['Preparação','Organize sinais, pistas, o que pode ser descoberto e o que permanece desconhecido.']]),
 zero('rz-access','Acesso restrito',33,[['Controle','Registre o local, as condições de acesso e as consequências da intrusão.']]),
 zero('rz-upgrades','Upgrades de veículos',26,[['Controle','Registre cada upgrade adquirido, o preço e o efeito na ficha veicular.']]),
 zero('rz-delivery-gen','Gerador de entregas',28,[['Preparação','Defina coleta, destino, prazo, pagamento, carga e regra especial do contrato.']]),
 zero('rz-threat-gen','Ameaças e gerador de anomalias',42,[['Preparação','Escolha comportamento, sinais, risco e uma forma de contornar a anomalia; o objetivo não precisa ser derrotá-la.'],['Gerador d6','Role quatro dados separados: sinal, regra impossível, desejo e saída.'],['Sinais (1–6)','Som repetido; luz imóvel; temperatura cai; reflexo errado; rádio chia; algo acompanha.'],['Regra (1–6)','Distância não diminui; nome muda; tempo volta; interior maior que exterior; GPS contradiz mapa; objeto ganha peso.'],['Desejo (1–6)','Ser seguido; receber um objeto; ouvir uma frase; separar o grupo; obter um nome; chegar a um lugar.'],['Saída (1–6)','Apagar uma luz; deixar algo para trás; mudar de rota; permanecer juntos; usar identidade falsa; falhar de propósito.'],['Finalização','Pressão 1–3, defesa e consequência. Antecipe uma pista da saída.']]),
 zero('rz-operation','Ficha operacional e turno',30,[['Controle','Acompanhe segmentos, recursos, deslocamento e eventos de cada turno.']])
 ],
 skyfall:[
 sk('sky-catharsis','Catarse',21,[['Intervenção','Antes de o mestre anunciar o resultado, gaste Catarse para somar ou subtrair 1d6 de um teste ou dano. Escolha o sinal antes de rolar.'],['Limite','Até 5 pontos; se ganhar além do limite, repasse o ponto a outro personagem envolvido.'],['Ênfase temporária','Ação livre: converta pontos de Catarse em pontos temporários de Ênfase na proporção de 1 para 1.']]),
 sk('sky-emphasis','Ênfase',23,[['Modificações','O gasto adicional em modificações de magia ou habilidade não pode exceder a proficiência; o custo básico é separado.'],['Tipos','ADICIONA pode admitir repetição; MUDA normalmente não se repete; REMOVE retira uma característica conforme o efeito.']]),
 sk('sky-points','Pontos de Sombra',24,[['Controle','Acompanhe os pontos disponíveis e as consequências conforme a regra do livro.']]),
 sk('sky-challenge','Cenas de desafio',47,[['Preparação','Defina objetivo, obstáculos, progresso e consequências.']]),
 sk('sky-social','Interação social',53,[['Preparação','Defina a intenção, as atitudes dos PNJs e o resultado possível.']]),
 sk('sky-rest','Cenas de descanso',60,[['Consulta','Registre a modalidade de descanso e recursos recuperados.']]),
 sk('sky-curses','Maldições',111,[['Controle','Consulte os efeitos próprios de Aetherídeos, Górgons, Retornados e Sombrios; mantenha-os vinculados às fichas.']])
 ],
 somdas6:[
 six('som-sina','Cartas de Sina',53,[['Uso','Gaste uma carta para repetir um teste ou reduzir dano recebido em 1d6. É permitido ajudar um companheiro da mesma maneira.'],['Limites','Até duas cartas recebidas por personagem por sessão; devolva as cartas restantes ao baralho ao final.']]),
 six('som-torment','Tormento',28,[['Controle','Registre o Tormento do personagem e quando interfere nas cenas.']]),
 six('som-mount','Montarias e equipamento',44,[['Consulta','Acompanhe as características da montaria e o equipamento transportado.']]),
 six('som-duel-extra','Duelos: resolução',68,[['Consulta','Use o procedimento próprio de duelo, distinto da resolução geral de combate.']]),
 six('som-npcs','Canalhas, patifes e PDJs',80,[['Preparação','Consulte os perfis de oposição e aliados do capítulo; ajuste a cena ao grupo.']]),
 six('som-other','Outras regras',72,[['Consulta','Procedimentos adicionais do livro, sem misturar regras de outros sistemas.']]),
 ref('som-homebrew','Regras de fã — Som das Seis','Homebrew Som das Seis','1rSxDGHkJsQyt0B_OFgr7JM-VMZm9Wwqf',null,[['Consulta','Adote somente as alterações que a mesa aprovar; compare com o texto original.']],'Homebrew')
 ],
 cyberpunkRed:[
 cp('red-humanity','Humanidade e ciberpsicose',230,[['Controle','Acompanhe Humanidade atual e máxima; implantes e terapia podem alterar os limites.']]),
 cp('red-therapy','Terapia e recuperação',229,[['Consulta','Verifique custo, duração e recuperação conforme o tratamento; não confunda Humanidade com PV.']]),
 cp('red-net-arch','Arquiteturas de rede',209,[['Preparação','Defina andares, senhas, arquivos, pontos de controle, programas e ICE.']]),
 cp('red-roles','Multiclasse e habilidades de função',143,[['Consulta','Confira os requisitos para obter outra função e a progressão de seus graus.']]),
 cp('red-reputation','Reputação',193,[['Controle','Registre os feitos reconhecidos e o efeito da reputação em interações.']]),
 cp('red-markets','Mercados noturnos',337,[['Preparação','Use a referência de disponibilidade de itens e categorias de preço.']]),
 cp('red-living','Custo de vida e trabalho',381,[['Controle','Registre aluguel, estilo de vida, renda e despesas recorrentes.']]),
 cp('red-trauma','Trauma Team e estabilização',222,[['Consulta','Diferencie estabilização, recuperação natural, tratamento de lesões e serviço contratado.']]),
 cp('red-beats','Estrutura de sessões (Beat Charts)',387,[['Preparação','Organize cenas, revelações, conflitos e consequências para o trabalho dos edgerunners.']])
 ],
 tormenta20:[]
};
