export const DICE_STYLES=[
 ['auto','Automático — acompanhar tema'],['classic','Poliédricos clássicos'],['relic','Relíquias antigas'],['crystal','Cristais alongados'],['metal','Mecânicos'],['pixel','Pixel art original'],['minimal','Minimalistas 2D'],['tv','TV retrô — dados na tela'],['flower','Floral — pétalas e cores']
];
export const AUTO_DICE={classic:'classic',natural:'relic',high:'crystal',techno:'metal',delta1:'pixel',delta2:'pixel',delta3:'tv',delta4:'pixel',delta5:'flower'};
export const normalizeDiceStyle=v=>DICE_STYLES.some(([id])=>id===v)?v:'auto';
export const resolveDiceStyle=(choice,theme)=>normalizeDiceStyle(choice)==='auto'?(AUTO_DICE[theme]||'classic'):choice;
export const DICE_PALETTES={relic:['#bd8e61','#83a17b','#6f9e9e','#d2ae62'],crystal:['#be9ce9','#6cbce9','#79d9b5','#eac96e'],metal:['#9b8fbb','#6bacca','#79b5ad','#d2b57e'],flower:['#ee779b','#80b9f1','#b899e9','#f5cb56']};
export const isPixelDice=mode=>['pixel','tv','flower'].includes(mode);
export function transformPoints(points,mode){
 if(!['relic','crystal'].includes(mode))return points;
 return points.split(' ').map(p=>{const [x,y]=p.split(',').map(Number);return mode==='crystal'?[Math.round(49+(x-49)*.72),Math.round(50+(y-50)*.99)].join(','):[Math.round(49+(x-49)*.94+(y-50)*.09),Math.round(50+(y-50)*.94+(x-49)*.035)].join(',')}).join(' ');
}
export function transformLabel(label,mode){return transformPoints(label.join(','),mode).split(',').map(Number)}
export function shadeColor(hex,amount){const v=hex.replace('#','');if(v.length!==6)return hex;return '#'+[0,2,4].map(i=>{const n=parseInt(v.slice(i,i+2),16);return Math.round(amount>=0?n+(255-n)*amount:n*(1+amount)).toString(16).padStart(2,'0')}).join('')}
