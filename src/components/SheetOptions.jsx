import React,{useEffect,useId,useRef,useState} from 'react';
import {normalizeDndTheme} from '../systems/dnd5e/sheetThemes.js';
import {visibleOrdemTheme} from '../systems/ordemParanormal/sheetThemes.js';
import './sheet-options.css';

export function downloadSheetJson(data){
  const name=String(data?.bio?.nome||data?.bio?.name||data?.name||data?.nome||'Ficha-PJLite')
    .trim().replace(/[^\p{L}\p{N} _-]/gu,'_').slice(0,96)||'Ficha-PJLite';
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
}
export function SheetSystemIcon({data}){
  const system=data?.system;
  let src;
  if(['ordem','ordemParanormal'].includes(system)){
    const theme=visibleOrdemTheme(data.ordemTheme);
    src=theme==='dossie'?'/system-icons/ordo-realitas.webp':'/ordem-card-icons/'+theme+'.svg';
  }else if(['dnd5e','dnd','dnd55','dnd2024'].includes(system)){
    src='/dnd-card-icons/'+normalizeDndTheme(data.dndTheme)+'.svg';
  }else{
    src=({dragonbane:'/system-icons/dragonbane.webp',fabula:'/system-icons/fabula.webp','3det':'/system-icons/victory.png',skyfall:'/system-icons/skyfall.png',rotaZero:'/system-icons/rota-zero.svg',cyberpunkRed:'/system-icons/cyberpunk-red.svg',somdas6:'/system-icons/som6.webp'})[system];
  }
  return src?<img className="pjl-sheet-system-emblem" src={src} alt="" aria-hidden="true" onError={e=>{e.currentTarget.hidden=true}}/>:null;
}
export function SheetOptions({children,data}){
  const [open,setOpen]=useState(false), root=useRef(null), trigger=useRef(null),id=useId();
  useEffect(()=>{setOpen(false)},[data?.id]);
  useEffect(()=>{
    if(!open)return;
    const outside=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false)};
    const escape=e=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}};
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',escape)};
  },[open]);
  return <div className="pjl-sheet-options no-print" ref={root}>
    <button className="pjl-sheet-options-trigger" ref={trigger} type="button" aria-expanded={open} aria-controls={id} aria-label="Mais opções da ficha" onClick={()=>setOpen(v=>!v)}>
      <svg viewBox="0 0 20 20" width="17" height="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14"/></svg><span>Mais opções</span>
    </button>
    <div className="pjl-sheet-options-panel" id={id} hidden={!open} aria-label="Ações e arquivos da ficha" data-no-contrast="true">
      {children}
      {open&&<span hidden aria-hidden="true" key="export-observer"/>}
    </div>
  </div>;
}
