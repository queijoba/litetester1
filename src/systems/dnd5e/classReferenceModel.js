// Selection and duplication handling for class progress. Does not apply mechanical effects.
export function classReferenceRows(entries, classId, subclass, level, showFuture=false){
 return entries.filter(({entry:e})=>e?.classId===classId&&(!e.subclasse||e.subclasse===subclass))
 .filter(({entry:e})=>showFuture||Number(e.nivelMinimo||1)<=level)
 .sort((a,b)=>Number(a.entry.nivelMinimo||1)-Number(b.entry.nivelMinimo||1)||
  Number(a.entry.origem==='subclasse')-Number(b.entry.origem==='subclasse')||a.name.localeCompare(b.name,'pt-BR'));
}
export const isClassProfile=e=>String(e.catalogId||'').startsWith('phb2024:subclasse:')||/^Visão geral\s*[—-]/i.test(e.nome||'');
export function hasClassReference(features,entry){
 return features.some(e=>entry.catalogId&&e.catalogId===entry.catalogId||
  e.classId===entry.classId&&String(e.subclasse||'')===String(entry.subclasse||'')&&
  String(e.nome||'').trim().toLocaleLowerCase('pt-BR')===String(entry.nome||'').trim().toLocaleLowerCase('pt-BR'));
}
export function makeClassReference(entry,selectedClass,subclass){
 return {...entry,tipo:'classe',classId:selectedClass,origem:entry.origem==='subclasse'?'subclasse':'classe',subclasse:entry.origem==='subclasse'?subclass:undefined};
}
