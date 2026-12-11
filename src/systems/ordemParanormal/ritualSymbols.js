import {RITUAL_SYMBOL_ASSETS,RITUAL_ELEMENT_ASSETS} from './ritualSymbolAssets.js';
import {normalizeOrdemTerm} from './libraryActions.js';
export const RITUAL_ELEMENT_STYLE={sangue:{label:'Sangue',color:'#ff8180',glyph:'S'},morte:{label:'Morte',color:'#c3cbcf',glyph:'M'},conhecimento:{label:'Conhecimento',color:'#f3ce78',glyph:'C'},energia:{label:'Energia',color:'#c5a0ff',glyph:'E'},medo:{label:'Medo',color:'#f0f0f0',glyph:'?'},intencao:{label:'Intenção',color:'#a9e3dc',glyph:'I'},variavel:{label:'Variável',color:'#b9c4d8',glyph:'V'}};
const aliases={'ouvir os surrurros':'ouvir os sussurros','consumir manacial':'consumir manancial','aprimoramento mental':'aprimorar mente','fisico aprimorado':'aprimorar fisico'};
export function ritualSymbolInfo(ritual={}){
 const raw=normalizeOrdemTerm(ritual.nome).replace(/\s+/g,' ');
 const name=aliases[raw]||raw;
 const key=normalizeOrdemTerm(ritual.elemento);
 const element=RITUAL_ELEMENT_STYLE[key]||{label:ritual.elemento||'Elemento não informado',color:'#c0c7c9',glyph:'—'};
 const custom=typeof ritual.simbolo==='string'&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(ritual.simbolo)?ritual.simbolo:'';
 const specific=name==='amaldicoar arma'?RITUAL_SYMBOL_ASSETS[name+' com '+key]:RITUAL_SYMBOL_ASSETS[name];
 const variants=name==='amaldicoar arma'&&!specific&&!custom?['conhecimento','energia','morte','sangue'].map(k=>({src:RITUAL_SYMBOL_ASSETS[name+' com '+k],label:RITUAL_ELEMENT_STYLE[k].label})).filter(x=>x.src):[];
 const fallback=RITUAL_ELEMENT_ASSETS[key]||'';
 const src=custom||specific||fallback;
 return {src,fallback,variants,element,source:custom?'Imagem personalizada':specific?'Símbolo do ritual':fallback?'Símbolo do elemento — sigilo individual indisponível':'Identificador do elemento — símbolo específico não disponível',individual:!!(custom||specific)};
}
