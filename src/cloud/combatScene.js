import {cleanPins,cleanTags,activeTags} from './tacticalTools.js';
const MODES=['grid','retro','rpgmaker','list'];
export const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number.isFinite(Number(v))?Number(v):min));
export const numeric=v=>v===null||v===undefined||v===''||v==='—'||!Number.isFinite(Number(v))?null:Number(v);
export function readCombat(board={}){
 const s=board.combatScene&&typeof board.combatScene==='object'?board.combatScene:{};
 const cols=Math.round(clamp(s.cols??12,4,24)),rows=Math.round(clamp(s.rows??8,4,18));
 const tokens=(Array.isArray(s.tokens)?s.tokens:(board.initiative||[]).map((r,i)=>({id:r.id,name:r.name,initiative:r.score,side:'ally',x:i%cols,y:Math.floor(i/cols)}))).slice(0,80).map((t,i)=>({...t,id:String(t.id||'unit-'+i),side:t.side==='enemy'?'enemy':'ally',x:Math.round(clamp(t.x,0,cols-1)),y:Math.round(clamp(t.y,0,rows-1)),initiative:numeric(t.initiative)??0,tags:cleanTags(t.tags)}));
 return {...s,mode:MODES.includes(s.mode)?s.mode:'list',cols,rows,grid:s.grid==='hex'?'hex':'square',scale:clamp(s.scale??1.5,.1,100),map:typeof s.map==='string'?s.map:'',title:String(s.title??board.encounter??''),round:Math.max(1,Math.round(numeric(s.round??board.round)??1)),tokens,pins:cleanPins(s.pins,cols,rows),unit:['m','ft','u'].includes(s.unit)?s.unit:'m',metric:['diagonal','orthogonal','euclidean'].includes(s.metric)?s.metric:'diagonal',activeId:tokens.some(t=>t.id===s.activeId)?s.activeId:'',log:Array.isArray(s.log)?s.log.slice(-80):[]};
}
export const sortedTokens=s=>[...s.tokens].sort((a,b)=>b.initiative-a.initiative);
export function advanceTurn(s){
 const order=sortedTokens(s);if(!order.length)return s;
 const i=order.findIndex(t=>t.id===s.activeId),next=(i+1)%order.length;
 const round=s.round+(i>=0&&next===0?1:0);return {...s,activeId:order[next].id,round,tokens:s.tokens.map(t=>({...t,tags:activeTags(t,round)}))};
}
export function gridDistance(a,b,grid){
 if(!a||!b)return null;
 if(grid!=='hex')return Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 const cube=p=>{const q=p.x-(p.y-(p.y&1))/2;return [q,-q-p.y,p.y]};
 const x=cube(a),y=cube(b);return Math.max(...x.map((v,i)=>Math.abs(v-y[i])));
}
export function scenePatch(s){return {combatScene:s,round:s.round,encounter:s.title,initiative:sortedTokens(s).map(t=>({id:t.id,name:t.name,score:t.initiative}))}}
export function allowedImage(value){return typeof value==='string'&&(/^(https:\/\/[^\s]+)$/i.test(value)||/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(value))&&value.length<1000000}
export function appendLog(s,text){return {...s,log:[...s.log,{id:crypto.randomUUID(),round:s.round,text:String(text).slice(0,500),at:new Date().toISOString()}].slice(-80)}}
