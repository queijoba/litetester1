import {DND_SHEET_THEMES,normalizeDndTheme} from './sheetThemes.js';
export function dndCardIdentity(data){if(data?.system!=='dnd5e')return null;const id=normalizeDndTheme(data.dndTheme);const t=DND_SHEET_THEMES.find(v=>v.id===id);return {id,name:t.name,icon:'/dnd-card-icons/'+id+'.svg',label:'D&D',background:t.swatches[0],accent:t.swatches[2]};}
