import React,{useCallback,useEffect,useId,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {DICE_SIDES,ROLL_MODES,MAX_DICE,MAX_MODIFIER,clampInt,rollDice,rollLabel,defaultDiceTheme} from './diceRoll.js';
import {themes,W,H,MAX_VISUAL_TOKENS,renderDiceTray,renderDiceMark} from './diceArt.js';
import './dice-tray.css';

function DieMark({sides,theme}){
 const ref=useRef(null);
 useEffect(()=>{
  const ctx=ref.current?.getContext('2d');if(!ctx)return;
  const s=document.createElement('canvas');s.width=s.height=100;
  renderDiceMark(ctx,s.getContext('2d'),sides,theme);
 },[sides,theme]);
 return <canvas ref={ref} width="48" height="30" aria-hidden="true" className="pjl-dice-mark"/>;
}
function TrayArt({theme,roll,rolling,onSettled}){
 const ref=useRef(null);
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas?.getContext('2d');if(!ctx){if(rolling)onSettled();return}
  const s=document.createElement('canvas');s.width=s.height=100;
  const spriteCtx=s.getContext('2d');
  if(!rolling){renderDiceTray(ctx,spriteCtx,theme,roll,19);return}
  const start=performance.now();let raf=0,prev=-1,active=true;
  function step(now){
   if(!active)return;
   const frame=Math.min(19,Math.floor((now-start)/70));
   if(frame!==prev){renderDiceTray(ctx,spriteCtx,theme,roll,frame);prev=frame}
   if(frame>=19){onSettled();return}
   raf=requestAnimationFrame(step);
  }
  raf=requestAnimationFrame(step);
  return()=>{active=false;cancelAnimationFrame(raf)};
 },[theme,roll,rolling,onSettled]);
 return <canvas className="pjl-dice-art" ref={ref} width={W} height={H} aria-hidden="true"/>;
}
function Stepper({label,value,setValue,min,max,fallback,disabled}){
 const fieldId=useId(),safe=v=>clampInt(v,min,max,fallback);
 return <div className="pjl-dice-stepper">
  <label htmlFor={fieldId}>{label}</label>
   <div className="pjl-dice-step-controls">
    <button type="button" aria-label={'Diminuir '+label.toLowerCase()} disabled={disabled||safe(value)<=min} onClick={()=>setValue(safe(safe(value)-1))}>−</button>
    <input id={fieldId} type="number" aria-label={label} value={value} min={min} max={max} step={1} disabled={disabled} inputMode="numeric" onChange={e=>setValue(e.target.value)} onBlur={()=>setValue(safe(value))}/>
    <button type="button" aria-label={'Aumentar '+label.toLowerCase()} disabled={disabled||safe(value)>=max} onClick={()=>setValue(safe(safe(value)+1))}>+</button>
   </div>
 </div>;
}
function RollValues({roll}){
 return <span className="pjl-dice-values">{roll.values.map((n,i)=><span key={i} className={i===roll.kept?'pjl-dice-kept':undefined} title={i===roll.kept?'Resultado escolhido':undefined}>{n}</span>)}</span>;
}
function DicePanel({theme,automaticTheme,preference,setPreference,quantity,setQuantity,modifier,setModifier,mode,setMode,reduce,setReduce,record,history,rolling,finish,onRoll,onDismiss,clearHistory}){
 const ref=useRef(null),heading=useId();
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  if(!el.open)el.showModal();
  return()=>{if(el.open)el.close()};
 },[]);
 const T=themes[theme],recent=rolling?history.slice(1):history;
 return <dialog ref={ref} aria-labelledby={heading} className="pjl-dice-panel no-print" style={{'--dice-accent':T[4],'--dice-warm':T[5],'--dice-ink':T[2],'--dice-fog':T[3]}} onCancel={e=>{e.preventDefault();onDismiss()}} onClick={e=>{if(e.target===e.currentTarget)onDismiss()}}>
  <div className="pjl-dice-inner">
   <header className="pjl-dice-header"><h2 id={heading}>Dados de mesa</h2><button type="button" className="pjl-dice-close" aria-label="Fechar bandeja de dados" onClick={onDismiss} autoFocus>×</button></header>
   <div className="pjl-dice-settings">
    <label className="pjl-dice-theme"><span>Estilo</span><select aria-label="Estilo da bandeja" value={preference} onChange={e=>setPreference(e.target.value)} disabled={rolling}><option value="auto">Da ficha · {themes[automaticTheme][0]}</option>{themes.map((t,i)=><option key={t[1]} value={String(i)}>{t[0]}</option>)}</select></label>
    <label className="pjl-dice-motion"><input type="checkbox" checked={!reduce} onChange={e=>setReduce(!e.target.checked)}/> Animar</label>
   </div>
   <div className="pjl-dice-tray"><TrayArt theme={theme} roll={record} rolling={rolling} onSettled={finish}/>{!record&&<p>Escolha um dado para rolar.</p>}{rolling&&<p>Rolando…</p>}</div>
   <div className="pjl-dice-result" role="status" aria-live="polite" aria-atomic="true">
    {record&&!rolling?<><div className="pjl-dice-result-body"><span className="pjl-dice-expression">{rollLabel(record)}</span><RollValues roll={record}/></div><output className="pjl-dice-total" aria-label={'Resultado '+record.total}>{record.total}</output></>:<span className="pjl-dice-placeholder">{rolling?'Aguardando resultado…':'O resultado aparece aqui.'}</span>}
   </div>
   {record&&!rolling&&record.tokens.length>MAX_VISUAL_TOKENS&&<p className="pjl-dice-note">A animação mostra {record.sides===100?MAX_VISUAL_TOKENS/2:MAX_VISUAL_TOKENS} de {record.qty} dados. Todos os resultados estão acima.</p>}
   {record?.sides===100&&!rolling&&<p className="pjl-dice-note">d100: dezenas e unidades. 00 + 0 representa 100.</p>}
   <div className="pjl-dice-controls">
    <Stepper label="Quantidade" value={quantity} setValue={setQuantity} min={1} max={MAX_DICE} fallback={1} disabled={rolling}/>
    <Stepper label="Modificador" value={modifier} setValue={setModifier} min={-MAX_MODIFIER} max={MAX_MODIFIER} fallback={0} disabled={rolling}/>
   </div>
   <div className="pjl-dice-modes" role="group" aria-label="Como calcular vários dados">{ROLL_MODES.map(([id,label])=><button key={id} type="button" aria-pressed={mode===id} disabled={rolling} onClick={()=>setMode(id)} title={id==='sum'?'Somar todos os dados':id==='high'?'Usar só o maior dado':'Usar só o menor dado'}>{label}</button>)}</div>
   <div className="pjl-dice-palette" role="group" aria-label="Escolher o dado para rolar">
    {DICE_SIDES.map(n=><button type="button" key={n} aria-label={'Rolar d'+n} className={record?.sides===n?'pjl-dice-selected':undefined} disabled={rolling} onClick={()=>onRoll(n)}><DieMark sides={n} theme={theme}/><span>d{n}</span></button>)}
   </div>
   {record&&!rolling&&<button type="button" className="pjl-dice-repeat" onClick={()=>onRoll(record.sides)}>↻ Rolar novamente d{record.sides}</button>}
   <section className="pjl-dice-history" aria-label="Rolagens da sessão">
    <div className="pjl-dice-history-head"><h3>Rolagens recentes</h3>{history.length>0&&<button type="button" onClick={clearHistory} disabled={rolling}>Limpar</button>}</div>
    {recent.length?<ol>{recent.map((r,i)=><li key={r.id||i}><div><span>{rollLabel(r)}</span><small>{r.values.join(' · ')}</small></div><strong>{r.total}</strong></li>)}</ol>:<p>Nenhuma rolagem concluída nesta ficha.</p>}
   </section>
  </div>
 </dialog>;
}

