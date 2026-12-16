export const JOURNEY_PATHS={campaigns:'/campanhas',groups:'/grupos',chat:'/chat',forum:'/forum',account:'/conta'};
export const ACCOUNT_TABS={sync:'sincronizacao',groups:'grupos',chat:'chat',inbox:'recebidos',forum:'forum',admin:'administracao'};
const clean=p=>String(p||'/').replace(/\/+$/,'')||'/';
export function journeyTab(path,search=''){const p=clean(path);const legacy=new URLSearchParams(search);const matched=['campaigns','groups','chat','forum'].find(t=>JOURNEY_PATHS[t]===p);return matched||(legacy.get('jornadas')==='1'&&legacy.get('tab')!=='account'?(['campaigns','groups','chat'].includes(legacy.get('tab'))?legacy.get('tab'):'campaigns'):null)}
export function accountTab(path,search=''){const p=clean(path),legacy=new URLSearchParams(search);if(p==='/conta'||p==='/yconta'||p==='/online'||(legacy.get('jornadas')==='1'&&legacy.get('tab')==='account'))return 'sync';const tab=Object.keys(ACCOUNT_TABS).find(k=>['/conta/','/yconta/'].some(prefix=>p===prefix+ACCOUNT_TABS[k]));return tab||(legacy.get('openAccount')==='1'?(Object.hasOwn(ACCOUNT_TABS,legacy.get('accountTab'))?legacy.get('accountTab'):'sync'):null)}

export function liteLocation(){return window.location.pathname+window.location.search}
export function isLitePath(path){return ['/','/fichas','/ameacas','/campanhas','/grupos','/chat','/online','/conta','/yconta','/sobre','/apoio','/suporte','/materiais','/forum'].includes(clean(path))||!!accountTab(path)}
export function navigateLite(path,{replace=false}={}){
 // O editor de uma ficha compartilhada volta para a mesma sala e seção.
 if(path==='/campanhas'){
  const from=new URLSearchParams(window.location.search);
  const room=from.get('campaignId');
  if(from.has('editSheet')&&room?.startsWith('group:')){path='/grupos?grupo='+encodeURIComponent(room.slice(6));replace=true;}
  else if(from.has('editSheet')&&room&&/^[a-z0-9_-]{1,96}$/i.test(room)){
   const route=new URLSearchParams({mesa:room,secao:from.get('secao')||'fichas'});
   path+='?'+route;
   replace=true;
  }
 }
 const target=new URL(path,window.location.origin);target.pathname=browserPath(target.pathname);if(target.origin!==window.location.origin||!isLitePath(target.pathname))return false;const next=target.pathname+target.search;if(next!==liteLocation()){window.history[replace?'replaceState':'pushState']({},'',next);window.dispatchEvent(new Event('pjlite:navigate'));window.scrollTo(0,0)}return true}

// /app é apenas um endereço legado do site, nunca um destino de redirecionamento por dispositivo.
export function browserPath(path){return ({'/app':'/','/forum':'/','/materiais':'/campanhas','/chat':'/grupos','/conta/forum':'/','/conta/grupos':'/grupos','/conta/chat':'/grupos','/yconta/forum':'/','/yconta/grupos':'/grupos','/yconta/chat':'/grupos'})[clean(path)]||path}
export function safeBrowserReturn(value,origin){try{if(typeof value!=='string'||!value.startsWith('/')||value.startsWith('//'))return null;const url=new URL(value,origin);if(url.origin!==origin)return null;const path=browserPath(url.pathname);if(!isLitePath(path))return null;return path+url.search+url.hash}catch{return null}}
export function normalizeBrowserEntry(){const path=browserPath(window.location.pathname);if(path!==window.location.pathname)window.history.replaceState(window.history.state,'',path+window.location.search+window.location.hash)}
