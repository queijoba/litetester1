import React from 'react';
import {ordemEffectProfile,ordemEffectLabel,ordemEffectEligible} from '../featureEffects.js';
import './featureEffect.css';
// Pictogramas originais de categoria, não símbolos oficiais.
const glyphs={Combatente:'M5 18 18 5M12 5h6v6M5 13v5h5',Especialista:'M9 3h6v4l5 3v5l-5 3v3H9v-3l-5-3v-5l5-3z M12 10v4 M10 12h4',Ocultista:'M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6Z M12 9v6 M9 12h6',Sobrevivente:'M12 3 3 19h18L12 3z M12 9v5 M12 16v1',Mundano:'M12 3a4 4 0 0 1 0 8 4 4 0 0 1 0-8Z M5 21v-3a7 7 0 0 1 14 0v3',Sangue:'M12 3s-6 7-6 12a6 6 0 1 0 12 0c0-5-6-12-6-12Z',Morte:'M5 3h14M5 21h14M7 3v4l10 10v4M17 3v4L7 17v4',Conhecimento:'M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4z M12 7v14',Energia:'M14 2 4 14h7l-1 8 10-12h-7z',Medo:'M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6Z M12 9v6',trilha:'M5 20V4M5 8h12l3 3-3 3H5',origem:'M5 20v-9l7-7 7 7v9H5z M9 20v-5h6v5',poder:'M12 3 21 12 12 21 3 12z M12 8v8 M8 12h8'};
export function FeatureIcon({item={},kind='',large=false}){
 const type=String(item.tipo||'').toLowerCase();
 const key=glyphs[item.elemento]?item.elemento:glyphs[item.classe]?item.classe:kind==='trilhas'||type==='trilha'?'trilha':kind==='origens'||type==='origem'?'origem':'poder';
 return <span className={'op-feature-icon'+(large?' op-feature-icon--large':'')} data-feature-icon={key} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[key]}/></svg></span>;
}
export function FeatureEffect({item,kind,data,onChange,preview=false}){
 const p=ordemEffectProfile(item,kind),active=item.efeitoAtivo===true,enabled=item.efeitoAutomatico===true;
 const automatic=p.kind==='passive-auto',activeAuto=p.kind==='active-auto',activatable=activeAuto||p.kind==='active';
 const allowed=preview||!p.rule||ordemEffectEligible(item,data);
 if(!item.nome)return null;
 return <div className="op-feature-effect"><div className="op-feature-effect-row"><span className="op-feature-effect-tag" data-effect={p.kind}>{ordemEffectLabel(p)}</span>{!preview&&automatic&&<button type="button" aria-pressed={enabled} onClick={()=>onChange('efeitoAutomatico',!enabled)}>{enabled?'Desativar bônus':'Ativar bônus'}</button>}{!preview&&activatable&&<button type="button" aria-pressed={active} disabled={!allowed&&!active} onClick={()=>onChange('efeitoAtivo',!active)}>{active?'Encerrar efeito':activeAuto?'Ativar forma normal':'Marcar em uso'}</button>}</div><small>{p.label}{!preview&&p.rule&&!allowed?' • Fora da progressão, classe ou origem aplicável.':''}{!preview&&automatic&&enabled&&allowed?' • Incluído na ficha.':''}{!preview&&active?' • Em uso; encerre ao terminar.':''}{!preview&&activatable?' • Não desconta recursos.':''}</small></div>;
}
export function TrailProgress({item,data,onAcquire}){
 if(!Array.isArray(item.progressao)||!item.progressao.length)return null;
 const alternate=data.opcionais?.evolucaoPatentes||data.opcionais?.nivelExperiencia;const selected=item.nome==='Trilha: '+data.bio?.trilha&&(!item.classe||item.classe==='Geral'||item.classe===data.bio?.classe);
 return <details className="op-trail-progress"><summary>Marcos da trilha</summary><div>{item.progressao.map(step=>{const obtained=(data.habilidades||[]).some(x=>x.nome===step.nome&&x.trilha===data.bio?.trilha);const available=selected&&!alternate&&!obtained&&Number(data.bio?.nex)>=Number(step.nex);return <div key={step.nex}><b>{step.nex}% · {step.nome}</b><small>{obtained?'Registrado':alternate?'Conferir progressão':Number(data.bio?.nex)>=Number(step.nex)?'Disponível para registrar':'Futuro'}</small>{available&&<button type="button" onClick={()=>onAcquire(step)}>Registrar</button>}</div>})}</div></details>;
}
