// Private artwork lives in IndexedDB on the device. No automatic server upload.
const FORMAT='pjlite-threat-art-v1',DB='pjlite-local-threat-art',EVENT='pjlite:threat-art';
const allowed=new Set(['dragonbane','ordemParanormal','dnd5e','skyfall','fabula','3det','somdas6','rotaZero','cyberpunkRed']);
let entries=new Map();
const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const key=(system,name)=>system+':'+fold(name);
const alias=(system,name)=>{const f=fold(name);if(system==='ordemParanormal')return ({'diabo':'o diabo','deus da morte':'o deus da morte','cultista iniciante':'cultista','cultista veterano':'cultista','cultista fanatico':'cultista','policial comum':'policial','policial de elite':'policial'})[f]||f;return f};
export function parseThreatArtPack(raw){
 const pack=typeof raw==='string'?JSON.parse(raw):raw;
 if(pack?.format!==FORMAT||!Array.isArray(pack.entries)||pack.entries.length>500||!pack.entries.length)throw Error('Pacote de ícones inválido.');
 const next=new Map();let total=0;
 for(const e of pack.entries){
  if(!allowed.has(e?.system)||typeof e.name!=='string'||!fold(e.name)||e.name.length>160||typeof e.image!=='string'||e.image.length>120000||!/^data:image\/(webp|png|jpeg);base64,[a-z0-9+/=]+$/i.test(e.image))throw Error('O pacote contém uma imagem ou nome inválido.');
  total+=e.image.length;if(total>18*1024*1024)throw Error('Pacote muito grande.');
  next.set(key(e.system,e.name),{system:e.system,name:e.name,image:e.image,source:String(e.source||'').slice(0,180),page:Number(e.page)||0});
 }
 return [...next.values()];
}
function openDb(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB)return reject(Error('Armazenamento local indisponível.'));const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('packs');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error('Armazenamento indisponível.'));req.onblocked=()=>reject(Error('Feche as outras abas do PJLite.'))})}
async function dbOp(mode,fn){const db=await openDb();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('packs',mode);const req=fn(tx.objectStore('packs'));let result;req.onsuccess=()=>{result=req.result};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||req.error);tx.onabort=()=>reject(tx.error||Error('Operação cancelada.'))})}finally{db.close()}}
function install(rows){entries=new Map(rows.map(e=>[key(e.system,e.name),e]));if(typeof window!=='undefined')window.dispatchEvent(new Event(EVENT))}
export async function restoreThreatArt(){try{const rows=await dbOp('readonly',s=>s.get('art'));if(rows)install(parseThreatArtPack({format:FORMAT,entries:rows}))}catch{}}
export async function importThreatArt(file){if(!file||file.size>20*1024*1024)throw Error('Escolha um pacote JSON de até 20 MB.');const rows=parseThreatArtPack(await file.text());const merged=new Map(entries);for(const e of rows)merged.set(key(e.system,e.name),e);const all=parseThreatArtPack({format:FORMAT,entries:[...merged.values()]});await dbOp('readwrite',s=>s.put(all,'art'));install(all);return rows.length}
export async function clearThreatArt(){await dbOp('readwrite',s=>s.delete('art'));install([])}
export function threatArtCount(){return entries.size}
export function threatArtwork(data={},system=''){
 const sys=allowed.has(data.system)?data.system:system;if(!allowed.has(sys))return '';
 const names=[data.nomeOriginal,data.nome,data.bio?.nome,data.name].filter(Boolean);
 for(const n of names){const match=entries.get(key(sys,n))||entries.get(key(sys,alias(sys,n)));if(match)return match.image}
 // Bestiary NPC variants use suffixes such as "Goblin - Batedor". Match longest
 // known name, only in Dragonbane, and only recognized role suffixes.
 if(sys==='dragonbane'){for(const n of names){const f=fold(n);for(const e of [...entries.values()].filter(e=>e.system===sys).sort((a,b)=>b.name.length-a.name.length)){const base=fold(e.name);if(f.startsWith(base+' ')&&/^(batedor|guerreiro|ladrao|chefe|lider|mago|cacador|xama|archeiro|arqueiro|soldado|guardiao|veterano|comum|capitao|sacerdote)( |$)/.test(f.slice(base.length+1)))return e.image}}}
 return '';
}
