import {AutoRoll,ItemRolls,FabulaQuickRoll} from '../../../components/diceTray/FullAuto.jsx';
import React from 'react';
import FabulaDie from './FabulaDie.jsx';
import RPGIcon from '../../shared/RPGIcon.jsx';
import './compact-sheet.css';

const attrs=[['des','Destreza'],['ast','Astúcia'],['vig','Vigor'],['von','Vontade']];
const profs=[['armaduraMarcial','Armadura marcial'],['escudoMarcial','Escudo marcial'],['armaCorpoMarcial','Corpo a corpo marcial'],['armaDistanciaMarcial','À distância marcial']];
function Panel({title,action,children,className='',section}){return <section className={'fu-compact-panel '+className} data-fu-section={section}><header><h3>{title}</h3>{action}</header><div className="fu-compact-body">{children}</div></section>}
function Field({label,value,onChange,type='text',min,className=''}){return <label className={'fu-compact-field '+className}><span>{label}</span><input aria-label={label} type={type} min={min} value={value??''} onChange={e=>onChange(type==='number'?Number(e.target.value):e.target.value)}/></label>}
function Action({children,onClick,label}){return <button type="button" aria-label={label} onClick={onClick}>{children}</button>}

export default function CompactFabulaSheet({scope}){
 const {data,updateField,updateArrayField,addToArray,removeFromArray,setFabulaTab,restoreFabulaEquipmentSlots,optimizeImageFile,showToast,setShowFabulaExtras,initialFabulaPcData}=scope;
 const [imageUrl,U]=React.useState(false),[url,V]=React.useState('');
 const bio=data.bio||{},status=data.status||{};
 const field=(label,path,value,type='text',min)=> <Field key={path} label={label} value={value} type={type} min={min} onChange={v=>updateField(path,v)}/>;
 const go=tab=>setFabulaTab(tab);
 const pvMax=Math.max(0,Number(status.pvMax)||0),crisis=Math.floor(pvMax/2),inCrisis=pvMax>0&&Number(status.pvAtual)<=crisis;
 function changeClass(i,k,v){updateField('classes',(data.classes||[]).map((c,j)=>i===j?{...c,[k]:v}:c))}
 function changePower(i,j,k,v){updateField('classes',(data.classes||[]).map((c,ci)=>ci===i?{...c,poderes:(c.poderes||[]).map((p,pi)=>pi===j?{...p,[k]:v}:p)}:c))}
 return <div className="fu-compact" data-layout="compact-v2">
 <header className="fu-compact-title"><div><small>PJ LITE / MODELO EXPERIMENTAL</small><h2>Fábula Ultima <em>TTJRPG</em></h2></div><div className="fu-compact-level">{field('Nível','nivel',data.nivel??1,'number',1)}</div></header>
 <div className="fu-compact-grid">
 <div className="fu-compact-col">
 <Panel section="identity" title="Identidade e traços">
 <div className="fu-compact-identity"><div className="fu-compact-photo"><div className="fu-compact-portrait">{bio.imagem?<img src={bio.imagem} alt="Retrato do personagem"/>:<span>RETRATO</span>}</div><div className="fu-compact-photo-buttons"><label>Foto<input aria-label="Enviar foto" type="file" accept="image/*" onChange={async e=>{const f=e.target.files?.[0];e.target.value='';if(f)try{updateField('bio.imagem',await optimizeImageFile(f,720,.82))}catch{showToast('Não foi possível usar esta imagem.')}}}/></label><Action onClick={()=>U(x=>!x)}>URL</Action>{bio.imagem&&<Action label="Remover foto" onClick={()=>updateField('bio.imagem','')}>×</Action>}</div>{imageUrl&&<div className="fu-compact-url"><input aria-label="URL da foto" type="url" value={url} onChange={e=>V(e.target.value)}/><Action onClick={()=>{if(url.trim()){updateField('bio.imagem',url.trim());V('');U(false)}}}>OK</Action></div>}</div><div className="fu-compact-bio">{field('Nome','bio.nome',bio.nome)}{field('Gênero','bio.genero',bio.genero)}{field('Identidade','bio.identidade',bio.identidade)}{field('Jogador','bio.jogador',bio.jogador)}{field('Tema','bio.tema',bio.tema)}{field('Origem','bio.origem',bio.origem)}</div></div>
 <label className="fu-compact-field"><span>Traços adicionais</span><textarea rows="2" value={bio.tracos||''} onChange={e=>updateField('bio.tracos',e.target.value)}/></label>
 </Panel>
 <Panel section="bonds" title="Laços" action={<Action onClick={()=>addToArray('lacos',{alvo:'',forca:1,emocoes:''})}>+ Laço</Action>}>
 <div className="fu-compact-bonds">{(data.lacos||[]).map((l,i)=><div className="fu-compact-bond" key={i}><Field label="Alvo" value={l.alvo} onChange={v=>updateArrayField('lacos',i,'alvo',v)}/><Field label="Força" value={l.forca??1} type="number" min={1} onChange={v=>updateArrayField('lacos',i,'forca',Math.max(1,Math.min(3,v)))}/><Field label="Emoções" value={l.emocoes} onChange={v=>updateArrayField('lacos',i,'emocoes',v)}/><Action label={'Remover laço '+(i+1)} onClick={()=>removeFromArray('lacos',i)}>×</Action></div>)}</div>{!data.lacos?.length&&<small>Nenhum laço registrado.</small>}
 </Panel>
 <Panel section="combat" title="Fábula, experiência e combate">
 <div className="fu-compact-stats">{field('Pontos de Fábula','status.fabula',status.fabula??0,'number',0)}{field('EXP','experiencia',data.experiencia??0,'number',0)}{field('Zênites','zenites',data.zenites??0,'number',0)}{field('Iniciativa','status.iniciativa',status.iniciativa??0,'number')}{field('Defesa','status.defesa',status.defesa??0,'number')}{field('Defesa mágica','status.defesaMagica',status.defesaMagica??0,'number')}</div>
 </Panel>
 <Panel section="equipment" title="Equipamento" action={<Action onClick={()=>go('combate')}>Biblioteca / Mochila →</Action>}>
 <div className="fu-compact-profs">{profs.map(([k,n])=><label key={k}><input type="checkbox" checked={!!data.equipavel?.[k]} onChange={e=>updateField('equipavel.'+k,e.target.checked)}/>{n}</label>)}</div>
 <div className="fu-compact-equip-list">{(data.equipamentos||[]).map((e,i)=><div className="fu-compact-equip" key={i}><ItemRolls item={e} kind="equipamentos"/><RPGIcon system="fabulaUltima" entry={e}/><Field label="Slot" value={e.slot} onChange={v=>updateArrayField('equipamentos',i,'slot',v)}/><Field label="Item equipado" value={e.nome} onChange={v=>updateArrayField('equipamentos',i,'nome',v)}/><Field label="Descrição / efeito" value={e.descricao} onChange={v=>updateArrayField('equipamentos',i,'descricao',v)}/><Action label={'Remover equipamento '+(i+1)} onClick={()=>removeFromArray('equipamentos',i)}>×</Action></div>)}</div>
 <div className="fu-compact-actions"><Action onClick={()=>addToArray('equipamentos',{slot:'Outro',nome:'',descricao:''})}>+ Equipamento</Action><Action onClick={restoreFabulaEquipmentSlots}>Restaurar slots</Action></div>
 </Panel>
 <Panel section="notes" title="Características"><textarea aria-label="Características" rows="3" value={data.caracteristicas||''} onChange={e=>updateField('caracteristicas',e.target.value)}/></Panel>
 </div>
 <div className="fu-compact-col">
 <Panel section="attributes" title="Atributos e condições"><FabulaQuickRoll attributes={data.atributos}/>
 <div className="fu-compact-attr-head"><span>Atributo</span><span>Base</span><span>Atual</span></div>
 {attrs.map(([k,n])=><div key={k} className="fu-compact-attr"><strong>{n}</strong><FabulaDie theme={data.fabulaTheme} diceStyle={data.fabulaDiceStyle} label={n+' Base'} value={data.atributos?.[k]?.base||'d8'} onChange={e=>updateField('atributos.'+k+'.base',e.target.value)}/><FabulaDie theme={data.fabulaTheme} diceStyle={data.fabulaDiceStyle} label={n+' Atual'} size="current" value={data.atributos?.[k]?.atual||'d8'} onChange={e=>updateField('atributos.'+k+'.atual',e.target.value)}/></div>)}
 <div className="fu-compact-conditions">{Object.keys(initialFabulaPcData.condicoes).map(k=><label key={k} data-active={!!data.condicoes?.[k]}><input type="checkbox" checked={!!data.condicoes?.[k]} onChange={e=>updateField('condicoes.'+k,e.target.checked)}/>{k.charAt(0).toUpperCase()+k.slice(1)}</label>)}</div>
 </Panel>
 <Panel section="resources" title="PV · PM · PI">
 <div className="fu-compact-resource-head"><span>Recurso</span><span>Máx.</span><span>Atual</span></div>
 {[['pv','PV','#bb5759'],['pm','PM','#518bbd'],['pi','PI','#619881']].map(([k,n,c])=>{const max=Number(status[k+'Max'])||0,now=Number(status[k+'Atual'])||0,pct=max>0?Math.max(0,Math.min(100,now/max*100)):0;return <div key={k} className="fu-compact-resource"><div className="fu-compact-resource-row"><strong style={{color:c}}>{n}</strong><input type="number" aria-label={n+' máximo'} value={status[k+'Max']??0} onChange={e=>updateField('status.'+k+'Max',Number(e.target.value))}/><input type="number" aria-label={n+' atual'} value={status[k+'Atual']??0} onChange={e=>updateField('status.'+k+'Atual',Number(e.target.value))}/></div><div className="fu-compact-meter" aria-hidden="true"><span style={{width:pct+'%',background:c}}/></div></div>})}
 <div className={'fu-compact-crisis '+(inCrisis?'active':'')}><span>{inCrisis?'EM CRISE':'Limiar de crise'}</span><strong>{crisis} PV</strong></div>
 </Panel>
 <Panel section="classes" title="Classes e poderes" action={<Action onClick={()=>go('classes')}>Editor completo →</Action>}>
 <div className="fu-compact-classes">{(data.classes||[]).map((cl,i)=><details className="fu-compact-class" key={i}><summary><RPGIcon system="fabulaUltima" entry={{nome:cl.nome,tipo:'classe'}} kind="power"/><strong>{cl.nome||'Classe sem nome'}</strong><span>Nv. {cl.nivel??1} · {(cl.poderes||[]).length} poderes</span></summary><div className="fu-compact-class-inner"><div className="fu-compact-class-fields"><Field label="Classe" value={cl.nome} onChange={v=>changeClass(i,'nome',v)}/><Field label="Nível da classe" value={cl.nivel??1} type="number" min={1} onChange={v=>changeClass(i,'nivel',v)}/></div><label className="fu-compact-field"><span>Benefícios gratuitos</span><textarea rows="2" value={cl.beneficios||''} onChange={e=>changeClass(i,'beneficios',e.target.value)}/></label>{(cl.poderes||[]).map((p,j)=><details key={j} className="fu-compact-power"><summary>{p.nome||'Poder sem nome'} {p.nivel?'· NP '+p.nivel:''}</summary><div className="fu-compact-class-inner"><Field label="Poder" value={p.nome} onChange={v=>changePower(i,j,'nome',v)}/><Field label="NP" value={p.nivel} onChange={v=>changePower(i,j,'nivel',v)}/><label className="fu-compact-field"><span>Efeito</span><textarea rows="3" value={p.desc||''} onChange={e=>changePower(i,j,'desc',e.target.value)}/></label></div></details>)}</div></details>)}</div>
 {!data.classes?.length&&<small>Nenhuma classe cadastrada.</small>}
 <div className="fu-compact-actions"><Action onClick={()=>{addToArray('classes',{nome:'',nivel:1,beneficios:'',poderes:[]});go('classes')}}>+ Classe</Action><Action onClick={()=>go('classes')}>Poderes heroicos ({(data.poderesHeroicos||[]).length})</Action></div>
 </Panel>
 <Panel section="magic" title="Magias e extras">
 <div className="fu-compact-actions"><Action onClick={()=>{if(!(data.extrasAtivos||[]).includes('magia'))updateField('extrasAtivos',[...(data.extrasAtivos||[]),'magia']);go('extra-magia')}}>Magias e rituais →</Action><Action onClick={()=>setShowFabulaExtras(true)}>Fichas extras / Atlas →</Action></div><small>Os módulos, a biblioteca e os editores completos continuam disponíveis nas abas originais.</small>
 </Panel>
 </div></div></div>
}