export default function DiceTrayButton({system,ordemTheme}){
 const [open,setOpen]=useState(false),[quantity,setQuantity]=useState(1),[modifier,setModifier]=useState(0),[mode,setMode]=useState('sum'),[preference,setPreference]=useState('auto');
 const [reduce,setReduce]=useState(()=>typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false);
 const [record,setRecord]=useState(null),[history,setHistory]=useState([]),[rolling,setRolling]=useState(false);
 const lock=useRef(false),nextId=useRef(0);
 const automaticTheme=defaultDiceTheme(system,ordemTheme),theme=preference==='auto'?automaticTheme:Number(preference);
 const finish=useCallback(()=>{lock.current=false;setRolling(false)},[]);
 function close(){finish();setOpen(false)}
 function toggleMotion(value){setReduce(value);if(value)finish()}
 function manualRoll(sides){
  if(lock.current)return;
  const roll={...rollDice(sides,quantity,modifier,mode),id:++nextId.current};
  setQuantity(roll.qty);setModifier(roll.mod);setRecord(roll);setHistory(prior=>[roll,...prior].slice(0,12));
  if(!reduce){lock.current=true;setRolling(true)}
 }
 return <>
  <button type="button" className="pjl-dice-trigger" title="Abrir bandeja de dados" aria-label="Abrir bandeja de dados" aria-haspopup="dialog" aria-expanded={open} onClick={()=>setOpen(true)}>
   <DieMark sides={20} theme={theme}/><span>Dados</span>
  </button>
  {open&&createPortal(<DicePanel theme={theme} automaticTheme={automaticTheme} preference={preference} setPreference={setPreference} quantity={quantity} setQuantity={setQuantity} modifier={modifier} setModifier={setModifier} mode={mode} setMode={setMode} reduce={reduce} setReduce={toggleMotion} record={record} history={history} rolling={rolling} finish={finish} onRoll={manualRoll} onDismiss={close} clearHistory={()=>setHistory([])}/>,document.body)}
 </>;
}
