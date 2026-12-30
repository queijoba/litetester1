import React from 'react';
import {pixelFace,getFabulaTheme} from './fabulaThemes.js';
import {resolveDiceStyle,DICE_PALETTES,isPixelDice,transformPoints,transformLabel,shadeColor} from './fabulaDiceStyles.js';
export const FABULA_DICE=['d6','d8','d10','d12'];
// Each shape uses original vector geometry with real visible facets.
const art={
 d4:{outline:'49,5 92,84 49,96 7,84',faces:[['49,5 7,84 49,66','#a4c2df'],['49,5 92,84 49,66','#7592b9'],['7,84 49,96 92,84 49,66','#456383']],label:[49,50]},
 d20:{outline:'49,3 88,24 96,65 49,96 4,65 12,24',faces:[['49,3 12,24 29,48','#c9a5e7'],['49,3 88,24 69,48','#a77ecb'],['49,3 69,48 29,48','#8b64af'],['12,24 4,65 29,48','#9579be'],['88,24 96,65 69,48','#6d4a9a'],['29,48 69,48 49,79','#785799'],['4,65 29,48 49,79','#674a8c'],['69,48 96,65 49,79','#573979'],['4,65 49,96 49,79','#4c326f'],['96,65 49,96 49,79','#442b62']],label:[49,58]},
 d6:{outline:'12,26 49,7 86,25 86,70 49,91 12,70',faces:[['12,26 49,7 86,25 49,46','#ae86e6'],['12,26 49,46 49,91 12,70','#7950bd'],['49,46 86,25 86,70 49,91','#51318e']],label:[31,56]},
 d8:{outline:'49,4 91,42 49,94 7,42',faces:[['49,4 7,42 49,58','#7197e2'],['49,4 91,42 49,58','#4265b6'],['7,42 49,94 49,58','#344e97'],['91,42 49,94 49,58','#233975']],label:[49,42]},
 d10:{outline:'49,3 78,20 91,47 80,75 49,95 18,75 7,47 20,20',faces:[['49,3 20,20 7,47 36,43','#85d5a3'],['49,3 78,20 91,47 62,43','#53b67d'],['49,3 62,43 49,74 36,43','#348d60'],['7,47 18,75 49,95 49,74 36,43','#246a4b'],['91,47 80,75 49,95 49,74 62,43','#1b513e']],label:[49,47]},
 d12:{outline:'31,6 67,6 91,29 94,62 74,89 43,96 13,79 4,46 13,21',faces:[['31,6 67,6 77,24 47,35 22,25','#fae49b'],['67,6 91,29 94,62 75,55 77,24','#dcb34e'],['47,35 77,24 75,55 54,75 28,60','#e7bd53'],['13,21 31,6 22,25 47,35 28,60 4,46','#c49639'],['4,46 28,60 54,75 43,96 13,79','#a87a2b'],['75,55 94,62 74,89 43,96 54,75','#b18832']],label:[53,47]}
};
const pixelArt=Object.fromEntries(Object.entries(art).map(([k,v])=>[k,{outline:pixelFace(v.outline),faces:v.faces.map(([p,c])=>[pixelFace(p),c])}]));

