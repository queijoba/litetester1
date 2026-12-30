import {visibleOrdemTheme,ORDEM_SHEET_THEMES} from './sheetThemes.js';
export const isOrdemSystem=system=>['ordem','ordemParanormal'].includes(system);
export function ordemCardIdentity(data){
 if(!isOrdemSystem(data?.system))return null;
 const id=visibleOrdemTheme(data.ordemTheme);
 return {id,name:ORDEM_SHEET_THEMES.find(t=>t.id===id)?.name||'Dossiê Ordo Realitas',icon:id==='dossie'?'/system-icons/ordo-realitas.webp':'/ordem-card-icons/'+id+'.svg',label:'OP'};
}
