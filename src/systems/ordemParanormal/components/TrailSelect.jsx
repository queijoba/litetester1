import React from 'react';
import {ORDEM_LIBRARY_CATALOG} from '../libraryCatalog.js';
import {applyOrdemLibrarySelection,setFreeTrail} from '../libraryActions.js';
import {currentTrail,CUSTOM_TRAIL,matchesTrailClass,linkedTrail,stepState} from '../trailRules.js';

const trails=ORDEM_LIBRARY_CATALOG.filter(x=>x.tipo==='trilha');
const sources=['Livro Básico v1.3','Sobrevivendo ao Horror',...new Set(trails.map(x=>x.fonte).filter(x=>x.startsWith('Arquivos Secretos')).sort())];
export default function TrailSelect({data,rawSetData,updateField,showToast}){
 const b=data.bio||{},value=currentTrail(data,trails),official=trails.find(t=>t.id===value);
 const options=trails.filter(t=>matchesTrailClass(t,b.classe));
 const mismatch=official&&!matchesTrailClass(official,b.classe);
 const linked=linkedTrail(data);
 const outdated=official&&(!linked||linked.progressao?.length!==official.progressao?.length);
 function select(id){
  const choice=trails.find(t=>t.id===id);
  if(choice){
   const result=applyOrdemLibrarySelection(data,choice,'trilhas');
   rawSetData(result.data);
   const first=choice.progressao?.[0],state=first&&stepState(choice,first,data);
   showToast(state?.status==='Bloqueado'?choice.nome+' · primeira habilidade em '+state.label+'.':result.message);
  }else rawSetData(setFreeTrail(data,id===CUSTOM_TRAIL));
 }
 return <>
  <div className="op-trail-field">
   <label><span>Trilha</span><select aria-label="Trilha do personagem" value={value} onChange={e=>select(e.target.value)}>
    <option value="">Sem trilha</option>
    {mismatch&&<option value={value} disabled>{official.nome} · {official.classe}</option>}
    {sources.map(source=>{
     const group=options.filter(x=>x.fonte===source).sort((x,y)=>x.nome.localeCompare(y.nome,'pt-BR'));
     return group.length?<optgroup label={source} key={source}>{group.map(t=>
      <option key={t.id} value={t.id}>{t.nome}{!b.classe?' · '+t.classe:''}</option>)}</optgroup>:null;
    })}
    <option value={CUSTOM_TRAIL}>Homebrew / MOD</option>
   </select></label>
   {mismatch&&<small role="status">Trilha de {official.classe}. Escolha outra para esta classe.</small>}
   {!mismatch&&outdated&&<button type="button" onClick={()=>select(value)}>Atualizar marcos da trilha</button>}
   {!mismatch&&official?.requisito&&<small>{official.requisito}</small>}
   {b.classe==='Mundano'&&value===''&&<small>Mundano não possui trilha de classe.</small>}
  </div>
  {value===CUSTOM_TRAIL&&<label className="op-trail-custom"><span>Nome da trilha</span>
   <input aria-label="Nome da trilha Homebrew / MOD" placeholder="Digite sua trilha" value={b.trilha||''} onChange={e=>updateField('bio.trilha',e.target.value)}/>
  </label>}
 </>;
}
