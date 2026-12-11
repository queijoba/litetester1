import {RITUAL_SYMBOL_ASSETS} from './ritualSymbolAssets.js';
import {normalizeOrdemTerm} from './libraryActions.js';
export const RITUAL_ELEMENT_STYLE={sangue:{label:'Sangue',color:'#ff8180',glyph:'S'},morte:{label:'Morte',color:'#c3cbcf',glyph:'M'},conhecimento:{label:'Conhecimento',color:'#f3ce78',glyph:'C'},energia:{label:'Energia',color:'#c5a0ff',glyph:'E'},medo:{label:'Medo',color:'#f0f0f0',glyph:'?'},intencao:{label:'Intenção',color:'#a9e3dc',glyph:'I'},variavel:{label:'Variável',color:'#b9c4d8',glyph:'V'}};
export function ritualSymbolInfo(ritual={}){
 const name=normalizeOrdemTerm(ritual.nome);
 const key=normalizeOrdemTerm(ritual.elemento);
 const element=RITUAL_ELEMENT_STYLE[key]||{label:ritual.elemento||'Elemento não informado',color:'#c0c7c9',glyph:'—'};
 const custom=typeof ritual.simbolo==='string'&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(ritual.simbolo)?ritual.simbolo:'';
 const src=custom||RITUAL_SYMBOL_ASSETS[name]||'';
 return {src,element,source:custom?'Imagem personalizada':src?'Símbolo do acervo':'Identificador do elemento — símbolo específico não disponível'};
}
