import React,{useState} from 'react';
import {ritualSymbolInfo} from '../ritualSymbols.js';
export default function RitualSymbol({ritual,large=false}){
 const info=ritualSymbolInfo(ritual);
 const [failed,setFailed]=useState('');
 const show=info.src&&failed!==info.src;
 return <span className={'pj-ordem-ritual-symbol'+(large?' pj-ordem-ritual-symbol--large':'')} style={{'--ritual-accent':info.element.color}} title={info.element.label+' • '+(show?info.source:'Identificador do elemento — símbolo específico não disponível')} aria-label={info.element.label+' • '+(show?info.source:'Sem símbolo específico')}>
 {show?<img src={info.src} loading="lazy" alt={'Símbolo de '+(ritual?.nome||'ritual')} onError={()=>setFailed(info.src)}/>:<span className="pj-ordem-ritual-fallback" aria-hidden="true">{info.element.glyph}</span>}
 </span>;
}
