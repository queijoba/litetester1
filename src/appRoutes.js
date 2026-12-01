export const JOURNEY_PATHS={campaigns:'/campanhas',groups:'/grupos',chat:'/chat',account:'/conta'};
export const ACCOUNT_TABS={sync:'sincronizacao',groups:'grupos',chat:'chat',inbox:'recebidos',admin:'administracao'};
const clean=p=>String(p||'/').replace(/\/+$/,'')||'/';
export function journeyTab(path,search=''){const p=clean(path);const legacy=new URLSearchParams(search);const matched=['campaigns','groups','chat'].find(t=>JOURNEY_PATHS[t]===p);return matched||(legacy.get('jornadas')==='1'&&legacy.get('tab')!=='account'?(['campaigns','groups','chat'].includes(legacy.get('tab'))?legacy.get('tab'):'campaigns'):null)}
export function accountTab(path,search=''){const p=clean(path),legacy=new URLSearchParams(search);if(p==='/conta'||p==='/yconta'||p==='/online'||(legacy.get('jornadas')==='1'&&legacy.get('tab')==='account'))return 'sync';const tab=Object.keys(ACCOUNT_TABS).find(k=>['/conta/','/yconta/'].some(prefix=>p===prefix+ACCOUNT_TABS[k]));return tab||(legacy.get('openAccount')==='1'?(Object.hasOwn(ACCOUNT_TABS,legacy.get('accountTab'))?legacy.get('accountTab'):'sync'):null)}

export function liteLocation(){return window.location.pathname+window.location.search}
export function isLitePath(path){return ['/','/fichas','/ameacas','/campanhas','/grupos','/chat','/online','/conta','/yconta'].includes(clean(path))||!!accountTab(path)}
export function navigateLite(path,{replace=false}={}){const target=new URL(path,window.location.origin);if(target.origin!==window.location.origin||!isLitePath(target.pathname))return false;const next=target.pathname+target.search;if(next!==liteLocation()){window.history[replace?'replaceState':'pushState']({},'',next);window.dispatchEvent(new Event('pjlite:navigate'));window.scrollTo(0,0)}return true}
