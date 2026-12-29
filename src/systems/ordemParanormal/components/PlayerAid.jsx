import React from 'react';
import {CLASSIC_NEX,EXPERIENCE_LEVELS,SURVIVOR_STAGE_GUIDE,EXPOSURE_EVENTS,isPreNex,survivorStage,survivorReference,classicNexAtLevel,classicLevelAtNex,classicNexChoices,experienceLevel,progressionMode,nextClassicNex,clampExposure} from '../progression.js';

const title=(name,hint)=><div className="ordem-panel-title"><span>{name}</span>{hint&&<small>{hint}</small>}</div>;
const Ref=({children})=><small className="ordem-aid-ref">{children}</small>;
const Note=({children})=><p className="ordem-aid-note">{children}</p>;
export function OrdemProgressionGuide({data,updateField,children}){
 const b=data.bio||{},survivor=b.classe==='Sobrevivente',pre=isPreNex(b.classe),mode=progressionMode(data),stage=survivorStage(b.estagio),nex=pre?0:Math.max(0,Number(b.nex??5)||0),level=pre?0:experienceLevel(b.nivelExperiencia),ref=survivorReference(data.atributos,stage),next=nextClassicNex(nex);
 const current=survivor?stage:mode==='experiencia'?level:nex;
 const track=mode==='experiencia'?EXPERIENCE_LEVELS:classicNexChoices(nex,b.classe),equivalent=mode==='experiencia'?classicNexAtLevel(level):nex,trail=[10,40,65,99].filter(n=>n<=equivalent),nextTrail=[10,40,65,99].find(n=>n>equivalent);
 const groups=mode==='experiencia'?[[1,5],[6,10],[11,15],[16,20]]:[[0,25],[26,50],[51,75],[76,Infinity]];
 const labels=survivor?['NEX','Estágio','Limite PE']:pre?['NEX','Progressão']:mode==='experiencia'?['NEX','Nível','Equivalente de classe']:mode==='patentes'?['NEX','Patente']:['NEX','Próximo marco'];
 const values=survivor?['0%',stage+'/5','1']:pre?['0%','Mundano']:mode==='experiencia'?[nex+'%',level+'/20',classicNexAtLevel(level)+'%']:mode==='patentes'?[nex+'%',b.patente||'Não informada']:[nex+'%',next===null?'Máximo regular':next+'%'];
 return <div className="ordem-player-aid space-y-3">
  <section className="ordem-panel">{title('PROGRESSÃO','Escolha o marco conforme o mestre')}
   <div className="ordem-aid-stats">{labels.map((label,i)=><div key={label}><small>{label}</small><strong>{values[i]}</strong></div>)}</div>
   {survivor?<><Note>Sobreviventes começam no estágio 1, avançam ao fim das missões e permanecem em NEX 0%. Não há nível de experiência de agente nessa classe. Na criação, distribua 3 pontos adicionais de atributo, escolha a origem e as perícias, e use armas simples. A mudança de classe depende do treinamento especial e da história.</Note>
    <div className="ordem-aid-stages">{SURVIVOR_STAGE_GUIDE.map(x=><button type="button" key={x.stage} aria-pressed={stage===x.stage} className={stage===x.stage?'ordem-aid-selected':''} onClick={()=>updateField('bio.estagio',x.stage)}><strong>Estágio {x.stage} · {x.name}</strong><span>{x.note}</span>{stage===x.stage&&<small>Atual</small>}</button>)}</div>
    <h3 className="ordem-aid-subtitle">Recursos de referência do estágio {stage}</h3><div className="ordem-aid-stats">{[['PV',ref.pv],['PE',ref.pe],['SAN',ref.san],['Perícias da classe',ref.treinadas]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
    <Note>Valores-base calculados com os atributos atuais e o estágio. Origem, trilha, poderes, ferimentos e outras modificações devem ser considerados separadamente. Com as automações ativas, mudar o estágio ajusta os recursos pela diferença. Atributos, trilha, poderes e perícias escolhidas continuam manuais.</Note>
    <Ref>Sobrevivendo ao Horror, pp. 30–32.</Ref></>:pre?<><Note>O Mundano permanece em NEX 0% e não usa estágios de Sobrevivente. A base clássica de PV, PE e SAN acompanha Vigor e Presença. Se a história permitir treinamento especial, altere a classe na aba Agente, com autorização do mestre.</Note><Ref>Livro Básico: personagens de NEX 0%; Sobrevivendo ao Horror, p. 32.</Ref></>:mode==='patentes'?<><Note>Nesta regra opcional, a patente define o limite de PD, que serve como nível equivalente para requisitos de habilidades; a exposição paranormal permanece independente. Com as automações ativas, o limite e os recursos acompanham as promoções; consulte a aba Evolução para registrar marcos.</Note><Ref>Sobrevivendo ao Horror, pp. 108–113.</Ref></>:<>
    <Note>{mode==='experiencia'?'Escolha o nível de experiência (1–20) conforme as missões; a exposição ao paranormal é independente.':'Selecione o NEX de acordo com os marcos do Livro Básico. O avanço usual é de 5%, com 99% como último marco regular.'}</Note>
    <div className="ordem-aid-groups">{groups.map(([min,max])=>{const choices=track.filter(n=>n>=min&&n<=max);return <div key={min}><h3 className="ordem-aid-subtitle">{mode==='experiencia'?`Níveis ${min}–${max}`:`NEX ${choices[0]}–${choices[choices.length-1]}%`}</h3><div className="ordem-aid-levels">{choices.map(n=><button type="button" key={n} aria-pressed={current===n} className={current===n?'ordem-aid-selected':''} onClick={()=>updateField(mode==='experiencia'?'bio.nivelExperiencia':'bio.nex',n)}><strong>{mode==='experiencia'?n+'º':n+'%'}</strong>{mode==='experiencia'&&<small>{classicNexAtLevel(n)}% eq.</small>}{mode==='classic'&&!CLASSIC_NEX.includes(n)&&<small>Salvo</small>}</button>)}</div></div>})}</div>
    {b.classe&&<div className="ordem-aid-action"><strong>Progressão da trilha · {b.trilha||b.classe}</strong><p>Marcos de habilidade: {[10,40,65,99].map(n=>mode==='experiencia'?(classicLevelAtNex(n)+'º nível'):(n+'%')).join(' · ')}.</p><p>Marcos alcançados: {trail.length}/4. {nextTrail!==undefined?'Próximo: '+(mode==='experiencia'?classicLevelAtNex(nextTrail)+'º nível':nextTrail+'% NEX')+'.':'Todos os marcos regulares alcançados.'} Confira a trilha e os demais benefícios de classe na biblioteca.</p></div>}
    {mode==='experiencia'&&<><label className="ordem-aid-exposure-input"><span>Exposição paranormal (%)</span><input type="number" min="0" max="100" aria-label="NEX independente" value={nex} onChange={e=>updateField('bio.nex',clampExposure(e.target.value))}/></label><button type="button" className="ordem-add" onClick={()=>updateField('bio.nivelExperiencia',classicLevelAtNex(nex))}>Usar nível equivalente ao NEX</button><Note>Use essa conversão somente para adaptar uma ficha da regra clássica; não vincula os dois campos.</Note></>}
    <Note>Com as automações ativas, os recursos e limites acompanham o marco escolhido; poderes, perícias e aumentos de atributos são escolhas manuais. Consulte a progressão da classe na biblioteca.</Note>
    <Ref>{mode==='experiencia'?'Sobrevivendo ao Horror, pp. 98–103.':'Livro Básico: benefícios por NEX e tabelas de classe.'}</Ref>
   </>}
  </section>
  {!pre&&mode!=='classic'&&<section className="ordem-panel">{title('EXPOSIÇÃO PARANORMAL','Regra opcional')}<div className="ordem-aid-list">{EXPOSURE_EVENTS.map(event=><div key={event.name} className="ordem-aid-action"><strong>{event.name}<em>{event.change===null?'Círculo':event.change?'+'+event.change+'%':'0%'}</em></strong><p>{event.description}</p></div>)}</div><Note>O mestre determina a intensidade real e pode reduzir exposições repetidas. O limite comum por exposição é 99%; 100% envolve situação excepcional. Ajuste o campo NEX manualmente.</Note><Ref>Sobrevivendo ao Horror, pp. 98–99.</Ref></section>}
  <section className="ordem-panel">{title('REGRAS OPCIONAIS','Ative somente se sua mesa utilizar')}{children}<Note>A aparência da ficha não muda as regras da campanha.</Note></section>
 </div>;
}

const SCENES={
 combate:{label:'Combate',intro:'A cada turno: 1 padrão + 1 movimento, ou 2 movimentos, ou 1 completa. Ações livres e reações ocorrem quando aplicáveis.',source:'Livro Básico e Escudo do Mestre: combate.',actions:[
 ['Padrão','Agredir, manobrar, preparar ou usar habilidade/item que peça ação padrão.'],
 ['Movimento','Mover-se, levantar, sacar ou guardar equipamento, manipular objetos e mirar.'],
 ['Completa','Corrida, investida ou outras ações que ocupem o turno inteiro.'],
 ['Livre / reação','Falar ou soltar um objeto; reagir quando a regra da habilidade ou defesa permitir.']]},
 investigacao:{label:'Investigação',intro:'Use sua ação por rodada para procurar informações ou colaborar. O mestre determina a urgência e a perícia adequada.',source:'Sobrevivendo ao Horror, pp. 81–83; Livro Básico: investigação.',actions:[
 ['Procurar pistas','Descreva onde e como investiga; teste a perícia apropriada.'],
 ['Busca obstinada','Ganhe um dado no teste de busca, perdendo 1d4 SAN por uso na cena (1d4 no primeiro, 2d4 no segundo, etc.).'],
 ['Facilitar investigação','Teste uma perícia para favorecer os testes do grupo (+2 quando aplicável).'],
 ['Ajudar / usar recurso','Apoie um aliado ou utilize uma habilidade ou item pertinente.'],
 ['Recapitular / compartilhar','Reveja pistas ou ajude outro personagem a relacioná-las com Intelecto (DT 15).']]},
 furtividade:{label:'Furtividade',intro:'A visibilidade individual começa em 0. Ao terminar uma rodada com 3 ou mais, o personagem é descoberto.',source:'Sobrevivendo ao Horror, pp. 92–93.',actions:[
 ['Ação comum','Aja normalmente; visibilidade +1.'],
 ['Ação discreta','Visibilidade não aumenta; movimento pela metade e um dado a menos se houver teste.'],
 ['Ação chamativa','Uma ação barulhenta ou conspícua aumenta a visibilidade em +2.'],
 ['Esconder-se','Furtividade DT 15 em geral; sucesso reduz a visibilidade em 1.'],
 ['Distrair','Enganação, normalmente DT 15; sucesso reduz a visibilidade de você ou aliado em 1. Falha aumenta a sua em 1. A DT cresce com repetição.'],
 ['Chamar atenção','Sua visibilidade +2; aliado próximo reduz a própria em 1.']]},
 perseguicao:{label:'Perseguição',intro:'Em uma perseguição a pé, Atletismo é o teste usual. Busque 3 sucessos antes de 3 falhas; a DT depende do adversário.',source:'Sobrevivendo ao Horror, pp. 90–91.',actions:[
 ['Cortar caminho','Dois dados a menos no teste; sucesso rende 2 sucessos em vez de 1. Depende do cenário.'],
 ['Esforço extra','Ganhe um dado em Atletismo e perca 1d4 PV por uso na cena (1d4 no primeiro, 2d4 no segundo, etc.).'],
 ['Criar obstáculo','Como presa, atrapalhe perseguidores; exige teste adicional e aprovação do mestre.'],
 ['Despistar','Com pelo menos um sucesso, troque Atletismo por Furtividade; ganhe 2 sucessos se passar ou 2 falhas caso contrário.'],
 ['Sacrifício','Falhe no seu teste para oferecer um dado adicional aos aliados.']]},
 interludio:{label:'Interlúdio',intro:'Em condições usuais, escolha até 2 ações de interlúdio. Algumas têm limitações ou dependem do local.',source:'Livro Básico e Escudo do Mestre: interlúdio; Sobrevivendo ao Horror, pp. 94–97.',actions:[
 ['Dormir','Recupere PV e PE conforme o descanso e seu limite; confirme a condição com o mestre.'],
 ['Relaxar','Recupere Sanidade conforme a condição de descanso. Uma vez por interlúdio.'],
 ['Alimentar-se','Uma refeição pode ajudar no descanso ou em outra atividade conforme o tipo.'],
 ['Exercitar-se / ler','Prepare bônus para um teste físico ou mental, respectivamente.'],
 ['Manutenção / revisar caso','Repare itens danificados ou reveja uma investigação em busca de pistas.'],
 ['Fabricação em campo','Se a mesa usa esta regra, consulte requisitos e o número de ações de fabricação.']]}
};
function Counter({label,value,max,onChange}){return <div className="ordem-aid-counter"><span>{label}</span><button type="button" aria-label={'Diminuir '+label} disabled={value<=0} onClick={()=>onChange(Math.max(0,value-1))}>−</button><strong aria-live="polite">{value}/{max}</strong><button type="button" aria-label={'Aumentar '+label} disabled={value>=max} onClick={()=>onChange(Math.min(max,value+1))}>+</button></div>}
export function OrdemActionGuide({data,state,setState}){
 const scene=state.scene in SCENES?state.scene:'combate',content=SCENES[scene],set=(key,value)=>setState(prev=>({...prev,[key]:value}));
 return <div className="ordem-player-aid space-y-3"><section className="ordem-panel">{title('AÇÕES','Consulta rápida do jogador')}
  <div className="ordem-aid-scene-tabs" role="group" aria-label="Tipo de cena">{Object.entries(SCENES).map(([id,s])=><button key={id} type="button" aria-pressed={id===scene} className={id===scene?'ordem-aid-selected':''} onClick={()=>set('scene',id)}>{s.label}</button>)}</div>
  <Note>{content.intro}</Note>
  <div className="ordem-aid-list">{content.actions.map(([label,description])=><div className="ordem-aid-action" key={label}><strong>{label}</strong><p>{description}</p></div>)}</div><Ref>{content.source}</Ref>
 </section>
 <section className="ordem-panel">{title('MARCADORES DA CENA','Controle manual • não altera a ficha')}
  {scene==='combate'&&<><label className="ordem-aid-exposure-input"><span>Plano do turno</span><select aria-label="Plano de ações do turno" value={state.plan||'padrao'} onChange={e=>setState(p=>({...p,plan:e.target.value,turnUsed:0}))}><option value="padrao">Padrão + movimento</option><option value="movimento">Dois movimentos</option><option value="completa">Uma completa</option></select></label><Counter label="Ações usadas" value={state.turnUsed||0} max={state.plan==='completa'?1:2} onChange={v=>set('turnUsed',v)}/><Note>Marque uma ação após usá-la. Livres e reações não contam neste marcador.</Note></>}
  {scene==='investigacao'&&<><label className="ordem-aid-exposure-input"><span>Rodadas disponíveis (mestre)</span><input type="number" min="1" max="99" value={state.urgency||4} onChange={e=>setState(p=>({...p,urgency:Math.min(99,Math.max(1,Number(e.target.value)||1)),rounds:0}))}/></label><Counter label="Rodadas utilizadas" value={state.rounds||0} max={state.urgency||4} onChange={v=>set('rounds',v)}/></>}
  {scene==='furtividade'&&<><Counter label="Visibilidade" value={state.visibility||0} max={3} onChange={v=>set('visibility',v)}/>{state.visibility>=3&&<Note>Ao fim da rodada, o personagem pode ser descoberto. Confirme com o mestre.</Note>}</>}
  {scene==='perseguicao'&&<><Counter label="Sucessos" value={state.success||0} max={3} onChange={v=>set('success',v)}/><Counter label="Falhas" value={state.failure||0} max={3} onChange={v=>set('failure',v)}/>{(state.success>=3||state.failure>=3)&&<Note>A perseguição chegou ao limite de sucessos ou falhas. Resolva a cena com o mestre.</Note>}</>}
  {scene==='interludio'&&<Counter label="Ações utilizadas" value={state.used||0} max={2} onChange={v=>set('used',v)}/>}
  <button type="button" className="ordem-add" onClick={()=>setState(p=>({...p,...(scene==='combate'?{turnUsed:0}:scene==='investigacao'?{rounds:0}:scene==='furtividade'?{visibility:0}:scene==='perseguicao'?{success:0,failure:0}:{used:0})}))}>Reiniciar marcador</button>
  <Note>Estes marcadores são temporários, ficam disponíveis enquanto esta ficha está aberta e não executam rolagens nem gastam recursos.</Note>
  {data?.bio?.classe==='Sobrevivente'&&<Note>Sobrevivente: Empenho custa 1 PE e concede +2 no teste de perícia. O limite de PE é 1 por turno, salvo a regra de custo mínimo de uma habilidade.</Note>}
 </section></div>;
}
