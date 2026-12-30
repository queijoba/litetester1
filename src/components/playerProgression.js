export const DND_XP=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
export const SKY_XP=DND_XP.slice(0,12);
export const proficiency=level=>2+Math.floor((level-1)/4);
export const SKY_FEATURES={
 Combatente:['Ataque Poderoso, Estilo de Combate, Façanhas','Trilha','Só um Arranhão','Talento','Ataque em Sequência','Talento','Trilha Avançada','Talento','Estilo de Combate Avançado','Talento','Ataque em Sequência (2)','Talento'],
 Especialista:['Ataque Especializado, Especialidade, Artimanhas','Trilha','Ação Ardilosa','Talento','Talento Especializado, Cambalhota','Talento','Trilha Avançada, Evasão Especializada','Talento','Talento Especializado (2)','Talento','Talento Especializado (3)','Talento'],
 Ocultista:['Ocultismo, Conexão Superficial, Tradição','Trilha','Vislumbre Arcano (1)','Talento','Conexão Rasa','Talento','Trilha Avançada, Vislumbre (2)','Talento','Conexão Profunda','Talento','Vislumbre (3)','Talento']
};
export const SOM_LEVELS=[[1,0,'Habilidades iniciais'],[2,10,'+1d6 PV, +1 antecedente'],[3,20,'+1 atributo, +1 habilidade'],[4,30,'+1 atributo, +1 habilidade, +1 antecedente'],[5,45,'+1d6 PV, +1 atributo'],[6,60,'+1d6 PV, +1 atributo, +1 habilidade, +1 antecedente']];
export const FABULA_LEVELS=Array.from({length:46},(_,i)=>{const n=i+5;return [n,n===5?'Criação':'10 EXP',n===5?'Distribuir 5 níveis de classe':'+1 PV e PM máximos; +1 nível de classe'+([20,40].includes(n)?'; aumente um dado-base de atributo (até d12)':'')]});
