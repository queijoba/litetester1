import React,{lazy,Suspense,useEffect,useRef,useState} from 'react';
import './player-references.css';
const Content=lazy(()=>import('./SystemPlayerAid.jsx'));
export default function SheetQuickAid({data}){
 const [tab,setTab]=useState(''),ref=useRef(null);
 useEffect(()=>{if(tab&&!ref.current?.open)ref.current?.showModal()},[tab]);
 if(!data||data.system==='ordemParanormal'&&data.type==='pc')return null;
 const tabs=[['actions','Ações'],['progression','Progressão / nível'],...(data.system==='dnd5e'&&data.type==='pc'?[['rules','Regras'],['homebrew','Homebrew']]:[])];
 const close=()=>{ref.current?.close();setTab('')};
 return <div className="pjl-sheet-quick-aid no-print">{tabs.map(([id,label])=><button key={id} type="button" onClick={()=>setTab(id)}>{label}</button>)}{tab&&<dialog ref={ref} className="pjl-player-aid-dialog" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="pjl-player-aid-inner"><header><strong>Consulta rápida</strong><button type="button" aria-label="Fechar consulta" onClick={close}>×</button></header><nav>{tabs.map(([id,label])=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>setTab(id)}>{label}</button>)}</nav><div className="pjl-player-aid-body"><Suspense fallback={<p>Carregando referência…</p>}><Content data={data} tab={tab}/></Suspense></div></div></dialog>}</div>
}

