import React,{useState} from 'react';
import {fabulaDie,fabulaCheckSpec} from './rollFormula.js';
const opts=[['des','DES'],['ast','AST'],['vig','VIG'],['von','VON']];
export default function FabulaCheckControls({attributes,onRoll,disabled=false}){
 const [first,setFirst]=useState('des'),[second,setSecond]=useState('ast'),[modifier,setModifier]=useState(0),[target,setTarget]=useState('');
 const spec=fabulaCheckSpec(attributes,first,second,modifier,target);
 return <section className="pjl-fabula-check no-print" aria-label="Teste de Fábula Última" style={{border:'1px solid #8b827066',padding:'8px',display:'grid',gap:'5px',borderRadius:'3px'}}>
 <strong>Teste de atributos</strong><div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'5px'}}>
 {[['Primeiro atributo',first,setFirst],['Segundo atributo',second,setSecond]].map(([label,value,set])=><select key={label} aria-label={label} disabled={disabled} value={value} onChange={e=>set(e.target.value)}>{opts.map(([k,l])=><option key={k} value={k}>{l} · d{fabulaDie(attributes,k)}</option>)}</select>)}
 <label>Mod. <input type="number" min="-99" max="99" aria-label="Modificador do teste" style={{width:'55px'}} value={modifier} onChange={e=>setModifier(e.target.value)} disabled={disabled}/></label>
 <label>ND <input type="number" min="0" max="99" placeholder="—" aria-label="Dificuldade do teste" style={{width:'55px'}} value={target} onChange={e=>setTarget(e.target.value)} disabled={disabled}/></label>
 <button type="button" disabled={disabled} onClick={()=>onRoll(spec)}>Rolar {spec.formula}</button></div><small>Some os dois dados · HR = maior dado · duplo 1: falha crítica; iguais a partir de 6: oportunidade.</small></section>
}
