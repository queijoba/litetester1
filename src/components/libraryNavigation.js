import {materialLabel} from './materialSource.js';
import {str,title,kind,norm} from './virtualLibraryDetails.js';

const collate = new Intl.Collator('pt-BR',{numeric:true,sensitivity:'base'});
const careers = new Set(['classe','subclasse','característica','habilidade de subclasse']);
export function sectionOf(system,x){
 const k=kind(x);
 if(system==='dnd5e' && careers.has(k))return 'classe';
 if(system==='cyberpunkRed' && !['papel','habilidade de papel','perícia'].includes(k))return 'equipamentos';
 return k;
}
export function sectionsFor(system,entries){
 const keys=[...new Set(entries.map(x=>sectionOf(system,x)))];
 if(keys.includes('classe'))return ['classe',...keys.filter(k=>k!=='classe')];
 return keys;
}
export const progressionLevel=x=>kind(x)==='classe'?0:Number(x.nivelMinimo??x.nivel??x.nexMinimo??Infinity);
export function compareReferences(system,section){
 const levels=system==='dnd5e'&&section==='classe';
 return (a,b)=>(levels?progressionLevel(a)-progressionLevel(b):0)||collate.compare(title(a),title(b));
}
export function classValues(x){
 return [...new Set([x.classe,x.className,...(Array.isArray(x.classes)?x.classes:[])].filter(Boolean))];
}
const label={classe:'Classe',subclasse:'Subclasse',nivelMinimo:'Nível',nivel:'Círculo',escola:'Escola',elemento:'Elemento',circulo:'Círculo',camada:'Camada',grau:'Grau',categoria:'Categoria',disciplina:'Disciplina',grupo:'Grupo',fonte:'Fonte',material:'Tipo de material',tipo:'Categoria'};
export function facetValues(x,key){
 if(key==='classe')return classValues(x);
 if(key==='material')return [x.material||materialLabel(x)];
 const v=str(x[key]).trim();
 return v?[v]:[];
}
export function matches(x,criteria){
 return Object.entries(criteria).every(([key,value])=>!value||facetValues(x,key).includes(value));
}
export function facetsFor(system,section,rows,criteria){
 const keys=section==='equipamentos'?['tipo']:section==='classe'&&system==='dnd5e'?['classe','subclasse','nivelMinimo']:
  section==='classe'?[]:section==='magias'?['classe','escola','nivel']:
  ['classe','elemento','circulo','escola','grau','categoria','camada','grupo','disciplina'];
 const result=[];
 for(const key of [...keys,'material','fonte']){
  const scoped=key==='subclasse'&&criteria.classe?rows.filter(x=>matches(x,{classe:criteria.classe})):key==='fonte'&&criteria.material?rows.filter(x=>matches(x,{material:criteria.material})):rows;
  const options=[...new Set(scoped.flatMap(x=>facetValues(x,key)))].sort(collate.compare);
  if(options.length>1 || (options.length===1 && scoped.some(x=>!facetValues(x,key).length) && key!=='fonte')){
   result.push({key,label:key==='classe'&&system==='cyberpunkRed'?'Papel':label[key],options});
  }
 }
 return result;
}
export function levelLabel(x){
 if(kind(x)==='classe')return '';
 return Number.isFinite(progressionLevel(x))?'Nível '+progressionLevel(x):'';
}
export function visibleEntries(rows,criteria,query,index,system,section){
 const needle=norm(query.trim());
 return rows.filter(x=>matches(x,criteria)&&(!needle||index.get(x).includes(needle))).sort(compareReferences(system,section));
}

