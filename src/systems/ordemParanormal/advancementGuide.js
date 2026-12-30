// Livro Básico v1.3, tabelas 1.3–1.5. Sobrevivendo ao Horror, tabelas 2.7–2.9.
// As referências abaixo nunca concedem habilidades ou substituem as escolhas do jogador.
import {ORDEM_LIBRARY_CATALOG} from './libraryCatalog.js';
import {CLASSIC_NEX,progressionMode} from './progression.js';
import {ordemResourceBase} from './automation.js';
import {currentTrail,CUSTOM_TRAIL,matchesTrailClass,stepState} from './trailRules.js';

const trails=ORDEM_LIBRARY_CATALOG.filter(x=>x.tipo==='trilha');
const baseTraining={Combatente:2,Especialista:5,Ocultista:3};
const levels=[5,25,55,85],steps=[10,40,65,99];

export function progressBenefit(data,{nex,rank,stage}){
 const b=data.bio||{},c=b.classe,byRank=Number.isInteger(rank),classic=progressionMode(data)==='classic';
 const titles=[],notes=[];
 const add=(title,note)=>{titles.push(title);if(note)notes.push(note)};
 const choice=currentTrail(data,trails),trail=trails.find(x=>x.id===choice&&matchesTrailClass(x,c));
 const pd=byRank||data.status?.recursoMental==='pd',pool=pd?'PD':'PE';
 const at=byRank?[0,-1,1,2,3][rank]:levels.indexOf(nex);
 const result=()=>({title:titles.join(' · '),notes});
 function trailBenefit(indices){
  const found=indices.map(i=>trail?.progressao?.find(x=>stage?x.estagio===stage:x.nex===steps[i]));
  const names=found.map((x,j)=>x?.nome||'Trilha '+['I','II','III','IV'][indices[j]]);
  if(!trail){
   if(choice===CUSTOM_TRAIL) add(names.join(' ou ')+' · MOD','Consulte os benefícios de '+(b.trilha||'sua trilha personalizada')+' com o mestre. Registre-os manualmente.');
   else add(names.join(' ou '),choice?'A trilha atual pertence a outra classe. Confira o campo Trilha.':'Escolha uma trilha na aba Agente para consultar o nome e o efeito desta habilidade.');
   return;
  }
  add(names.join(' ou '),indices.length>1?'Escolha apenas uma destas habilidades de '+trail.nome+'.':'Trilha de '+trail.nome+'.');
  for(const x of found.filter(Boolean)){
   const state=stepState(trail,x,data);
   notes.push(x.nome+' · '+state.status+'. '+(x.desc||'')+' '+trail.fonte+', p. '+(x.pagina||trail.pagina)+'.');
   if(state.ready)notes.push('Para registrar, abra Poderes & Rituais → Marcos da trilha.');
  }
 }
 if(stage){trailBenefit([stage===2?0:1]);return result()}
 if(!byRank&&!CLASSIC_NEX.includes(nex)){add('Marco personalizado','O livro não define um benefício de classe neste valor. Confira a regra da mesa.');return result()}
 if(!Object.hasOwn(baseTraining,c)){add('Selecione a classe');return result()}
 if(at>=0){
  const cost=(byRank?1:2)+at;
  if(c==='Combatente')add('Ataque Especial +'+(at+1)*5+' ('+cost+' '+pool+')','Bônus máximo disponível. Divida-o entre ataque e dano em parcelas de +5. Você pode usar uma versão de custo menor já liberada.');
  if(c==='Especialista'){
   if(at===0)add('Eclético','Ao fazer um teste sem treinamento, você pode gastar 2 '+pool+' para ser considerado treinado nesse teste.');
   add('Perito +1d'+(6+at*2)+' ('+cost+' '+pool+')','Use em uma de suas duas perícias de Perito. Luta e Pontaria não podem ser escolhidas.');
  }
  if(c==='Ocultista')add((at===0?'Escolhido pelo Outro Lado · ':'')+(at+1)+'º círculo','Você pode escolher rituais até o '+(at+1)+'º círculo.');
 }
 const power=byRank?rank>0:[15,30,45,60,75,90].includes(nex);
 if(byRank?[1,3].includes(rank):[20,50,80,95].includes(nex)){
  add('+1 atributo','Escolha um atributo. O máximo por esse aumento é '+(byRank?4:5)+'.');
  if(!byRank&&nex===50){
   add('Versatilidade','Escolha um poder da classe ou a primeira habilidade de outra trilha da mesma classe.');
   if(classic)add('Conexão','Escolha um elemento de forma permanente. A afinidade surge ao ganhar o próximo poder paranormal.');
  }
 }
 if(byRank?[2,4].includes(rank):[35,70].includes(nex)){
  const count=Math.max(0,baseTraining[c]+(Number(data.atributos?.int)||0));
  add('Treinamento · '+count+(count===1?' perícia':' perícias'),'Suba um grau em cada perícia selecionada, de treinado para veterano ou de veterano para expert. Quantidade calculada com '+baseTraining[c]+' + INT atual.');
 }
 if(!byRank&&c==='Especialista'&&[40,75].includes(nex))add('Engenhosidade · '+(nex===40?'veterano':'expert'),'Ao usar Eclético, gaste mais '+(nex===40?2:4)+' '+pool+' para alcançar esse grau no teste.');
 if(power)add('Poder de '+c.toLowerCase(),'Escolha um poder para o qual cumpra os pré-requisitos. A seleção é manual.');
 if(byRank&&rank>=2)trailBenefit(rank===4?[2,3]:[rank-2]);
 if(!byRank&&steps.includes(nex))trailBenefit([steps.indexOf(nex)]);
 if(c==='Ocultista'){
  const index=byRank?rank:CLASSIC_NEX.indexOf(nex),amount=index===0?3:byRank?2:1;
  const circle=byRank?[1,1,2,3,4][rank]:levels.filter(v=>nex>=v).length;
  add((index===0?'':'+')+amount+(amount===1?' ritual':' rituais'),'Escolha até o '+circle+'º círculo. Total pela classe até aqui, sem extras ou substituições de trilha, é de '+(3+index*(byRank?2:1))+' rituais. Registre as escolhas em Poderes & Rituais.');
 }
 return result();
}

