import React,{useEffect,useRef} from 'react';
import {FabulaDieArt} from '../../systems/fabulaUltima/components/FabulaDie.jsx';
import {W,H,MAX_VISUAL_TOKENS,renderDiceTray} from './diceArt.js';

export function FabulaDieMark({sides,appearance}){
 return <FabulaDieArt theme={appearance.theme} diceStyle={appearance.style} value={'d'+(sides===100?10:sides)} className="pjl-dice-mark" faceValue={sides===100?'00':undefined}/>;
}

export function FabulaTrayArt({theme,tray,roll,rolling,onSettled,appearance}){
 const canvas=useRef(null);
 useEffect(()=>{
  const ctx=canvas.current?.getContext('2d');
  if(ctx)renderDiceTray(ctx,null,theme,null,19,tray,true);
 },[theme,tray]);
 useEffect(()=>{
  if(!rolling)return;
  const timer=setTimeout(onSettled,1330);
  return ()=>clearTimeout(timer);
 },[rolling,roll,onSettled]);
 const tokens=roll?.tokens?.slice(0,MAX_VISUAL_TOKENS)||[];
 const count=tokens.length,columns=Math.max(1,count<=5?count:Math.ceil(count/2));
 const rows=Math.ceil(count/columns),gap=Math.min(100,Math.floor(295/columns)),size=Math.min(gap,rows===1?100:63);
 return <div className="pjl-fabula-tray-layer" aria-hidden="true">
  <canvas ref={canvas} width={W} height={H} className="pjl-dice-art"/>
  <svg className="pjl-fabula-tray-overlay" viewBox={'0 0 '+W+' '+H}>
   {!roll&&<g transform="translate(161 45) scale(.68)" opacity=".55"><FabulaDieArt value="d8" theme={appearance.theme} diceStyle={appearance.style} width={100} height={100}/></g>}
   {tokens.map((token,i)=>{
    const row=Math.floor(i/columns),n=Math.min(columns,count-row*columns);
    const x=W/2+(i%columns-(n-1)/2)*gap,y=H/2+(row-(rows-1)/2)*70;
    return <g key={roll.id+'-'+i} transform={'translate('+x+' '+y+')'}>
     <ellipse cx="0" cy={size*.40} rx={size*.34} ry={size*.08} fill="#000" opacity=".45"/>
     {!rolling&&token.kept&&roll.mode!=='sum'&&<circle r={size*.49} fill="none" stroke="#f9d875" strokeWidth="2"/>}
     <g className={rolling?'pjl-fabula-tumble':undefined} style={{'--turn':i%2?'390deg':'-390deg',animationDelay:(i%3)*55+'ms'}}>
      <g transform={'scale('+size/100+') translate(-50 -50)'}>
       <FabulaDieArt theme={appearance.theme} diceStyle={appearance.style} value={'d'+token.sides} width={100} height={100} faceValue={rolling?undefined:token.face}/>
      </g>
     </g>
    </g>
   })}
  </svg>
 </div>
}
