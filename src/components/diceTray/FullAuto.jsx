import React,{createContext,useContext,useState,useCallback} from 'react';
import {parseFormula,entrySpec} from './rollFormula.js';
const Context=createContext(null);
export const useDiceAuto=()=>useContext(Context);
export function DiceAutoProvider({children,sheetId,system}){
 const [enabled,setEnabled]=useState(false),[request,setRequest]=useState(null);
 const send=useCallback((spec,configure=false)=>setRequest({spec,configure}),[]);
 return <Context.Provider value={{enabled,setEnabled,request,send,sheetId,system}}>{children}</Context.Provider>
}
export function FullAutoToggle(){
 const c=useDiceAuto();if(!c)return null;
 return <button type="button" className="pjl-full-auto" aria-pressed={c.enabled} title="Ativa rolagens ao clicar na ficha" onClick={()=>c.setEnabled(!c.enabled)}>Full Auto <span>{c.enabled?'ON':'OFF'}</span></button>
}
export function AutoRoll({spec,name,children,compact=false,targetKey,configure=false}){
 const c=useDiceAuto();if(!c?.enabled)return children??null;
 const label=String(name||spec?.name||'Rolagem');
 const target=targetKey?String(c.sheetId||'sheet')+':'+targetKey:undefined;
 const valid=!!parseFormula(spec?.formula,spec?.mode||'sum');
 const req={...spec,name:label,targetKey:target};
 return <button type="button" className={'pjl-auto-inline'+(!children?' no-print':'')+(compact?' pjl-auto-icon':'')} title={valid?'Rolar '+label+' · '+spec.formula:'Configurar rolagem de '+label} aria-label={(valid?'Rolar ':'Configurar / rolar ')+label} onClick={e=>{e.preventDefault();e.stopPropagation();c.send(req,configure||!valid)}}>{children??(valid?'⚄':'⚙')}{children&&!compact&&<span className="no-print" aria-hidden="true"> ⚄</span>}</button>
}
export function ItemRolls({item,kind='item',attack,damage,extra,allowConfigure=true}){
 const c=useDiceAuto();const name=String(item?.nome||item?.name||'').trim();if(!c?.enabled||!name)return null;
 const key=kind+':'+(item.id||item.syncId||name),d=damage===undefined?entrySpec(name+' · Dano',item?.dano||item?.damage):damage;
 return <div className="pjl-item-rolls no-print">
  {attack&&<AutoRoll spec={attack} name={name+' · Teste'} targetKey={key+':teste'}>Teste</AutoRoll>}
  {d&&<AutoRoll spec={d} name={name+' · Dano'} targetKey={key+':dano'}>Dano</AutoRoll>}
  {extra&&<AutoRoll spec={extra} name={name+' · Efeito'} targetKey={key+':efeito'}>Efeito</AutoRoll>}
  {allowConfigure&&<AutoRoll name={name} targetKey={key+':custom'}>Personalizada</AutoRoll>}
 </div>
}

export function FabulaQuickRoll({attributes}){
 const c=useDiceAuto(),[first,setFirst]=useState('des'),[second,setSecond]=useState('ast');
 if(!c?.enabled)return null;
 const opts=[['des','DES'],['ast','AST'],['vig','VIG'],['von','VON']],die=k=>String(attributes?.[k]?.atual||'d8').toLowerCase(),formula=die(first)+'+'+die(second);
 return <div className="pjl-item-rolls no-print"><label>Teste <select aria-label="Primeiro atributo" value={first} onChange={e=>setFirst(e.target.value)}>{opts.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></label><select aria-label="Segundo atributo" value={second} onChange={e=>setSecond(e.target.value)}>{opts.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select><AutoRoll spec={{name:"Teste de atributos",formula}}>{formula}</AutoRoll></div>
}
