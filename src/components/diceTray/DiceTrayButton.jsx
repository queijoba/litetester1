import React,{useCallback,useEffect,useId,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {DICE_SIDES,ROLL_MODES,MAX_DICE,MAX_MODIFIER,clampInt,rollDice,rollLabel,defaultDiceTheme} from './diceRoll.js';
import {themes,W,H,MAX_VISUAL_TOKENS,renderDiceTray,renderDiceMark,trays} from './diceArt.js';
import {useDiceAuto,FullAutoToggle} from './FullAuto.jsx';
import FabulaCheckControls from './FabulaCheck.jsx';
import {parseFormula,evaluateSpec,readLocal,writeLocal,PRESET_DEFAULTS} from './rollFormula.js';
import {FabulaTrayArt,FabulaDieMark} from './FabulaDiceTrayArt.jsx';
import {DICE_STYLES,normalizeDiceStyle,resolveDiceStyle} from '../../systems/fabulaUltima/components/fabulaDiceStyles.js';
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
function TrayArt({theme,tray,roll,rolling,onSettled}){
 const ref=useRef(null);
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas?.getContext('2d');if(!ctx){if(rolling)onSettled();return}
  const s=document.createElement('canvas');s.width=s.height=100;
  const spriteCtx=s.getContext('2d');
  if(!rolling){renderDiceTray(ctx,spriteCtx,theme,roll,19,tray);return}
  const start=performance.now();let raf=0,prev=-1,active=true;
  function step(now){
   if(!active)return;
   const frame=Math.min(19,Math.floor((now-start)/70));
   if(frame!==prev){renderDiceTray(ctx,spriteCtx,theme,roll,frame,tray);prev=frame}
   if(frame>=19){onSettled();return}
   raf=requestAnimationFrame(step);
  }
  raf=requestAnimationFrame(step);
  return()=>{active=false;cancelAnimationFrame(raf)};
 },[theme,tray,roll,rolling,onSettled]);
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
function DicePanel({attributes,fabulaAppearance,onFabulaDiceStyleChange,theme,tray,setTray,tab,setTab,system,presets,draft,setDraft,savePreset,deletePreset,runPreset,repeat,automaticTheme,preference,setPreference,quantity,setQuantity,modifier,setModifier,mode,setMode,reduce,setReduce,record,history,rolling,finish,onRoll,onDismiss,clearHistory}){
 const ref=useRef(null),heading=useId();
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  if(!el.open)el.showModal();
  return()=>{if(el.open)el.close()};
 },[]);
 const T=themes[theme],recent=rolling?history.slice(1):history;
 return <dialog ref={ref} aria-labelledby={heading} className="pjl-dice-panel no-print" style={{'--dice-accent':T[4],'--dice-warm':T[5],'--dice-ink':T[2],'--dice-fog':T[3]}} onCancel={e=>{e.preventDefault();onDismiss()}} onClick={e=>{if(e.target===e.currentTarget)onDismiss()}}>
  <div className="pjl-dice-inner">
   <header className="pjl-dice-header"><h2 id={heading}>Bandeja de dados</h2><button type="button" className="pjl-dice-close" aria-label="Fechar bandeja de dados" onClick={onDismiss} autoFocus>×</button></header>
   <nav className="pjl-dice-tabbar" aria-label="Bandeja e rolagens configuradas"><button type="button" aria-pressed={tab==='tray'} onClick={()=>setTab('tray')}>Bandeja</button><button type="button" aria-pressed={tab==='presets'} disabled={rolling} onClick={()=>setTab('presets')}>Rolagens do sistema</button></nav>
   {tab==='presets'?<PresetEditor system={system} presets={presets} draft={draft} setDraft={setDraft} savePreset={savePreset} deletePreset={deletePreset} runPreset={runPreset}/>:<>
   <div className="pjl-dice-settings">
    <label className="pjl-dice-theme"><span>Skin do dado</span>{fabulaAppearance?<select aria-label="Skin do dado" title="Estilo dos dados desta ficha" value={fabulaAppearance.style} onChange={e=>onFabulaDiceStyleChange?.(e.target.value)} disabled={rolling||!onFabulaDiceStyleChange}>
     {DICE_STYLES.map(([id,name])=><option key={id} value={id}>{id==='auto'?'Automático · '+DICE_STYLES.find(([key])=>key===resolveDiceStyle('auto',fabulaAppearance.theme))?.[1]:name}</option>)}
    </select>:<select aria-label="Skin do dado" value={preference} onChange={e=>setPreference(e.target.value)} disabled={rolling}><option value="auto">Da ficha · {themes[automaticTheme][0]}</option>{themes.map((t,i)=><option key={t[1]} value={String(i)}>{t[0]}</option>)}</select>}</label>
    <label className="pjl-dice-theme"><span>Bandeja</span><select aria-label="Acabamento da bandeja" value={tray} onChange={e=>setTray(Number(e.target.value))} disabled={rolling}>{trays.map((t,i)=><option key={t[0]} value={i}>{t[0]}</option>)}</select></label>
    <label className="pjl-dice-motion"><input type="checkbox" checked={!reduce} onChange={e=>setReduce(!e.target.checked)}/> Animar</label>
   </div>
   <div className="pjl-dice-tray">{fabulaAppearance?<FabulaTrayArt theme={theme} tray={tray} roll={record} rolling={rolling} onSettled={finish} appearance={fabulaAppearance}/>:<TrayArt theme={theme} tray={tray} roll={record} rolling={rolling} onSettled={finish}/> }{!record&&<p>Escolha um dado para rolar.</p>}{rolling&&<p>Rolando…</p>}</div>
   <div className="pjl-dice-result" role="status" aria-live="polite" aria-atomic="true">
    {record&&!rolling?<><div className="pjl-dice-result-body"><span className="pjl-dice-expression">{rollLabel(record)}</span><RollValues roll={record}/>{record.note&&<small className="pjl-dice-note">{record.note}</small>}</div><output className="pjl-dice-total" aria-label={'Resultado '+record.total}>{record.total}</output></>:<span className="pjl-dice-placeholder">{rolling?'Aguardando resultado…':'O resultado aparece aqui.'}</span>}
   </div>
   {record&&!rolling&&record.tokens.length>MAX_VISUAL_TOKENS&&<p className="pjl-dice-note">A animação mostra {record.sides===100?MAX_VISUAL_TOKENS/2:MAX_VISUAL_TOKENS} de {record.qty} dados. Todos os resultados estão acima.</p>}
   {record?.sides===100&&!rolling&&!record.formula&&<p className="pjl-dice-note">d100: dezenas e unidades. 00 + 0 representa 100.</p>}
   {system==='fabula'&&attributes&&<FabulaCheckControls attributes={attributes} onRoll={runPreset} disabled={rolling}/>}
   {system==='fabula'&&<small>Rolagens livres</small>}
   <div className="pjl-dice-controls">
    <Stepper label="Quantidade" value={quantity} setValue={setQuantity} min={1} max={MAX_DICE} fallback={1} disabled={rolling}/>
    <Stepper label="Modificador" value={modifier} setValue={setModifier} min={-MAX_MODIFIER} max={MAX_MODIFIER} fallback={0} disabled={rolling}/>
   </div>
   <div className="pjl-dice-modes" role="group" aria-label="Como calcular vários dados">{ROLL_MODES.map(([id,label])=><button key={id} type="button" aria-pressed={mode===id} disabled={rolling} onClick={()=>setMode(id)} title={id==='sum'?'Somar todos os dados':id==='high'?'Usar só o maior dado':'Usar só o menor dado'}>{label}</button>)}</div>
   <div className="pjl-dice-palette" role="group" aria-label="Escolher o dado para rolar">
    {DICE_SIDES.map(n=><button type="button" key={n} aria-label={'Rolar d'+n} className={record?.sides===n?'pjl-dice-selected':undefined} disabled={rolling} onClick={()=>onRoll(n)}>{fabulaAppearance?<FabulaDieMark sides={n} appearance={fabulaAppearance}/>:<DieMark sides={n} theme={theme}/> }<span>d{n}</span></button>)}
   </div>
   {record&&!rolling&&<button type="button" className="pjl-dice-repeat" onClick={repeat}>↻ Rolar novamente{record.formula?'':' d'+record.sides}</button>}
   <section className="pjl-dice-history" aria-label="Rolagens da sessão">
    <div className="pjl-dice-history-head"><h3>Rolagens recentes</h3>{history.length>0&&<button type="button" onClick={clearHistory} disabled={rolling}>Limpar</button>}</div>
    {recent.length?<ol>{recent.map((r,i)=><li key={r.id||i}><div><span>{rollLabel(r)}</span><small>{r.values.join(' · ')}</small></div><strong>{r.total}</strong></li>)}</ol>:<p>Nenhuma rolagem concluída nesta ficha.</p>}
   </section>
   </>}
  </div>
 </dialog>;
}

