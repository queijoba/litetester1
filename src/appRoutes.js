export const JOURNEY_PATHS={campaigns:'/campanhas',groups:'/grupos',chat:'/chat',account:'/online'};
export const ACCOUNT_TABS={sync:'sincronizacao',groups:'grupos',chat:'chat',inbox:'recebidos',admin:'administracao'};
const clean=p=>String(p||'/').replace(/\\/+$/,'')||'/';
export function journeyTab(path,search=''){const p=clean(path);const legacy=new URLSearchParams(search);const matched=Object.keys(JOURNEY_PATHS).find(t=>JOURNEY_PATHS[t]===p);return matched||(legacy.get('jornadas')==='1'?(Object.hasOwn(JOURNEY_PATHS,legacy.get('tab'))?legacy.get('tab'):'campaigns'):null)}
export function accountTab(path,search=''){const p=clean(path),legacy=new URLSearchParams(search);if(p==='/conta'||p==='/yconta')return 'sync';const tab=Object.keys(ACCOUNT_TABS).find(k=>['/conta/','/yconta/'].some(prefix=>p===prefix+ACCOUNT_TABS[k]));return tab||(legacy.get('openAccount')==='1'?(Object.hasOwn(ACCOUNT_TABS,legacy.get('accountTab'))?legacy.get('accountTab'):'sync'):null)}
