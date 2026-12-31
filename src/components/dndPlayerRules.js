// Consulta editorial breve. O módulo Rò é opcional e tem sua própria economia.
export const GUIDE_URL='https://drive.google.com/file/d/1InsBYV4JKhYsQLBQSdT7WcNexfUIP6co/view';
export const ARTIFICE_URL='https://drive.google.com/file/d/1i_Mg5eJLfCOUUkK4d5fnCsf1NKwKKnFr/view';
const table=(title,source,rows)=>({title,source,columns:['Regra','Consulta rápida'],rows});
export const DND_PLAYER_RULES=[
 table('Testes e combate','SRD 5.2.1 · D&D 2024',[
  ['Teste d20','d20 + modificador pertinente + proficiência, se aplicável. Iguale ou supere a CD ou a CA.'],
  ['Vantagem / desvantagem','Role dois d20 e use maior / menor. Não se acumulam; quando presentes juntas, anulam-se.'],
  ['Ataque crítico','20 natural acerta e dobra os dados de dano do ataque (não os modificadores fixos); 1 natural erra.'],
  ['Ataque de oportunidade','Use a reação ao sair voluntariamente do alcance de uma criatura hostil, quando ela puder vê-lo. Desengajar evita esse gatilho.'],
  ['Terreno difícil','Cada 1,5 m de movimento custa mais 1,5 m.'],
  ['Inspiração heroica','Permite repetir uma rolagem de dado imediatamente; deve usar o novo resultado. Só pode guardar uma.']
 ]),
 table('Recuperação e magia','SRD 5.2.1 · D&D 2024',[
  ['Descanso curto','Pelo menos 1 h; gaste dados de vida e recupere recursos que indiquem descanso curto.'],
  ['Descanso longo','Pelo menos 8 h, incluindo 6 h de sono; termina com PV e dados de vida recuperados, além de recursos aplicáveis, respeitando as condições da regra.'],
  ['Concentração','Faça salvaguarda de CON quando sofrer dano: CD 10 ou metade do dano (a maior, máximo 30). Não pode concentrar-se em dois efeitos simultaneamente.'],
  ['Magia no mesmo turno','Você só pode gastar um espaço de magia por turno para conjurar uma magia; truques e conjurações sem gastar espaço seguem suas próprias restrições de ação.'],
  ['Queda a 0 PV','Teste de morte no começo do turno: 10+ sucesso, 3 sucessos estabilizam, 3 falhas matam. 1 natural = duas falhas; 20 natural = 1 PV.']
 ]),
 table('Exploração','SRD 5.2.1 · D&D 2024',[
  ['Queda','1d6 de dano contundente a cada 3 m, até 20d6. Normalmente termina caído se sofrer dano.'],
  ['Escuridão','Área fortemente obscurecida impede a visão normal; visão no escuro depende do alcance e da descrição da característica.'],
  ['Carga','Capacidade normal = 15 × Força em libras (aproximadamente 7 × Força em kg); tamanho e efeitos especiais podem modificar.'],
  ['Sintonia','Normalmente até três itens sintonizados; confirme as exceções de classe e item.']
 ])
];
export const DND_HOMEBREW_RULES=[
 table('Coleta de monstros','Guia de Sobrevivência Rò · PDF pp. 58–59',[
  ['Antes da coleta','Defina os componentes desejados e a ordem de coleta, com suas CDs cumulativas.'],
  ['Teste de colheita','Some o resultado da avaliação ao resultado da talha; use os atributos e as perícias indicados para a criatura. Compare ao total de CD de cada componente.'],
  ['Materiais','Anote componentes obtidos, raridade e conservação. Consulte as tabelas da criatura e os limites de tempo na fonte.']
 ]),
 table('Fabricação, encantamento e forja','Guia de Sobrevivência Rò · PDF pp. 17–26',[
  ['Fabricação','Cria um item não mágico; a base de matéria-prima usual custa 1/3 do preço de compra. O guia define ferramentas, CD e duração por item.'],
  ['Encantamento','Aplica magia a um item existente; confirme receita, componentes, raridade e requisitos do conjurador.'],
  ['Forja','Une fabricação e encantamento durante a criação, com dois testes e regras próprias.'],
  ['Serviços','Artesão: 1 PO/h; encantador: 20 PO/h. Horas extras custam o dobro. Materiais são fornecidos ou cobrados à parte.']
 ]),
 table('Culinária mágica','Guia de Sobrevivência Rò · PDF pp. 2–3',[
  ['Preparo','1 h de trabalho; consumir por completo em 10 min, até 1 h após o preparo.'],
  ['Duração','8 h, salvo dissipação; ao terminar outra refeição mágica, os efeitos anteriores cessam.'],
  ['Teste','Consulte receita, raridade, ingredientes e CD. A ajuda durante o preparo altera o resultado segundo a proficiência em utensílios de cozinha, não concede vantagem automaticamente.']
 ])
];
