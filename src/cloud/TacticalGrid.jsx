import * as React from 'react';
import {PIN_TYPES,gridPoint,measureCells,distanceText} from './tacticalTools.js';
import './tactical-tools.css';
export default function TacticalGrid({scene,boardStyle,isDm,busy,token,move,selectToken,renderToken,onPatch}){
 const [tool,setTool]=React.useState(isDm?'move':'inspect'),[a,setA]=React.useState(null),[b,setB]=React.useState(null),[pinId,setPinId]=React.useState(''),[kind,setKind]=React.useState('cover'),[label,setLabel]=React.useState(''),[note,setNote]=React.useState(''),[radius,setRadius]=React.useState(0);
 React.useEffect(()=>{setTool(isDm?'move':'inspect');setA(null);setB(null);setPinId('')},[isDm,scene.cols,scene.rows,scene.grid]);
 const [zoom,setZoom]=React.useState(48);
 const pin=scene.pins.find(p=>p.id===pinId),canEdit=isDm&&!busy;
 const chooseTool=t=>{setTool(t);setA(null);setB(null);setPinId('')};
 const hit=(x,y)=>{
  const point={x,y};
  if(tool==='ruler'){if(!a||b){setA(point);setB(null)}else setB(point);return}
  if(tool==='pin'&&canEdit){if(scene.pins.length>=100)return;const id=crypto.randomUUID();onPatch({pins:[...scene.pins,{id,type:kind,x,y,label:label.trim(),note:note.trim(),radius}]});setPinId(id);return}
  if(tool==='inspect'){const found=scene.pins.find(p=>p.x===x&&p.y===y);setPinId(found?.id||'');return}
  if(tool==='move'&&canEdit&&token)move(token.id,x,y);
 };
 const editPin=fields=>{if(canEdit&&pin)onPatch({pins:scene.pins.map(p=>p.id===pin.id?{...p,...fields}:p)})};
 const unit=scene.unit||'m',p1=a?gridPoint(a,scene.grid):null,p2=b?gridPoint(b,scene.grid):null;
 const width=scene.cols+(scene.grid==='hex' ? .5 : 0),height=scene.grid==='hex'?1+(scene.rows-1)*.86:scene.rows;
 const reached=(x,y)=>scene.pins.filter(p=>p.radius>0&&measureCells(p,{x,y},scene.grid,scene.metric)<=p.radius);
 return <section className="ca-tactical">
  <div className="ca-tool-bar" role="group" aria-label="Ferramentas do mapa">
   {isDm&&<button type="button" aria-pressed={tool==='move'} onClick={()=>chooseTool('move')}>↔ Mover</button>}
   <button type="button" aria-pressed={tool==='ruler'} onClick={()=>chooseTool('ruler')}>↗ Régua</button>
   {isDm&&<button type="button" aria-pressed={tool==='pin'} onClick={()=>chooseTool('pin')}>＋ Pin</button>}
   <button type="button" aria-pressed={tool==='inspect'} onClick={()=>chooseTool('inspect')}>◎ Observar</button>
   {(a||b)&&<button type="button" onClick={()=>{setA(null);setB(null)}}>Limpar régua</button>}
  </div>
  {isDm&&<div className="ca-fields ca-grid-config"><label>Unidade<select value={unit} disabled={busy} onChange={e=>onPatch({unit:e.target.value})}><option value="m">Metros</option><option value="ft">Pés</option><option value="u">Unidades</option></select></label><label>Distância por célula<input type="number" min=".1" max="100" step=".1" value={scene.scale} disabled={busy} onChange={e=>onPatch({scale:Math.max(.1,Math.min(100,Number(e.target.value)||.1))})}/></label>{scene.grid==='square'&&<label>Método de medição<select value={scene.metric} disabled={busy} onChange={e=>onPatch({metric:e.target.value})}><option value="diagonal">Diagonal = 1 célula</option><option value="orthogonal">Somente ortogonal</option><option value="euclidean">Linha reta</option></select></label>}</div>}
  {tool==='pin'&&isDm&&<div className="ca-pin-editor"><div className="ca-fields"><label>Tipo de marcador<select value={kind} onChange={e=>setKind(e.target.value)}>{Object.entries(PIN_TYPES).map(([id,p])=><option key={id} value={id}>{p.icon} {p.label}</option>)}</select></label><label>Título<input maxLength={80} value={label} onChange={e=>setLabel(e.target.value)} placeholder="Ex.: Muro de pedra"/></label><label>Raio (células)<input type="number" min="0" max="12" value={radius} onChange={e=>setRadius(Math.max(0,Math.min(12,Math.round(Number(e.target.value)||0))))}/></label></div><label>Observação pública<textarea rows={2} maxLength={500} value={note} onChange={e=>setNote(e.target.value)} placeholder="Ex.: cobertura parcial; +2 de defesa se a regra da mesa permitir."/></label><small>Toque em uma célula para adicionar. Todos os membros verão o marcador e a observação.</small></div>}
  <div className="ca-map-navigation"><span>Zoom do mapa</span><button type="button" aria-label="Diminuir zoom" disabled={zoom<=32} onClick={()=>setZoom(z=>Math.max(32,z-8))}>−</button><output>{Math.round(zoom/48*100)}%</output><button type="button" aria-label="Aumentar zoom" disabled={zoom>=80} onClick={()=>setZoom(z=>Math.min(80,z+8))}>＋</button><button type="button" onClick={()=>setZoom(48)}>Padrão</button></div>
  <div className="ca-grid-scroll" tabIndex={0} role="region" aria-label="Mapa tático rolável"><div className={'ca-grid '+scene.grid+' ca-tool-'+tool} style={{...boardStyle,'--cols':scene.cols,'--rows':scene.rows,'--cell':zoom+'px'}}>{Array.from({length:scene.rows},(_,y)=><div key={y} className="ca-grid-row">{Array.from({length:scene.cols},(_,x)=>{
   const pins=scene.pins.filter(p=>p.x===x&&p.y===y),areas=reached(x,y),point={x,y},endpoint=(a?.x===x&&a?.y===y)||(b?.x===x&&b?.y===y);
   return <div key={x} className={'ca-cell'+(endpoint?' ca-measure-end':'')} role="group" aria-label={'Célula '+(x+1)+', '+(y+1)} onDragOver={e=>{if(canEdit&&tool==='move')e.preventDefault()}} onDrop={e=>{if(!canEdit||tool!=='move')return;e.preventDefault();const id=e.dataTransfer.getData('text/plain');if(scene.tokens.some(t=>t.id===id))move(id,x,y)}}>
    {areas.length>0&&<span className="ca-cell-area" style={{backgroundColor:PIN_TYPES[areas[0].type].color}}/>}
    <button type="button" className="ca-cell-target" aria-label={'Selecionar célula '+(x+1)+', '+(y+1)} disabled={(tool==='move'&&(!canEdit||!token))||(tool==='pin'&&!canEdit)} onClick={()=>hit(x,y)}/>
    {pins.length>0&&<div className="ca-cell-pins">{pins.slice(0,3).map(p=><button key={p.id} type="button" className="ca-map-pin" style={{'--pin-color':PIN_TYPES[p.type].color}} title={p.label||PIN_TYPES[p.type].label} aria-label={p.label||PIN_TYPES[p.type].label} onClick={()=>tool==='ruler'?hit(x,y):tool==='pin'?hit(x,y):setPinId(p.id)}>{PIN_TYPES[p.type].icon}</button>)}{pins.length>3&&<small>+{pins.length-3}</small>}</div>}
    {scene.tokens.filter(t=>t.x===x&&t.y===y).map(t=><div key={t.id} className="ca-token-wrap" draggable={canEdit&&tool==='move'} onDragStart={e=>{e.dataTransfer.setData('text/plain',t.id);selectToken(t.id)}}>{renderToken(t,'',()=>tool==='move'||tool==='inspect'?selectToken(t.id):hit(x,y))}</div>)}
   </div>
  })}</div>)}
  {p1&&p2&&<svg className="ca-measure-line" viewBox={'0 0 '+width+' '+height} preserveAspectRatio="none" aria-hidden="true"><line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#101818" strokeWidth=".13"/><line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#ffdc76" strokeWidth=".06" strokeDasharray=".18 .10"/><circle cx={p1.x} cy={p1.y} r=".12" fill="#ffdc76"/><circle cx={p2.x} cy={p2.y} r=".12" fill="#ffdc76"/></svg>}
  </div></div>
  <div className="ca-grid-hint" role="status">{tool==='ruler'?(a&&b?<strong>↗ {distanceText(a,b,scene)}</strong>:a?'Toque no destino da régua.':'Toque na origem da medição.'):tool==='pin'?'Toque no mapa para posicionar o marcador.':tool==='inspect'?'Toque em um token para selecioná-lo ou em um pin para ler a observação.':'Selecione um token e toque na célula de destino. Deslize para navegar pelo mapa; no computador, também pode arrastar tokens.'}</div>
  {scene.pins.length>0&&<div className="ca-pin-list"><strong>Marcadores do mapa ({scene.pins.length})</strong><div>{scene.pins.map(p=><button key={p.id} type="button" aria-pressed={pinId===p.id} onClick={()=>setPinId(p.id)}><span style={{color:PIN_TYPES[p.type].color}}>{PIN_TYPES[p.type].icon}</span> {p.label||PIN_TYPES[p.type].label} · {p.x+1},{p.y+1}</button>)}</div></div>}
  {pin&&<aside className="ca-pin-editor"><header><strong style={{color:PIN_TYPES[pin.type].color}}>{PIN_TYPES[pin.type].icon} {pin.label||PIN_TYPES[pin.type].label}</strong><button type="button" onClick={()=>setPinId('')}>Fechar</button></header>{canEdit?<><div className="ca-fields"><label>Tipo<select value={pin.type} onChange={e=>editPin({type:e.target.value})}>{Object.entries(PIN_TYPES).map(([id,p])=><option key={id} value={id}>{p.label}</option>)}</select></label><label>Título<input maxLength={80} value={pin.label} onChange={e=>editPin({label:e.target.value})}/></label><label>Raio (células)<input type="number" min="0" max="12" value={pin.radius} onChange={e=>editPin({radius:Math.max(0,Math.min(12,Math.round(Number(e.target.value)||0)))})}/></label></div><label>Observação pública<textarea rows={2} maxLength={500} value={pin.note} onChange={e=>editPin({note:e.target.value})}/></label><button type="button" onClick={()=>{onPatch({pins:scene.pins.filter(p=>p.id!==pin.id)});setPinId('')}}>Remover marcador</button></>:<><p>{pin.note||'Sem observações.'}</p>{pin.radius>0&&<small>Área: {pin.radius} células de raio</small>}</>}</aside>}
 </section>
}
