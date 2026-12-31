// Classification identifies provenance, not endorsement or compatibility.
// Unknown sources remain unknown; never infer homebrew from absent metadata.
export const MATERIAL_LABELS=Object.freeze({
 base:'Livro base',srd:'SRD',supplement:'Suplemento',homebrew:'Homebrew / MOD',
 personal:'Modelo pessoal',unknown:'Fonte a confirmar'
});
// Compact visual codes; filters, search and accessible labels retain full names.
export const MATERIAL_CODES=Object.freeze({
 base:'BASE',srd:'SRD',supplement:'SUP',homebrew:'HB',personal:'PERS',unknown:'?'
});
const normalized=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
export function materialType(entry={},system='',personal=false){
 const source=normalized(entry.fonte);
 if(entry.homebrew===true||entry.mod===true||system==='rotaZero'||/^rota zero\b|^homebrew\b|^mod\b/.test(source))return 'homebrew';
 if(personal||entry.source==='personal')return 'personal';
 if(/^d&d srd 5\.2\.1\b/.test(source))return 'srd';
 if(/^eberron · artifice|^sobrevivendo ao horror\b|^arquivos secretos #\d+\b|^atlas (high|natural|techno) fantasy\b|^codex extra\b|^dragonbane — bestiario\b|^sozinho em fenda de quedafunda\b/.test(source))return 'supplement';
 if(/^livro basico(?:\b|$)|^livro de regras dragonbane\b|^livro do jogador\b|^d&d 2024$|^skyfall rpg — livro basico\b|^3det victory — livro basico\b|^o som das seis — livro basico\b|^cyberpunk red$/.test(source))return 'base';
 return 'unknown';
}
export function materialLabel(entry,system,personal){return MATERIAL_LABELS[materialType(entry,system,personal)]}