// Totais calculados com a mesma fórmula usada na ficha; não simula escolhas de atributo.
export function progressResourceGains(data,bio,previousBio=null){
 const ref=patch=>ordemResourceBase({...data,bio:{...data.bio,...patch}});
 const now=ref(bio),previous=previousBio===null?null:ref(previousBio);
 return Object.fromEntries(['pv','pe','san','pd','limit'].map(key=>{
  const total=now[key]??null,prior=previous?.[key];
  return [key,{total,gain:typeof total==='number'&&typeof prior==='number'?total-prior:null}];
 }));
}
// Sobrevivendo ao Horror, pp. 98–103. Progressão de exposição independente da classe.
export const INDEPENDENT_EXPOSURE_MILESTONES=[
 [25,'Ocultismo e alteração','Permite testes de Ocultismo sem treino ou +2 se treinado. Escolha uma perícia social para sofrer −5: Diplomacia, Enganação ou Intimidação.'],
 [35,'Aumento de PE e alteração','Some um atributo diferente de Presença aos PE máximos. Escolha Atletismo, Fortitude ou Reflexos para receber −5.'],
 [50,'Afinidade elemental','Ao Transcender novamente, escolha o elemento da afinidade.'],
 [60,'Alteração elemental I','O elemento da afinidade determina benefícios e penalidades. Consulte Sangue ou Morte (p. 100), Conhecimento (p. 101) ou Energia (p. 102).'],
 [75,'Alteração elemental II','Novos efeitos de afinidade, geralmente cumulativos. Consulte pp. 100–103.'],
 [90,'Alteração elemental III','Última alteração de afinidade. Consulte pp. 100–103.']
];
