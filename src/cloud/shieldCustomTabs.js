const text=(v,n)=>String(v??'').slice(0,n);
export function normalizeShieldTabs(value){
 if(!Array.isArray(value))return [];
 return value.slice(0,24).filter(t=>t&&typeof t==='object'&&typeof t.id==='string').map(t=>({id:text(t.id,80),title:text(t.title,80)||'Nova aba',body:text(t.body,15000),columns:(Array.isArray(t.columns)?t.columns:[]).slice(0,8).map(v=>text(v,120)),rows:(Array.isArray(t.rows)?t.rows:[]).slice(0,60).filter(Array.isArray).map(r=>r.slice(0,8).map(v=>text(v,500))),image:typeof t.image==='string'&&t.image.length<=350000&&/^data:image\/(webp|png|jpeg);base64,[a-z0-9+/=]+$/i.test(t.image)?t.image:''}));
}
export function newShieldTab(id){return {id,title:'Nova aba',body:'',columns:[],rows:[],image:''}}
export function parseShieldTable(value){const lines=String(value||'').split(/\r?\n/).filter(l=>l.trim()).slice(0,61).map(l=>l.split('\t').slice(0,8));return {columns:lines[0]||[],rows:lines.slice(1)}}
export function formatShieldTable(tab){return tab.columns.length?[tab.columns,...tab.rows].map(r=>r.join('\t')).join('\n'):''}
