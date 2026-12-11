import React,{useState} from 'react';
import {ritualSymbolInfo} from '../ritualSymbols.js';
export default function RitualSymbol({ritual,large=false}){
 const info=ritualSymbolInfo(ritual);
 const [failed,setFailed]=useState([]);
 const src=[info.src,info.fallback].find(s=>s&&!failed.includes(s));
 const individual=!!src&&src===info.src&&info.individual;
 const variants=(info.variants||[]).filter(v=>!failed.includes(v.src));
 const description=variants.length?'Quatro variantes por elemento — selecione o elemento para ampliar':individual?info.source:src?'Símbolo do elemento — sigilo individual indisponível':'Identificador do elemento';
 return <span className={'pj-ordem-ritual-symbol'+(large?' pj-ordem-ritual-symbol--large':'')} data-symbol-kind={variants.length?'variants':individual?'ritual':src?'element':'label'} style={{'--ritual-accent':info.element.color}} title={info.element.label+' • '+description} aria-label={info.element.label+' • '+description}>
 {variants.length?<span className="pj-ordem-ritual-variants">{variants.map(v=><img key={v.src} src={v.src} alt={'Amaldiçoar Arma — '+v.label} title={v.label} onError={()=>setFailed(prev=>[...prev,v.src])}/>)}</span>:src?<img key={src} src={src} decoding="async" alt={individual?'Símbolo de '+(ritual?.nome||'ritual'):'Símbolo de '+info.element.label} onError={()=>setFailed(prev=>[...prev,src])}/>:<span className="pj-ordem-ritual-fallback" aria-hidden="true">{info.element.glyph}</span>}
 </span>;
}
