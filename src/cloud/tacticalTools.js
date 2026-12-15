// Visual aids only: the table adjudicates mechanical effects.
export const PIN_TYPES={
 cover:{label:'Cobertura',icon:'▣',color:'#65b9df'},obstacle:{label:'Obstáculo',icon:'▥',color:'#a7b1bc'},
 difficult:{label:'Terreno difícil',icon:'≋',color:'#d9ad62'},hazard:{label:'Perigo / armadilha',icon:'!',color:'#ec7773'},
 effect:{label:'Área de efeito',icon:'✦',color:'#ad91e8'},objective:{label:'Objetivo',icon:'◆',color:'#84d09d'},
 note:{label:'Observação',icon:'●',color:'#e7d48c'},light:{label:'Luz / escuridão',icon:'◐',color:'#f2bf79'}
};
const common=['Caído','Defendendo','Oculto','Imobilizado','Ferido','Inconsciente','Cobertura','Efeito personalizado'];
const systems={
 dnd5e:['Agarrado','Amedrontado','Atordoado','Cego','Enfeitiçado','Envenenado','Exaustão','Incapacitado','Invisível','Paralisado','Petrificado','Surdo','Contido'],
 ordemParanormal:['Abalado','Apavorado','Atordoado','Cego','Confuso','Debilitado','Enjoado','Enredado','Exausto','Fraco','Frustrado','Lento','Morrendo','Perturbado','Sangrando','Surdo','Vulnerável'],
 fabula:['Atordoado','Envenenado','Enfraquecido','Lento','Abalado','Enfurecido'],
 skyfall:['Amedrontado','Atordoado','Cego','Exausto','Envenenado','Sangrando','Vulnerável'],
 dragonbane:['Exausto','Doente','Atordoado','Zangado','Assustado','Desanimado'],
 cyberpunkRed:['Ferimento leve','Ferimento grave','Ferimento mortal','Ferimento crítico','Sangramento','Em chamas','Cobertura'],
 '3det':['Abalado','Atordoado','Fraco','Indefeso','Lento','Exausto'],
 rotaZero:['Sangrando','Contaminado','Exausto','Em pânico','Ferimento crítico','Exposto'],
 somdas6:['Ferido','Exausto','Sangrando','Amedrontado','Atordoado'],
 tormenta20:['Abalado','Agarrado','Atordoado','Cego','Confuso','Debilitado','Envenenado','Exausto','Fraco','Lento','Sangrando','Vulnerável'],
 morkBorg:['Sangrando','Envenenado','Quebrado'],pathfinder2e:['Amedrontado','Atordoado','Desajeitado','Enfraquecido','Enjoado','Lento','Ofuscado']
};
export function tagOptions(system){const key=({ordem:'ordemParanormal',fabulaUltima:'fabula',alpha3det:'3det',t20:'tormenta20'})[system]||system;return [...new Set([...(systems[key]||[]),...common])]}
const int=(value,min,max,fallback=0)=>Math.min(max,Math.max(min,Number.isFinite(Number(value))?Math.round(Number(value)):fallback));
export function cleanPins(pins,cols,rows){return (Array.isArray(pins)?pins:[]).filter(p=>p&&typeof p==='object').slice(0,100).map((p,i)=>({id:String(p.id||'pin-'+i),type:Object.hasOwn(PIN_TYPES,p.type)?p.type:'note',x:int(p.x,0,cols-1),y:int(p.y,0,rows-1),label:String(p.label||'').slice(0,80),note:String(p.note||'').slice(0,500),radius:int(p.radius,0,12)}))}
export function cleanTags(tags){return (Array.isArray(tags)?tags:[]).filter(t=>t&&typeof t==='object'&&String(t.label||'').trim()).slice(0,24).map((t,i)=>({id:String(t.id||'tag-'+i),label:String(t.label).slice(0,60),note:String(t.note||'').slice(0,200),tone:['negative','positive','neutral'].includes(t.tone)?t.tone:'neutral',until:t.until!=null&&Number.isFinite(Number(t.until))?int(t.until,1,999999):null}))}
export function activeTags(token,round){return cleanTags(token?.tags).filter(t=>t.until===null||t.until>round)}
export function measureCells(a,b,grid,metric='diagonal'){
 if(!a||!b)return null;const dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y);
 if(grid==='hex'){const cube=p=>{const q=p.x-(p.y-(p.y&1))/2;return [q,-q-p.y,p.y]};const x=cube(a),y=cube(b);return Math.max(...x.map((v,i)=>Math.abs(v-y[i])))}
 return metric==='orthogonal'?dx+dy:metric==='euclidean'?Math.hypot(dx,dy):Math.max(dx,dy);
}
export function gridPoint(p,grid){return {x:p.x+.5+(grid==='hex'&&(p.y&1)? .5:0),y:(grid==='hex'?p.y*.86:p.y)+.5}}
export function distanceText(a,b,scene){const cells=measureCells(a,b,scene.grid,scene.metric);return cells===null?'':Number(cells.toFixed(2))+' células · '+Number((cells*scene.scale).toFixed(2))+' '+(scene.unit||'m')}
