// Sobrevivendo ao Horror pp. 30–32; Livro Básico, Personagens de NEX 0%.
export const ORDEM_CLASSES=['Mundano','Sobrevivente','Combatente','Especialista','Ocultista'];
export const isPreNex=classe=>['Mundano','Sobrevivente'].includes(classe);
export const survivorStage=value=>Math.min(5,Math.max(1,Math.trunc(Number(value)||1)));
export const SURVIVOR_MILESTONES=['Empenho','Primeira habilidade da trilha','Aumento de atributo','Segunda habilidade da trilha','Cicatrizado'];
export function normalizeOrdemProgression(bio={}){
 const pre=isPreNex(bio.classe);
 return {...bio,nex:pre?0:Math.max(0,Number(bio.nex??5)||0),nivelExperiencia:pre?0:Math.max(1,Number(bio.nivelExperiencia??1)||1),estagio:survivorStage(bio.estagio)};
}
// Classe é uma escolha explícita, sem apagar habilidades, origens ou recursos.
// A transição de NEX 0 para agente oferece NEX 5 e nível 1; demais valores são editáveis.
export function changeOrdemClass(data,classe){
 const prior=data.bio||{},pre=isPreNex(prior.classe),nextPre=isPreNex(classe); const separate=progressionMode(data)!=='classic';
 return {...data,bio:normalizeOrdemProgression({...prior,classe,nex:nextPre?0:pre?(separate?0:5):prior.nex,nivelExperiencia:nextPre?0:pre?1:prior.nivelExperiencia})};
}

// NEX clássico avança em marcos; 99% é o último marco regular.
export const CLASSIC_NEX=Object.freeze([...Array.from({length:19},(_,i)=>(i+1)*5),99]);
export const EXPERIENCE_LEVELS=Object.freeze(Array.from({length:20},(_,i)=>i+1));
export const progressionMode=data=>data?.opcionais?.evolucaoPatentes?'patentes':data?.opcionais?.nivelExperiencia?'experiencia':'classic';
export const clampExposure=value=>Math.min(100,Math.max(0,Math.trunc(Number(value)||0)));
export const experienceLevel=value=>Math.min(20,Math.max(1,Math.trunc(Number(value)||1)));
export const classicNexAtLevel=level=>CLASSIC_NEX[experienceLevel(level)-1];
export const classicLevelAtNex=nex=>nex>=99?20:Math.max(1,Math.min(19,Math.floor(Number(nex)/5)||1));
// Preserve valores importados, inclusive campanhas com regras próprias: não arredondar automaticamente.
export function classicNexChoices(value,classe){
 const n=Number(value??5);
 return [...new Set([...CLASSIC_NEX,...(Number.isFinite(n)?[n]:[])])].sort((a,b)=>a-b);
}
export const SURVIVOR_STAGE_GUIDE=[
 {stage:1,name:'Empenho',note:'1 PE por +2 em um teste de perícia.'},
 {stage:2,name:'Trilha I',note:'Escolha Durão, Esperto ou Esotérico e registre a primeira habilidade.'},
 {stage:3,name:'Atributo +1',note:'Escolha um atributo; esse aumento não ultrapassa 3. Revise os recursos dependentes.'},
 {stage:4,name:'Trilha II',note:'Registre a segunda habilidade da trilha escolhida.'},
 {stage:5,name:'Cicatrizado',note:'Escolha um perigo de um elemento que causou trauma (−1d20 em resistência contra ele). Uma vez por sessão, como reação, sacrifique permanentemente 1 PV para ignorar dano mental ou gasto de PE, ou 1 PE para reduzir dano físico pela metade.'}
];
export function survivorReference(attributes={},stage=1){
 const n=survivorStage(stage)-1;
 return {pv:8+(Number(attributes.vig)||0)+2*n,pe:2+(Number(attributes.pre)||0)+n,san:8+2*n,treinadas:1+(Number(attributes.int)||0),limitePe:1};
}
export const EXPOSURE_EVENTS=[
 {name:'Branda',change:0,description:'Contato indireto, por exemplo por meio de relatos.'},
 {name:'Moderada',change:1,description:'Contato concreto com o paranormal.'},
 {name:'Profunda',change:2,description:'Encontro direto com manifestação de grande impacto.'},
 {name:'Total',change:5,description:'Exposição extrema, definida pelo mestre.'},
 {name:'Aprender ritual',change:null,description:'Some o número do círculo do ritual, quando aplicável.'}
];
export function nextClassicNex(nex){return CLASSIC_NEX.find(n=>n>Number(nex))??null}
