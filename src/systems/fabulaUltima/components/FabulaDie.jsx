import React from 'react';
import {pixelFace} from './fabulaThemes.js';
export const FABULA_DICE=['d6','d8','d10','d12'];
// Each shape uses original vector geometry with real visible facets.
const art={
 d6:{outline:'12,26 49,7 86,25 86,70 49,91 12,70',faces:[['12,26 49,7 86,25 49,46','#ae86e6'],['12,26 49,46 49,91 12,70','#7950bd'],['49,46 86,25 86,70 49,91','#51318e']],label:[31,56]},
 d8:{outline:'49,4 91,42 49,94 7,42',faces:[['49,4 7,42 49,58','#7197e2'],['49,4 91,42 49,58','#4265b6'],['7,42 49,94 49,58','#344e97'],['91,42 49,94 49,58','#233975']],label:[49,42]},
 d10:{outline:'49,3 78,20 91,47 80,75 49,95 18,75 7,47 20,20',faces:[['49,3 20,20 7,47 36,43','#85d5a3'],['49,3 78,20 91,47 62,43','#53b67d'],['49,3 62,43 49,74 36,43','#348d60'],['7,47 18,75 49,95 49,74 36,43','#246a4b'],['91,47 80,75 49,95 49,74 62,43','#1b513e']],label:[49,47]},
 d12:{outline:'31,6 67,6 91,29 94,62 74,89 43,96 13,79 4,46 13,21',faces:[['31,6 67,6 77,24 47,35 22,25','#fae49b'],['67,6 91,29 94,62 75,55 77,24','#dcb34e'],['47,35 77,24 75,55 54,75 28,60','#e7bd53'],['13,21 31,6 22,25 47,35 28,60 4,46','#c49639'],['4,46 28,60 54,75 43,96 13,79','#a87a2b'],['75,55 94,62 74,89 43,96 54,75','#b18832']],label:[53,47]}
};
const pixelArt=Object.fromEntries(Object.entries(art).map(([k,v])=>[k,{outline:pixelFace(v.outline),faces:v.faces.map(([p,c])=>[pixelFace(p),c])}]));
export default function FabulaDie({value,onChange,label,size='base'}){
 const die=FABULA_DICE.includes(value)?value:'d8',shape=art[die];
 return <div className={'fu-die fu-die--'+size} data-die={die}>
  <svg className="fu-die-vector" viewBox="0 0 98 100" aria-hidden="true" focusable="false">
   {shape.faces.map(([points,fill],i)=><polygon key={i} className="fu-die-face" data-face={i} points={points} fill={fill} stroke="#263638" strokeWidth="1.6" strokeLinejoin="round"/>)}
   <polygon className="fu-die-outline" points={shape.outline} fill="none" stroke="#263638" strokeWidth="2.4" strokeLinejoin="round"/>
   <text className="fu-die-number" x={shape.label[0]} y={shape.label[1]} textAnchor="middle" dominantBaseline="central" fill={die==='d12'?'#382916':'#fff'} fontSize={die==='d6'?20:23} fontWeight="900" paintOrder="stroke" stroke={die==='d12'?'#f2d684':'#263638'} strokeWidth=".8">{die}</text>
  </svg>
  <svg className="fu-die-pixels" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g shapeRendering="crispEdges"><path className="fu-pixel-outline" d={pixelArt[die].outline} fill="currentColor" stroke="currentColor" strokeWidth="4"/>{pixelArt[die].faces.map(([d,fill],i)=><path key={i} className="fu-die-face" data-face={i} d={d} fill={fill}/>)}</g><text className="fu-die-number" x={shape.label[0]} y={shape.label[1]} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={die==='d12'?22:25} fontWeight="900" stroke="#080811" strokeWidth="2" paintOrder="stroke">{die.toUpperCase()}</text></svg>
  <select value={die} aria-label={label} onChange={onChange} title={label+' — selecionar dado'}>{FABULA_DICE.map(d=><option key={d} value={d}>{d}</option>)}</select>
 </div>
}
