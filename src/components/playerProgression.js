import {ARTIFICER_SLOTS} from '../systems/dnd5e/artificerReference.js';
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

export const DND_SUBCLASS_LEVELS={barbaro:[3,6,10,14],bardo:[3,6,14],clerigo:[3,6,17],druida:[3,6,10,14],guerreiro:[3,7,10,15,18],monge:[3,6,11,17],paladino:[3,7,15,20],patrulheiro:[3,7,11,15],ladino:[3,9,13,17],feiticeiro:[3,6,14,18],bruxo:[3,6,10,14],mago:[3,6,10,14]};
export function dndMilestones(id,level){
 if(id==='artifice')return [4,8,12,16,19].includes(level)?['Melhoria de atributo (5e legado)']:[3,5,9,15].includes(level)?[level===3?'Escolha de especialidade':'Característica de especialidade']:[];
 const out=[];if([4,8,12,16].includes(level)||id==='guerreiro'&&[6,14].includes(level)||id==='ladino'&&level===10)out.push('Talento / melhoria de atributo');
 if(DND_SUBCLASS_LEVELS[id]?.includes(level))out.push(level===3?'Escolha de subclasse':'Característica de subclasse');
 if(level===19)out.push('Talento de Dádiva Épica');
 if(id==='guerreiro'){if(level===11)out.push('Ataque Extra (2)');if(level===20)out.push('Ataque Extra (3)');if(level===13)out.push('Indomável (2 usos)');if(level===17)out.push('Surto de Ação (2 usos), Indomável (3 usos)');}
 return out;
}
const FULL_SLOTS=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
export function dndSlots(id,level){if(id==='artifice')return ARTIFICER_SLOTS[level-1]||'—';if(['bardo','clerigo','druida','feiticeiro','mago'].includes(id))return FULL_SLOTS[level-1]?.join(' / ')||'—';if(['paladino','patrulheiro'].includes(id))return FULL_SLOTS[Math.ceil(level/2)-1]?.join(' / ')||'—';if(id==='bruxo')return (level===1?1:level<11?2:level<17?3:4)+' × '+Math.min(5,Math.ceil(level/2))+'º círculo (Pacto)';return '—';}

