// Ajustes de perícias D&D: um único cálculo para ficha, PDF e texto compartilhado.
export const DND_SKILL_ATTRIBUTES=['for','des','con','int','sab','car'];
const present=v=>v!==null&&v!==undefined&&String(v).trim()!=='';
const integer=(v,fallback=0)=>present(v)&&Number.isFinite(Number(v))?Math.trunc(Number(v)):fallback;
export function normalizeDndSkill(skill,id=skill?.id){
 const s=skill||{};
 const rank=s.prof!=null?integer(s.prof):s.expertise||s.especialista?2:s.proficiente||s.treinada?1:integer(s.proficiencia);
 return {...s,id,prof:Math.max(0,Math.min(2,rank)),atributoBase:DND_SKILL_ATTRIBUTES.includes(s.atributoBase)?s.atributoBase:'',modBase:present(s.modBase)&&Number.isFinite(Number(s.modBase))?integer(s.modBase):'',bonusExtra:integer(s.bonusExtra),fonteExtra:typeof s.fonteExtra==='string'?s.fonteExtra:''};
}
export function dndSkillBreakdown(attributes,defaultAttr,skill,pb){
 const s=normalizeDndSkill(skill);
 const attr=s.atributoBase||defaultAttr;
 const auto=Math.floor((integer(attributes?.[attr],10)-10)/2);
 const base=s.modBase===''?auto:s.modBase;
 const proficiency=s.prof*integer(pb);
 return {attr,auto,base,rank:s.prof,proficiency,extra:s.bonusExtra,total:base+proficiency+s.bonusExtra,custom:!!s.atributoBase||s.modBase!==''||s.bonusExtra!==0||!!s.fonteExtra};
}
