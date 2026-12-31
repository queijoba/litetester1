import {EXPANDED_SHIELD_MODULES} from './gmShieldExpandedModules.js';
import {EXTRA_SHIELD_TABS} from './gmShieldSupplementTabs.js';
// Módulos de consulta, não alterações automáticas nas regras das fichas.
// Páginas impressas do sumário de Sobrevivendo ao Horror, 1ª edição (2024).
const sh='https://drive.google.com/file/d/1CXTBOfII8buhmQ84HOZQr8nN9VrU-AT9/view';
const module=(id,title,description,source='',page=null,url='')=>({id,title,description,source,page,url});
const op=(id,title,description,page)=>module(id,title,description,'Sobrevivendo ao Horror',page,sh);
export const GM_MODULES={
 ordemParanormal:[
 op('sh-invest','Investigação ampliada','Consulte novas ações e eventos durante cenas de investigação.',81),
 op('sh-fear','Medo em jogo','Consulte os efeitos e a condução de cenas de terror.',87),
 op('sh-chase','Perseguições','Prepare obstáculos, decisões e consequências durante fugas e perseguições.',90),
 op('sh-stealth','Furtividade','Consulte a resolução de cenas de infiltração e detecção.',92),
 op('sh-field','Fabricação em campo','Consulte as regras de improvisação de equipamentos.',94),
 op('sh-life','Vida além da Ordem','Referência de atividades fora das missões.',94),
 op('sh-nex','NEX e experiência','Escolha se a campanha usa o modelo alternativo de progressão.',98),
 op('sh-sanity','Jogando sem Sanidade','Consulte a alternativa antes de mudar os recursos dos personagens.',104),
 op('sh-wounds','Ferimentos debilitantes','Referência para consequências físicas mais duradouras.',105),
 op('sh-map','Jogando sem mapa','Consulte o modo de combate sem grid.',106),
 op('sh-ranks','Evolução por patentes','Referência para progressão alternativa.',108),
 op('sh-limits','Limites da compreensão humana','Consulte as regras de contato com o paranormal.',113),
 op('sh-ritual','Conjuração complexa','Consulte os procedimentos e riscos adicionais.',114),
 op('sh-unknown','Rituais desconhecidos','Consulte a resolução de conjuração sem conhecimento prévio.',117),
 op('sh-disaster','Desastres paranormais','Referência para consequências de conjuração.',117),
 op('sh-narrative','Combate narrativo','Consulte o modo alternativo de resolução de conflitos.',119)],
 dragonbane:[module('db-survival','Sobrevivência e exploração','Deixe à mão descansos, viagem, fome, luz e perigos ambientais. Consulte o livro para as regras aplicáveis.'),module('db-npc','PNJs e falhas críticas','Módulo de consulta às tabelas de PNJs e consequências de rolagens do escudo.')],
 dnd5e:[module('dnd-ro-crafting','Coleta, fabricação e culinária (guia da mesa)','Regras opcionais de coleta de componentes, criação, encantamento, forja e refeições mágicas. Combine o módulo com seu grupo; não altera a ficha.','Guia de Sobrevivência Rò — material da mesa',null,'https://drive.google.com/file/d/1InsBYV4JKhYsQLBQSdT7WcNexfUIP6co/view'),module('dnd-artificer','Artífice de Eberron (5e legado)','Classe, especialidades e infusões do PDF da mesa. Confirme compatibilidade com 2024.','Eberron · Artífice (5e legado)',null,'https://drive.google.com/file/d/1i_Mg5eJLfCOUUkK4d5fnCsf1NKwKKnFr/view'),module('dnd-travel','Viagens e perigos ambientais','Referências de deslocamento, clima, visibilidade e descanso.'),module('dnd-variants','Opções do mestre','Consulte variantes de descanso, combate e criação de encontros na edição 2024 antes de adotá-las.')],
 fabula:[module('fu-travel','Viagens e descobertas','Consulte a tabela de viagens, perigos e descobertas.'),module('fu-villain','Vilões, rendição e recompensas','Acesso de consulta às tabelas de escalonamento, rendição e recompensas.')],
 '3det':[module('v-violent','Combate violento','Mantenha a referência de derrota e testes de morte disponível quando for usar combate violento.'),module('v-challenges','Desafios e metas estendidas','Referência para desafios progressivos e recuperação entre cenas.')],
 rotaZero:[module('rz-cold','Frio e sobrevivência','Consulte calor, pressão e condições do frio no mini-escudo.'),module('rz-vehicle','Veículos, rotas e entregas','Consulte recursos dos veículos, metas de rota e contratos.')],
 skyfall:[module('sky-shadow','Sombra e maldições','Acesso de consulta às mecânicas de Sombra, maldições e consequências no livro.'),module('sky-explore','Exploração e perigos','Referência de preparação de ambientes e encontros.')],
 somdas6:[module('som-duel','Confrontos e duelos','Consulte as regras de confrontos no livro do sistema.'),module('som-travel','Viagens e montarias','Deixe a referência de viagem e montarias disponível para a campanha.')],
 cyberpunkRed:[module('red-net','Netrunning','Consulte ações de rede, arquiteturas e programas.'),module('red-wounds','Ferimentos críticos e recuperação','Consulte as tabelas e procedimentos médicos.'),module('red-vehicle','Veículos e perseguições','Referência de combate e movimentação com veículos.')],
 tormenta20:[module('t20-travel','Viagens e perigos','Consulte regras de deslocamento e perigos.'),module('t20-options','Regras alternativas','Seleção de referência para variantes adotadas pelo mestre.')]
};
const opDetails={
 'sh-field':[['Materiais','A fabricação durante interlúdio depende de acesso a ferramentas e matéria-prima; sem esses recursos, o mestre pode impedir a ação.']],
 'sh-narrative':[['Distâncias','A variante simplificada usa quatro faixas: toque, curta, média e longa. Gaste o turno para mudar de faixa.'],['Disputa','Se o alvo gastar o turno para manter distância, resolva com perícias opostas apropriadas.'],['Iniciativa fixa','Bônus da perícia +3 por d20 que seria lançado; ordem decrescente, sem teste de iniciativa.']],
 'sh-invest':[['Busca obstinada','A investigação obsessiva concede um bônus no teste, mas custa 1d4 SAN na primeira utilização da cena; a perda aumenta em mais 1d4 a cada uso.'],['Recapitular','Após recontar as pistas em personagem, um teste de Intelecto DT 15 pode revelar informação nova. Depois de um sucesso, não se repete na cena.'],['Compartilhar','Explique uma pista a um aliado. O interlocutor testa Intelecto DT 15 como ação livre; no sucesso, o mestre indica a informação relevante. Um sucesso por cena.']],
 'sh-chase':[['Resolução','Teste estendido: 3 sucessos antes de 3 falhas. Use Atletismo a pé, Pilotagem em veículo ou Adestramento em montaria.'],['Esforço extra','O esforço concede um bônus e custa PV progressivos: 1d4, 2d4, 3d4 etc. por utilização na cena.'],['Atalho','Quando o ambiente permitir, aceite maior dificuldade para tentar obter dois sucessos de uma vez.']]
};
for(const tab of GM_MODULES.ordemParanormal){if(opDetails[tab.id])tab.items=opDetails[tab.id]}
for(const [key,tabs] of Object.entries(EXTRA_SHIELD_TABS))GM_MODULES[key]=[...(GM_MODULES[key]||[]),...tabs];
for(const [key,tabs] of Object.entries(EXPANDED_SHIELD_MODULES))GM_MODULES[key]=[...(GM_MODULES[key]||[]),...tabs];
export function enabledShieldModules(board,system){const allowed=new Set((GM_MODULES[system]||[]).map(m=>m.id));return (Array.isArray(board?.shieldModules?.[system])?board.shieldModules[system]:[]).filter(id=>allowed.has(id))}
export function drivePreview(url){try{const u=new URL(url);const id=u.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)\/(?:view|preview)$/)?.[1];return u.protocol==='https:'&&u.hostname==='drive.google.com'&&id?'https://drive.google.com/file/d/'+id+'/preview':''}catch{return ''}}

