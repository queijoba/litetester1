import React,{useEffect,useState} from 'react';
import {GM_SHIELD_TABLES} from '../cloud/gmShieldTables.js';
import {DND_XP,SKY_XP,SKY_FEATURES,SOM_LEVELS,FABULA_LEVELS,proficiency,dndMilestones,dndSlots} from './playerProgression.js';
const t=(title,columns,rows)=>({title,columns,rows});
const p=(title,rows)=>t(title,['Ação / marco','Referência'],rows);
const from=(system,names)=> (GM_SHIELD_TABLES[system]||[]).filter(x=>names.includes(x.title));
export const ACTIONS={
 dnd5e:[p('Economia de turno',[['Movimento','Até o deslocamento; pode ser dividido antes e depois da ação.'],['Ação','Uma por turno: Atacar, Correr, Desengajar, Esquivar, Ajudar, Esconder, Influenciar, Magia, Preparar, Procurar, Estudar, Utilizar.'],['Ação bônus','Uma, somente se uma regra permitir.'],['Reação','Uma até o início do próximo turno, conforme gatilho.'],['Interação','Interação simples com objeto durante movimento ou ação, conforme regra.']])],
 ordemParanormal:from('ordemParanormal',['Ações por turno','Ações de defesa','Manobras']),
 skyfall:[p('Turno de combate',[['Ação','Ataques, magias, interação e ações especiais conforme habilidade.'],['Movimento','Desloque-se conforme seu deslocamento.'],['Ação bônus','Uma por turno se a habilidade permitir.'],['Reação','Conforme gatilho e limite da regra.'],['Ação livre','Interações rápidas permitidas pelo mestre.']])],
 fabula:from('fabula',['Ações de conflito','Testes e dificuldades','Oportunidades']),
 dragonbane:from('dragonbane',['Manobras e ações','Tempo e descansos']),
 '3det':from('3det',['Ações e movimento','Manobras de combate','Ação e recuperação']),
 somdas6:[p('Economia do turno',[['Ações','1 + Agilidade por turno; distribua entre ataques, movimento e outras ações.'],['Movimento','Até 10 passos por ação.'],['Mirar','2 ações adicionais: +1 ao teste de Combate, no máximo.'],['Surpresa','−2 à Defesa contra primeiro ataque inesperado.']])],
 rotaZero:from('rotaZero',['Metas e recursos','Armas e dano','Colapso e sobrevivência']),
 cyberpunkRed:[p('Turno de combate',[['Movimento','Até MOVE conforme escala e terreno.'],['Ação','Atacar, correr, estabilizar, recarregar, sacar, segurar ação, usar habilidade ou objeto.'],['Teste','1d10 + atributo + perícia; 10 soma outro d10, 1 subtrai outro d10.'],['NET','Netrunners escolhem ações NET ou ação no mundo real conforme Interface.']])],
 guardioesLimbo:[p('Testes e desafios',[['Teste','Compare o maior d6 de cada reserva; vitória, empate com consequência ou falha.'],['Esperança','Pode acrescentar d6; não ganha Esperança no mesmo teste em que a gastar.'],['Ajuda','Acrescenta d6 e pode compartilhar consequências; limite de três dados.'],['Desafios','Relógios de 3, 5, 8 ou 13 segmentos.']])]
};
function Table({table,current}){return <section><h3>{table.title}</h3><div className="pjl-ref-table-scroll"><table><thead><tr>{table.columns.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{table.rows.map((row,i)=><tr key={i} aria-current={typeof row[0]==='number'&&row[0]===current?'true':undefined}>{row.map((v,j)=><td key={j}>{String(v??'—')}</td>)}</tr>)}</tbody></table></div></section>}
function DndProgress({data,current}){
 const [catalog,setCatalog]=useState(null),[choice,setChoice]=useState('');
 useEffect(()=>{let active=true;Promise.all([import('../systems/dnd5e/classPanels.js'),import('./dndLibraryFilters.js')]).then(([a,b])=>{if(active){setCatalog({classes:a.DND_AVAILABLE_CLASSES,filter:b.getDndLibraryEntries});const c=a.DND_AVAILABLE_CLASSES.find(x=>x.label===data.bio?.classe||x.id===data.bio?.classe);setChoice(c?.id||'')}}).catch(()=>{if(active)setCatalog({classes:[],filter:()=>[]})});return()=>{active=false}},[data.bio?.classe]);
 const features=catalog&&choice?catalog.filter({tab:'classe',classId:choice}).filter(({entry})=>entry.classId===choice&&entry.categoria!=='Infusão'):[];
 const activeClass=catalog?.classes.find(x=>x.id===choice);
 const subclass=activeClass?.label===data.bio?.classe?data.bio?.subclasse:'';
 const sub=catalog&&choice&&subclass?catalog.filter({tab:'subclasse',classId:choice,subclass}):[];
 const rows=DND_XP.map((xp,i)=>{const names=[...features,...sub].filter(({entry})=>Number(entry.nivelMinimo||1)===i+1).map(({name,entry})=>entry.nome||name);const extra=(choice?dndMilestones(choice,i+1):[]).filter(m=>!(m==='Talento / melhoria de atributo'&&names.some(n=>/melhoria de atributo|aprimoramento de atributo/i.test(n)))&&!(m==='Talento de Dádiva Épica'&&names.some(n=>/dádiva épica/i.test(n)))&&!(m==='Escolha de subclasse'&&names.some(n=>/subclasse/i.test(n))));return [i+1,xp,'+'+proficiency(i+1),[...new Set([...names,...extra])].join(' · ')||'—']});
 return <><label>Classe <select value={choice} onChange={e=>setChoice(e.target.value)}><option value="">Selecione a classe</option>{catalog?.classes.map(c=><option key={c.id} value={c.id}>{c.label}{c.edition?' ('+c.edition+')':''}</option>)}</select></label><Table current={current} table={t('Experiência e referências por nível',['Nível','XP acumulado','Prof.','Características / opções do catálogo'],rows)}/>{['bardo','clerigo','druida','feiticeiro','mago','paladino','patrulheiro','bruxo','artifice'].includes(choice)&&<Table current={current} table={t('Espaços de magia por nível',['Nível','Espaços (1º círculo em diante)'],DND_XP.map((_,i)=>[i+1,dndSlots(choice,i+1)]))}/>}<p>Opções alternativas não são ganhos simultâneos. Consulte os requisitos, a tabela da classe, magias conhecidas, preparadas, e multiclasses. Subclasse da ficha: {subclass||'não selecionada'}.</p></>
}
function SkyProgress({data,current}){const [choice,setChoice]=useState(Object.keys(SKY_FEATURES).find(c=>c.toLowerCase()===String(data.bio?.classe||'').toLowerCase())||'Combatente');return <><label>Classe <select value={choice} onChange={e=>setChoice(e.target.value)}>{Object.keys(SKY_FEATURES).map(c=><option key={c}>{c}</option>)}</select></label><Table current={current} table={t('Níveis de '+choice,['Nível','XP acumulado','Prof.','PE máx.','Ganhos da classe'],SKY_XP.map((xp,i)=>[i+1,xp,'+'+proficiency(i+1),3*(i+1),SKY_FEATURES[choice][i]]))}/><p>Consulte PV, ganhos da trilha e talentos da classe no Livro Básico 1.25, pp. 131–149.</p></>}
export const OTHER_PROGRESS={
 skyfall:Object.keys(SKY_FEATURES).map(choice=>t('Níveis de '+choice,['Nível','XP acumulado','Prof.','PE máx.','Ganhos da classe'],SKY_XP.map((xp,i)=>[i+1,xp,'+'+proficiency(i+1),3*(i+1),SKY_FEATURES[choice][i]]))),
 fabula:[t('Níveis 5–50',['Nível','Custo','Ganhos'],FABULA_LEVELS),p('Regras de evolução',[['Experiência','Gaste 10 EXP para subir um nível, no máximo uma vez por sessão.'],['Classes','Invista o nível em uma classe e adquira/avance uma habilidade.'],['Domínio','Classe no nível 10: habilidade heroica pertinente aos requisitos.'],['Limite','Até três classes não dominadas simultaneamente.']])],
 somdas6:[t('Níveis e experiência',['Nível','XP acumulado','Ganhos'],SOM_LEVELS),p('Experiência',[['Fim da sessão','1 XP por resposta positiva às cinco perguntas de experiência.'],['Fonte','Livro básico, pp. 34–35.']])],
 dragonbane:[p('Avanço de perícias',[['Durante a sessão','Marque a perícia em resultados Dragão ou Demônio.'],['Fim da sessão','Marque perícias adicionais conforme as perguntas de avanço.'],['Teste de avanço','Role d20: acima do valor atual, aumente a perícia em 1; limite 18.'],['Habilidades heroicas','Consulte as condições de aquisição e os requisitos de cada habilidade.'],['Níveis','Não há tabela de níveis de personagem.']])],
 '3det':[p('Progressão por pontos',[['Experiência','10 XP equivalem a 1 ponto de personagem.'],['Evolução','Use pontos para aumentar atributos, comprar vantagens ou perícias conforme seus custos e limites.'],['Marcos','O mestre premia objetivos e conquistas; não há níveis fixos de classe.']])],
 rotaZero:[p('Evolução da rota',[['Contratos','Ganhe créditos e acompanhe entregas e despesas.'],['Equipamento','Invista em suprimentos, ferramentas e reparos.'],['Veículo','3 espaços básicos; 4º espaço: 50 créditos.'],['Upgrades','Pneus 24 cr; tanque 32 cr; aquecimento 28 cr; guincho 26 cr; faróis 20 cr.'],['Fonte','Rota Zero v0.5, pp. 26–27. Não há tabela fixa de níveis.']])],
 cyberpunkRed:[t('Custo em PI para alcançar o próximo grau',['Grau','Perícia','Perícia ×2','Papel'],Array.from({length:10},(_,i)=>[i+1,20*(i+1),40*(i+1),60*(i+1)])),p('Progressão por pontos',[['PI','Adquiridos ao fim das sessões de acordo com desempenho e estilo de jogo.'],['Limites','Avance um grau de cada vez; teto 10. Consulte requisitos de papel e multiclasses.']])],
 guardioesLimbo:[p('Evolução narrativa',[['Esperança','Ganho por sucesso sem gastar Esperança no teste.'],['Sonhos / pesadelos','Acompanhe relógios de 8 segmentos.'],['Desafios','Progresso conforme a resolução de obstáculos de 3/5/8/13 segmentos.'],['Arquétipos','Consulte habilidades, coleções e postos conforme a história. Não há XP por nível.']])]
};
export default function SystemPlayerAid({data,tab}){
 const system=data.system,current=Number(data.nivel??data.bio?.nivel??data.level);
 if(tab==='actions'){const tables=ACTIONS[system]||[];return tables.length?<>{tables.map((table,i)=><Table key={i} table={table}/>)}</>:<p>Consulte as ações nas regras do sistema.</p>}
 if(data.type!=='pc')return <p>Ameaças usam a classificação e recursos de seu bloco; não recebem automaticamente os benefícios de níveis do personagem jogador.</p>;
 if(system==='dnd5e')return <DndProgress data={data} current={current}/>;
 if(system==='skyfall')return <SkyProgress data={data} current={current}/>;
 return <>{(OTHER_PROGRESS[system]||[]).map((table,i)=><Table key={i} table={table} current={current}/>)}<p>Consulta de regras: nenhuma escolha, gasto ou evolução é aplicada automaticamente.</p></>;
}