function PresetEditor({system,presets,draft,setDraft,savePreset,deletePreset,runPreset}){
 const checked=parseFormula(draft.formula,draft.mode),valid=!!checked&&!!draft.name.trim();
 return <>
  <div className="pjl-dice-preset-list" aria-label="Rolagens prontas">{presets.map(p=><div key={p.id} className="pjl-dice-preset-row"><button type="button" title={'Rolar '+p.name} onClick={()=>runPreset(p)}><span>{p.name}</span><small>{p.formula}{p.mode==='high'?' ↑':p.mode==='low'?' ↓':''}</small></button><button aria-label={'Editar '+p.name} type="button" onClick={()=>setDraft({...p})}>✎</button><button type="button" aria-label={'Remover '+p.name} onClick={()=>deletePreset(p.id)}>×</button></div>)}</div>
  <div className="pjl-dice-preset-form">
   <label>Nome da rolagem<input aria-label="Nome da rolagem" maxLength={80} value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></label>
   <label>Fórmula<input aria-label="Fórmula da rolagem" maxLength={90} placeholder="2d6+1d8+3" value={draft.formula} onChange={e=>setDraft({...draft,formula:e.target.value})}/></label>
   <label>Resultado<select aria-label="Cálculo da rolagem pronta" value={draft.mode} onChange={e=>setDraft({...draft,mode:e.target.value})}>{ROLL_MODES.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
   {draft.targetKey&&<small className="pjl-dice-note">Vinculada ao item da ficha. Clique nele no Full Auto para repetir.</small>}
   {draft.formula&&!checked&&<small role="alert">Use dados e bônus numéricos, como 2d6+3. Maior/menor usa um único tipo de dado.</small>}
   <div className="pjl-dice-controls"><button type="button" onClick={()=>setDraft({name:'',formula:'',mode:'sum'})}>Nova</button><button type="button" disabled={!valid} onClick={()=>savePreset(draft)}>Salvar rolagem</button></div>
  </div>
 </>
}
const empty=()=>({name:'',formula:'',mode:'sum'});
export default function DiceTrayButton({system,ordemTheme,attributes,fabulaTheme,fabulaDiceStyle,onFabulaDiceStyleChange}){
 const auto=useDiceAuto(),storeKey='pjlite:roll-presets:'+system,settingsKey='pjlite:dice-appearance';
 const [open,setOpen]=useState(false),[tab,setTab]=useState('tray'),[quantity,setQuantity]=useState(1),[modifier,setModifier]=useState(0),[mode,setMode]=useState('sum');
 const [preference,setPreference]=useState(()=>{let x=readLocal(settingsKey,{}).skin;return x==='auto'||(x!==undefined&&themes[Number(x)])?String(x):'auto'});
 const [tray,setTray]=useState(()=>{let x=readLocal(settingsKey,{}).tray;return trays[x]?x:0});
 const [reduce,setReduce]=useState(()=>typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false);
 const [presets,setPresets]=useState(()=>{const defaults=(PRESET_DEFAULTS[system]||[['Rolagem','1d20','sum']]).map(([name,formula,mode],i)=>({name,formula,mode,id:'default-'+i}));const saved=readLocal(storeKey,defaults);return Array.isArray(saved)?saved.filter(x=>x&&x.name&&parseFormula(x.formula,x.mode)):defaults});
 const [draft,setDraft]=useState(empty),[record,setRecord]=useState(null),[history,setHistory]=useState([]),[rolling,setRolling]=useState(false);
 const lock=useRef(false),nextId=useRef(0),handled=useRef(null),lastSpec=useRef(null);
 const automaticTheme=defaultDiceTheme(system,ordemTheme),fabulaAppearance=system==='fabula'?{theme:fabulaTheme,style:normalizeDiceStyle(fabulaDiceStyle)}:null,theme=fabulaAppearance?automaticTheme:preference==='auto'?automaticTheme:Number(preference);
 const finish=useCallback(()=>{lock.current=false;setRolling(false)},[]);
 useEffect(()=>{writeLocal(settingsKey,{skin:preference,tray})},[settingsKey,preference,tray]);
 function close(){finish();setOpen(false)}
 function toggleMotion(value){setReduce(value);if(value)finish()}
 function present(roll,spec=null){
  if(lock.current)return;lastSpec.current=spec;
  const result={...roll,id:++nextId.current};setRecord(result);setHistory(prior=>[result,...prior].slice(0,12));setTab('tray');setOpen(true);
  if(!reduce){lock.current=true;setRolling(true)}
 }
 function manualRoll(sides){
  if(lock.current)return;const roll=rollDice(sides,quantity,modifier,mode);setQuantity(roll.qty);setModifier(roll.mod);present(roll);
 }
 function runPreset(spec){if(lock.current||!parseFormula(spec.formula,spec.mode))return;if(system==='fabula'&&['default-0','default-1'].includes(spec.id)&&/^Teste\b/.test(spec.name))spec={...spec,rule:'fabula'};present(evaluateSpec(spec),spec)}
 function repeat(){if(lastSpec.current)runPreset(lastSpec.current);else if(record)manualRoll(record.sides)}
 const persist=next=>{setPresets(next);writeLocal(storeKey,next)};
 function savePreset(p){if(!p.name.trim()||!parseFormula(p.formula,p.mode))return;const item={...p,name:p.name.trim(),id:p.id||crypto.randomUUID()};
  persist([...presets.filter(x=>x.id!==item.id&&(!item.targetKey||x.targetKey!==item.targetKey)),item]);setDraft(empty());
 }
 function deletePreset(id){persist(presets.filter(p=>p.id!==id));if(draft.id===id)setDraft(empty())}
 useEffect(()=>{
  const req=auto?.request;if(!req||handled.current===req)return;handled.current=req;
  const bound=req.spec.targetKey&&presets.find(p=>p.targetKey===req.spec.targetKey);
  if(bound){runPreset(bound);return}
  if(!req.configure&&parseFormula(req.spec.formula,req.spec.mode)){runPreset(req.spec);return}
  setDraft({...empty(),...req.spec,formula:req.spec.formula||'',mode:req.spec.mode||'sum'});setTab('presets');setOpen(true);
 },[auto?.request,presets,reduce]);
 return <>
  <button type="button" className="pjl-dice-trigger" title="Abrir bandeja de dados" aria-label="Abrir bandeja de dados" aria-haspopup="dialog" aria-expanded={open} onClick={()=>{setTab('tray');setOpen(true)}}>
   {fabulaAppearance?<FabulaDieMark sides={8} appearance={fabulaAppearance}/>:<DieMark sides={20} theme={theme}/>}<span>Dados</span>
  </button><FullAutoToggle/>
  {open&&createPortal(<DicePanel attributes={attributes} fabulaAppearance={fabulaAppearance} onFabulaDiceStyleChange={onFabulaDiceStyleChange} theme={theme} tray={tray} setTray={setTray} tab={tab} setTab={setTab} system={system} presets={presets} draft={draft} setDraft={setDraft} savePreset={savePreset} deletePreset={deletePreset} runPreset={runPreset} repeat={repeat} automaticTheme={automaticTheme} preference={preference} setPreference={setPreference} quantity={quantity} setQuantity={setQuantity} modifier={modifier} setModifier={setModifier} mode={mode} setMode={setMode} reduce={reduce} setReduce={toggleMotion} record={record} history={history} rolling={rolling} finish={finish} onRoll={manualRoll} onDismiss={close} clearHistory={()=>setHistory([])}/>,document.body)}
 </>;
}
