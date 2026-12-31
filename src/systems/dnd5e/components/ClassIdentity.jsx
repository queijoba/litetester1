import React from 'react';
import {DND_AVAILABLE_CLASSES,getDndClassByLabel} from '../classPanels.js';

// Both identity and class workspace use exactly the same saved fields.
export function ClassSelect({data,updateField}){
 const current=String(data.bio?.classe||'');
 const legacy=current&&!getDndClassByLabel(current);
 return <label className="dnd-practical-field"><span>Classe</span><select aria-label="Classe" value={current} onChange={e=>updateField('bio.classe',e.target.value)}><option value="">Selecione a classe...</option>{legacy&&<option value={current}>{current} (legado)</option>}{DND_AVAILABLE_CLASSES.map(c=><option key={c.id} value={c.label}>{c.label}{c.edition?' ('+c.edition+')':''}</option>)}</select></label>;
}

export function SubclassSelect({data,updateField}){
 const selected=getDndClassByLabel(data.bio?.classe);
 const options=selected?.subclasses||[], current=String(data.bio?.subclasse||'');
 const [custom,customize]=React.useState(Boolean(current&&!options.includes(current)));
 React.useEffect(()=>customize(Boolean(current&&!options.includes(current))),[selected?.id]);
 const isCustom=custom||Boolean(current&&!options.includes(current));
 const selectValue=isCustom?'__custom__':current;
 const unlock=3;
 return <div className="dnd-practical-subclass">
  <label className="dnd-practical-field"><span>Subclasse{selected?.subclassLabel&&selected.subclassLabel!=='Subclasse'?' · '+selected.subclassLabel:''}</span>
   <select aria-label="Subclasse" value={selectValue} disabled={!selected} onChange={e=>{if(e.target.value==='__custom__'){customize(true);if(options.includes(current))updateField('bio.subclasse','');}else{customize(false);updateField('bio.subclasse',e.target.value)}}}>
    <option value="">{selected?'Selecione a subclasse...':'Escolha a classe primeiro'}</option>{options.map(name=><option key={name} value={name}>{name}</option>)}<option value="__custom__">Homebrew / personalizada</option>
   </select>
  </label>
  {isCustom&&<input aria-label="Nome da subclasse personalizada" placeholder="Nome da subclasse" value={current&&!options.includes(current)?current:''} onChange={e=>updateField('bio.subclasse',e.target.value)}/>}
  {selected&&Number(data.bio?.nivel||1)<unlock&&<small>Nível {unlock}: escolha antecipada para planejamento.</small>}
 </div>;
}
