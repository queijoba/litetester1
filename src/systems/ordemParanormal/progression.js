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
 const prior=data.bio||{},pre=isPreNex(prior.classe),nextPre=isPreNex(classe);
 return {...data,bio:normalizeOrdemProgression({...prior,classe,nex:nextPre?0:pre?5:prior.nex,nivelExperiencia:nextPre?0:pre?1:prior.nivelExperiencia})};
}