// Pixel variants deliberately share exactly the original four polyhedral silhouettes.
function Flower({x,y,color}){return <g transform={'translate('+x+' '+y+')'} shapeRendering="crispEdges"><path d="M-2 -7h4v5h5v4H2v5h-4V2h-5v-4h5z" fill={color}/><rect x="-2" y="-2" width="4" height="4" fill="#fff1b0"/><path d="M0 7v5h-4v-3" stroke="#79ae70" strokeWidth="2" fill="none"/></g>}
export function FabulaDieArt({value,theme,diceStyle='auto',faceValue,className='',width,height}){
 const die=Object.hasOwn(art,value)?value:'d8',shape=art[die],mode=resolveDiceStyle(diceStyle,theme),pixel=isPixelDice(mode),tv=mode==='tv',flower=mode==='flower',minimal=mode==='minimal',metal=mode==='metal',relic=mode==='relic',crystal=mode==='crystal';
 const i=die==='d4'?0:die==='d20'?3:FABULA_DICE.indexOf(die),palette=DICE_PALETTES[mode]||getFabulaTheme(theme).dice,tint=palette?.[i],edge=tint?shadeColor(tint,-.65):'#263638';
 const face=(original,j)=>tint?shadeColor(tint,[.34,0,-.15,-.31,-.42,-.22][j]||0):original;
 const [lx,ly]=transformLabel(shape.label,mode);
 return <svg className={(pixel?'fu-die-pixels':'fu-die-vector')+' '+className} viewBox="0 0 100 100" width={width} height={height} data-fu-dice-mode={mode} data-die={die} data-roll-face={faceValue??undefined} aria-hidden="true" focusable="false">
   {tv&&<g shapeRendering="crispEdges"><path d="M12 15h76v5h5v61h-5v5H12v-5H7V20h5z" fill="#d0a150" stroke="#ffe45c" strokeWidth="2"/><path d="M16 21h68v57H16z" fill="#11131c" stroke="#745a36" strokeWidth="3"/><path d="M30 15 21 4M70 15 79 4" stroke="#ffe5ad" strokeWidth="3"/><path d="M20 88h14v5H20zM66 88h14v5H66z" fill="#d0a150"/><rect x="74" y="80" width="4" height="3" fill="#83e49c"/><rect x="81" y="80" width="4" height="3" fill="#f4aa75"/></g>}
   <g transform={tv?'translate(20 17) scale(.60 .63)':undefined}>
   {pixel?<g shapeRendering="crispEdges"><path className="fu-pixel-outline" d={pixelArt[die].outline} fill={edge} stroke={edge} strokeWidth="4"/>{pixelArt[die].faces.map(([d,fill],j)=><path key={j} className="fu-die-face" data-face={j} d={d} style={{fill:face(fill,j),stroke:'none'}}/>)}</g>:<g>
   {minimal?<polygon points={shape.outline} fill={tint||shape.faces[1][1]} stroke={edge} strokeWidth="3"/>:<>{shape.faces.map(([points,fill],j)=><polygon key={j} className="fu-die-face" data-face={j} points={transformPoints(points,mode)} style={{fill:face(fill,j),stroke:edge,strokeDasharray:relic?'6 2':undefined}} strokeWidth="1.6" strokeLinejoin="round"/>)}<polygon className="fu-die-outline" points={transformPoints(shape.outline,mode)} fill="none" style={{stroke:edge}} strokeWidth={metal?3.5:2.4} strokeLinejoin={metal?'bevel':'round'}/></>}
   {metal&&<g fill="none" stroke={shadeColor(tint||'#97b9cb',.35)} strokeWidth="2"><polygon points={shape.outline} transform="translate(9 9) scale(.82)" opacity=".85"/><path d="M26 40h7v-9h6M67 60h-7v9h-6" strokeLinejoin="miter"/><circle cx="39" cy="31" r="2.5"/><circle cx="54" cy="69" r="2.5"/></g>}
   {crystal&&<path d="M42 14 38 27l4 5" fill="none" stroke="#fff" opacity=".65" strokeWidth="2"/>}
   {relic&&<g stroke="#f7deb4" opacity=".65" strokeWidth="2" fill="none"><path d="M24 33l4-6 4 6m-4-6v10M66 67v-9l4 4-4 5"/></g>}
   </g>}
   {flower&&<g><Flower x={27} y={die==='d8'?39:27} color={shadeColor(tint,.42)}/><Flower x={70} y={die==='d8'?53:68} color={shadeColor(tint,.25)}/></g>}
   <text className="fu-die-number" x={lx} y={ly} textAnchor="middle" dominantBaseline="central" style={{fill:'#fff',stroke:'#13141a',strokeWidth:tv?3.5:2.5,paintOrder:'stroke',fontFamily:pixel?'monospace':undefined}} fontSize={tv?(die==='d12'?33:36):crystal?(die==='d12'?20:23):die==='d12'?22:25} fontWeight="900">{faceValue??die.toUpperCase()}</text>
   </g>
   {tv&&<path d="M18 30h64M18 42h64M18 54h64M18 66h64" stroke="#fff" strokeWidth="1" opacity=".12" pointerEvents="none"/>}
  </svg>
}
export default function FabulaDie({value,onChange,label,size='base',theme,diceStyle='auto'}){
 const die=FABULA_DICE.includes(value)?value:'d8',mode=resolveDiceStyle(diceStyle,theme);
 return <div className={'fu-die fu-die--'+size} data-die={die} data-fu-dice-mode={mode}><FabulaDieArt value={die} theme={theme} diceStyle={diceStyle}/>
  <select value={die} aria-label={label} onChange={onChange} title={label+' — selecionar dado'}>{FABULA_DICE.map(d=><option key={d} value={d}>{d}</option>)}</select>
 </div>
}
