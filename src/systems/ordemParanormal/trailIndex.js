// Referências curtas. A página impressa e a fonte acompanham cada escolha.
const sah='Sobrevivendo ao Horror';
const agentSteps=[10,40,65,99];
function track(id,nome,classe,pagina,desc,steps,requisito=''){
 const survivor=classe==='Sobrevivente';
 const progressao=steps.map(([name,note,page],i)=>({
  ...(survivor?{estagio:[2,4][i]}:{nex:agentSteps[i]}),
  nome:name,desc:note,pagina:page||pagina
 }));
 return {id,tipo:'trilha',nome,classe,fonte:sah,pagina,desc,progressao,requisito,custo:'',
  bibliotecaOrigem:'pj-op-official-index',nexMinimo:survivor?0:10,...(survivor?{estagioMinimo:2}:{})};
}
export const SAH_AGENT_TRAILS=[
 track('op-sah-agente-secreto','Agente Secreto','Combatente','15–16','Identidades de cobertura, influência e investigação.',[
  ['Carteirada','Escolha Diplomacia ou Enganação. Receba treino ou, se já tiver, +2 na perícia.','15'],
  ['O Sorriso','Use sua experiência em situações sociais para obter informações.','16'],
  ['Método Investigativo','Aplique seu treinamento na coleta de pistas.','16'],
  ['Multifacetado','Escolha as habilidades permitidas pela trilha e confira seus requisitos.','16']]),
 track('op-sah-cacador','Caçador','Combatente','16–17','Encontre pistas da criatura e aproveite o que descobriu sobre ela.',[
  ['Rastrear o Paranormal','Confira o treino em Sobrevivência e os benefícios ao rastrear criaturas.','16'],
  ['Estudar Fraquezas','Use pistas ligadas à presa para identificar vulnerabilidades.','16'],
  ['Atacar das Sombras','Confira como movimento e ataques afetam sua furtividade.','17'],
  ['Estudar a Presa','Aplique o conhecimento reunido sobre a ameaça.','17']]),
 track('op-sah-monstruoso','Monstruoso','Combatente','17–21','A transformação depende do elemento escolhido. Consulte também as alterações por exposição e o desfecho da trilha.',[
  ['Ser Amaldiçoado','Escolha o elemento da transformação e anote os primeiros efeitos.','17–18'],
  ['Ser Macabro','Registre as mudanças da segunda etapa para o elemento escolhido.','18–19'],
  ['Ser Assustador','Confira os efeitos da transformação específicos do seu elemento.','19–20'],
  ['Ser Aterrorizante','Revise com o mestre a transformação final e as consequências para o personagem.','20–21']]),
 track('op-sah-bibliotecario','Bibliotecário','Especialista','23','Pesquisa e aplicação prática de conhecimentos em cena.',[
  ['Conhecimento Prático','Por 2 PE, altere o atributo-base de um teste permitido. Exclui Luta e Pontaria.'],
  ['Leitor Contumaz','Confira como aproveitar a leitura em testes.'],
  ['Rato de Biblioteca','Use sua experiência para localizar informações.'],
  ['A Força do Saber','Aumente INT em 1, reveja o total de PE e escolha a perícia beneficiada.']]),
 track('op-sah-perseverante','Perseverante','Especialista','24','Improviso e sobrevivência em situações de risco.',[
  ['Soluções Improvisadas','Procure uma alternativa ao falhar em um teste.'],
  ['Fuga Obstinada','Aplique seu instinto de sobrevivência durante a fuga.'],
  ['Determinação Inquestionável','Consulte o benefício ao insistir em uma situação crítica.'],
  ['Só Mais um Passo...','Confira quando é possível continuar agindo no limite.']]),
 track('op-sah-muambeiro','Muambeiro','Especialista','25','Recursos, reparos e fabricação em campo.',[
  ['Mascate','Registre seu ofício e as escolhas de equipamento.'],
  ['Fabricação Própria','Reduza o tempo de fabricação e confira quais itens se beneficiam.'],
  ['Laboratório de Campo','Aplique as novas opções de reparo e fabricação.'],
  ['Achado Conveniente','Confira qual item pode ser encontrado entre seus materiais.']]),
 track('op-sah-exorcista','Exorcista','Ocultista','27–28','Fé, percepção do paranormal e resistência.',[
  ['Revelação do Mal','Verifique seu treino em Religião e os benefícios para perceber sinais do paranormal.','27'],
  ['Poder da Fé','Aplique os benefícios relacionados à sua fé.','27'],
  ['Parareligiosidade','Confira as opções de conjuração ligadas à sua religião.','27'],
  ['Chagas da Resistência','Ao chegar a zero SAN, confira a opção de gastar PV para resistir.','28']]),
 track('op-sah-possuido','Possuído','Ocultista','28–29','Um vínculo com uma entidade e seus efeitos ao longo da progressão.',[
  ['Poder Não Desejado','Registre o vínculo e os recursos ligados à entidade.','28'],
  ['As Sombras Dentro de Mim','Revise os efeitos da presença da entidade no seu corpo.','28'],
  ['Ele Me Ensina','Confira as habilidades que a entidade pode ensinar.','28'],
  ['Tornamo-nos Um','Registre o benefício da união conforme o elemento.','28–29']]),
 track('op-sah-parapsicologo','Parapsicólogo','Ocultista','29','Apoio psicológico e estudo de manifestações mentais.',[
  ['Terapia','Confira a recuperação mental de quem recebe o atendimento.'],
  ['Palavras-chave','Combine técnicas psicológicas e paranormais para ajudar um aliado.'],
  ['Reprogramação Mental','Confira com o alvo a escolha de poder e seus requisitos.'],
  ['A Sanidade Está Lá Fora','Consulte os benefícios avançados da terapia.']],'Treinado em Profissão (psicólogo)')
];
const fixes=[
 track('op-ref-41','Durão','Sobrevivente','31','Proteção e força física. Progressão por estágio.',[
  ['Durão','Receba 4 PV no estágio 2 e mais 2 PV no estágio 3. Ajuste manual.'],
  ['Pancada Forte','Gaste 1 PE para acrescentar um dado ao teste de ataque.']]),
 track('op-ref-42','Esperto','Sobrevivente','32','Perícias e versatilidade. Progressão por estágio.',[
  ['Esperto','Escolha mais uma perícia para treinar.'],
  ['Entendido','Escolha duas perícias treinadas, exceto Luta e Pontaria. Em uma delas, 1 PE acrescenta 1d4 ao teste.']]),
 track('op-ref-43','Esotérico','Sobrevivente','32','Contato inicial com o paranormal. Progressão por estágio.',[
  ['Esotérico','Gaste uma ação padrão e 1 PE para perceber energias paranormais. O mestre determina as informações.'],
  ['Iniciado','Escolha e registre um ritual de primeiro círculo.']])
];
const archive={
 'op-as04-18':{pagina:'69',steps:[
  ['Meus Bebês','Confira o treinamento em Profissão e o equipamento inicial de missão.'],
  ['O Calor do Momento','Improviso em cena. Confira o custo conforme a categoria do item.'],
  ['Fogo Amigo','Confira a interação com o poder Perito em Explosivos.'],
  ['Memória Muscular','Consulte os efeitos avançados e a errata do suplemento.']]},
 'op-as-complemento-09-038':{pagina:'40',steps:[
  ['CQB','Verifique o treino prévio em Pontaria e Luta antes de aplicar o benefício.'],
  ['Entrada Explosiva','Bônus situacional de especialista na entrada em combate.'],
  ['Proteger Reféns','Use a reação para proteger um refém em alcance. Confira o custo e os limites.'],
  ['Alvo-prioritário','Identifique o VD e confira com o mestre os efeitos sobre o alvo escolhido.']]}
};
export function reviewTrail(entry){
 if(entry.tipo!=='trilha')return entry;
 const fixed=fixes.find(x=>x.id===entry.id);
 if(fixed)return fixed;
 const extra=archive[entry.id];
 if(!extra)return entry;
 return {...entry,pagina:extra.pagina,progressao:extra.steps.map(([nome,desc],i)=>({nex:agentSteps[i],nome,desc,pagina:extra.pagina}))};
}
