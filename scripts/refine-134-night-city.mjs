import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const path='src/PJLiteApp.jsx';
let app=readFileSync(path,'utf8');
const rep=(a,b)=>{assert(app.includes(a),'Night City / RZ anchor: '+a.slice(0,100));app=app.replace(a,b)};
if(!app.includes('PJLITE_RZ_DERIVATION_NAV')){
  rep("theme === 'dark' ? 'theme-dark'","theme === 'cyberpunk' ? 'theme-cyberpunk' : theme === 'dark' ? 'theme-dark'");
  rep('<option value="dark">Tema: Modo Escuro</option>','<option value="cyberpunk">Tema: Cyberpunk RED / Night City</option><option value="dark">Tema: Modo Escuro</option>');
  // Keep Rota Zero data, editors, campaign IDs and all creation models.
  const system=app.indexOf('{showSystemModal && ReactDOM.createPortal(');
  const end=app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal(',system);
  assert(system>=0&&end>system);
  let picker=app.slice(system,end);
  const rz=picker.indexOf("{createTarget === 'pc' && (",picker.indexOf('setShow3DetModelModal(true)'));
  // Remover exclusivamente os dois cartões RZ, não os sistemas inseridos depois.
  const threatCard=picker.indexOf("{createTarget !== 'pc' && (",rz);
  const threatHandler=picker.indexOf('setShowRotaZeroThreatModal(true)',threatCard);
  const blockEnd=/\n\s*\)\}/.exec(picker.slice(threatHandler));
  assert(blockEnd,'Fim do cartão de ameaça RZ não encontrado');
  const close=threatHandler+blockEnd.index+blockEnd[0].length-2;
  assert(rz>=0&&threatCard>rz&&threatHandler>threatCard&&close>threatHandler,'RZ picker block not found');
  const removed=picker.slice(rz,close+2);
  assert(removed.includes('setShowRotaZeroModelModal(true)')&&removed.includes('setShowRotaZeroThreatModal(true)'));
  assert(!/setShow(?:Skyfall|Ordem|Som6)ModelModal\(true\)/.test(removed),'RZ removal must never include another system');
  picker=picker.slice(0,rz)+picker.slice(close+2);
  picker=picker.replace("NPCs • criaturas • rivais • chefes'}","NPCs • criaturas • rivais • chefes'} · Rota Zero");
  app=app.slice(0,system)+picker+app.slice(end);
  const nav='<nav className="pj-derivation-tabs" aria-label="Escolher módulo de 3D&T"><button type="button" aria-current="page" className="pj-derivation-tab is-current">3D&T Victory</button><button type="button" className="pj-derivation-tab" onClick={()=>{setShow3DetModelModal(false);if(createTarget==="pc"){setShowRotaZeroModelModal(true)}else{setShowRotaZeroThreatModal(true)}}}>Rota Zero <small>Derivação autoral</small></button></nav>';
  const modal=app.indexOf('{show3DetModelModal && ReactDOM.createPortal(');
  const scroll=app.indexOf('<div className="p-4 sm:p-6 bg-zinc-100 flex-1 overflow-y-auto space-y-5">',modal);
  assert(modal>=0&&scroll>modal,'Victory modal missing');
  app=app.slice(0,scroll)+'{/* PJLITE_RZ_DERIVATION_NAV */}'+nav+'\n'+app.slice(scroll);
  const rzNav=(kind)=>'<nav className="pj-derivation-tabs rz-derivation-tabs" aria-label="Escolher módulo de 3D&T"><button type="button" className="pj-derivation-tab" onClick={()=>{'+(kind==='pc'?'setShowRotaZeroModelModal(false)':'setShowRotaZeroThreatModal(false)')+';setShow3DetModelModal(true)}}>3D&T Victory</button><button type="button" aria-current="page" className="pj-derivation-tab is-current">Rota Zero <small>Derivação autoral</small></button></nav>';
  const threat=app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal(');
  const threatScroll=app.indexOf('<div className="overflow-y-auto p-4 space-y-3">',threat);
  assert(threatScroll>threat&&threat>=0);app=app.slice(0,threatScroll)+rzNav('pnj')+'\n'+app.slice(threatScroll);
  const pc=app.indexOf('{showRotaZeroModelModal && ReactDOM.createPortal(');
  const pcScroll=app.indexOf('<div className="p-4 overflow-y-auto space-y-4">',pc);
  assert(pcScroll>pc&&pc>=0);app=app.slice(0,pcScroll)+rzNav('pc')+'\n'+app.slice(pcScroll);
  // Cyberpunk NPC receives the shared card; PC stays as before.
  rep('<CyberpunkEditor key={data.id} data={data} setData={setData} showToast={showToast}/>','<ThreatCardWorkspace data={data} enabled={data.type!==\'pc\'} onOpen={()=>setThreatCardOpen(true)}><CyberpunkEditor key={data.id} data={data} setData={setData} showToast={showToast}/></ThreatCardWorkspace>');
  app=app.replaceAll("data.type !== 'pc' && !isCyberpunk && !isNewRpg &&","data.type !== 'pc' && !isNewRpg &&");
  // Keep log text compatible with the already published version.
  rep('MÖRK BORG, Pathfinder 2e e 3D&T Alpha permanecem experimentais, sem expansão nesta versão.','Rota Zero agora aparece como derivação de 3D&T Victory; novo tema Night City para Home e Campanhas e visual renovado das ameaças. MÖRK BORG, Pathfinder 2e e 3D&T Alpha ficam pausados.');
  writeFileSync(path,app);
}
const picker=app.slice(app.indexOf('{showSystemModal && ReactDOM.createPortal('),app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal('));
assert(!picker.includes('setShowRotaZeroModelModal(true)')&&!picker.includes('setShowRotaZeroThreatModal(true)'));
assert(app.includes('PJLITE_RZ_DERIVATION_NAV')&&app.includes('value="cyberpunk"')&&app.includes('theme-cyberpunk'));
assert(app.includes('setShowRotaZeroModelModal(true)')&&app.includes('setShowRotaZeroThreatModal(true)'));
assert(app.includes('enabled={data.type!==\'pc\'}')&&app.includes("data.type !== 'pc' && !isNewRpg && <ThreatCardModal"));
console.log('✓ Menu de derivações, tema Night City e ameaças Cyberpunk integrados.');


// O bestiário Cyberpunk deve abrir somente após a escolha do sistema.
if(!app.includes('PJLITE_CPR_THREAT_DIALOG')){
  rep('const [showSystemModal, setShowSystemModal] = useState(false);','const [showSystemModal, setShowSystemModal] = useState(false);\n            const [showCyberpunkThreatModal,setShowCyberpunkThreatModal]=useState(false);');
  rep("{createTarget!=='pc'&&<CyberpunkThreatPicker onSelect={item=>{setShowSystemModal(false);loadTemplate(item||createCyberpunkSheet('pnj'))}}/>}",'');
  rep("setShowSystemModal(false);loadTemplate(createCyberpunkSheet(createTarget==='pc'?'pc':'pnj'))","setShowSystemModal(false);if(createTarget==='pc'){loadTemplate(createCyberpunkSheet(createTarget==='pc'?'pc':'pnj'))}else{setShowCyberpunkThreatModal(true)}");
  rep("NPC • ficha inicial editável","NPCs • ameaças • bestiário");
  const anchor='{show3DetModelModal && ReactDOM.createPortal(';
  const modal='<>{/* PJLITE_CPR_THREAT_DIALOG */}{showCyberpunkThreatModal && ReactDOM.createPortal(<div className="cpr-threat-overlay" onMouseDown={e=>{if(e.target===e.currentTarget){setShowCyberpunkThreatModal(false);setCreateTarget(null)}}}><section className="cpr-threat-dialog" role="dialog" aria-modal="true" aria-label="Selecionar ameaça Cyberpunk RED"><header className="cpr-threat-dialog-head"><button type="button" onClick={()=>{setShowCyberpunkThreatModal(false);setShowSystemModal(true)}}>← Sistemas</button><h2>Cyberpunk RED</h2><button type="button" aria-label="Fechar" onClick={()=>{setShowCyberpunkThreatModal(false);setCreateTarget(null)}}>✕</button></header><div className="cpr-threat-dialog-body"><CyberpunkThreatPicker onSelect={item=>{setShowCyberpunkThreatModal(false);loadTemplate(item||createCyberpunkSheet(\'pnj\'))}}/></div></section></div>,document.body)}</>';
  rep(anchor,modal+'\n                        '+anchor);
  writeFileSync(path,app);
}
const systemsOnly=app.slice(app.indexOf('{showSystemModal && ReactDOM.createPortal('),app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal('));
assert(!systemsOnly.includes('<CyberpunkThreatPicker'),'Bestiário não pode aparecer no seletor geral');
assert(systemsOnly.includes('setShowCyberpunkThreatModal(true)')&&systemsOnly.includes("createTarget==='pc'"));
assert(app.includes('showCyberpunkThreatModal && ReactDOM.createPortal')&&app.includes('setShowCyberpunkThreatModal(false);setShowSystemModal(true)'));
assert.equal(app.split('<CyberpunkThreatPicker ').length-1,1,'Bestiário único');
console.log('✓ Cyberpunk: seleção do sistema separada do bestiário, retorno e criação de PNJ.');


// O destaque 3D&T abre diretamente o mesmo seletor de modelos da Home.
if(!app.includes('onCreate3Det={()=>')){
  rep("<CyberpunkBanner onCreate={()=>loadTemplate(createCyberpunkSheet('pc'))}>","<CyberpunkBanner onCreate={()=>loadTemplate(createCyberpunkSheet('pc'))} onCreate3Det={()=>{setCreateTarget('pc');setShow3DetModelModal(true)}}>");
  writeFileSync(path,app);
}
assert(app.includes("onCreate3Det={()=>{setCreateTarget('pc');setShow3DetModelModal(true)}}"));


// Ordem Paranormal: abrir criação nativa, sem passar por outro sistema.
if(!app.includes('onCreateOrdem={()=>')){
  rep('onCreate3Det={()=>{setCreateTarget(\'pc\');setShow3DetModelModal(true)}}>','onCreate3Det={()=>{setCreateTarget(\'pc\');setShow3DetModelModal(true)}} onCreateOrdem={()=>{setCreateTarget(\'pc\');setShowOrdemModelModal(true)}}>');
  writeFileSync(path,app);
}
assert(app.includes("onCreateOrdem={()=>{setCreateTarget('pc');setShowOrdemModelModal(true)}}"));


// Fábula Ultima: mesmo seletor de suplementos e modelos utilizado na Home.
if(!app.includes('onCreateFabula={()=>')){
  rep("onCreateOrdem={()=>{setCreateTarget('pc');setShowOrdemModelModal(true)}}>","onCreateOrdem={()=>{setCreateTarget('pc');setShowOrdemModelModal(true)}} onCreateFabula={()=>{setCreateTarget('pc');setFabulaCreateSupplements({...FABULA_DEFAULT_SUPPLEMENTS});setShowFabulaModelModal(true)}}>");
  writeFileSync(path,app);
}
assert(app.includes("onCreateFabula={()=>{setCreateTarget('pc');setFabulaCreateSupplements({...FABULA_DEFAULT_SUPPLEMENTS});setShowFabulaModelModal(true)}}"));


// Temas inspirados nos banners: valores próprios, sem migração dos dados das fichas.
if(!app.includes('value="jojo4"')){
  rep("theme === 'cyberpunk' ? 'theme-cyberpunk'","theme === 'jojo4' ? 'theme-jojo4' : theme === 'jojo9' ? 'theme-jojo9' : theme === '3det' ? 'theme-3det' : theme === 'cyberpunk' ? 'theme-cyberpunk'");
  rep('<option value="fabula">Tema: Fabula Ultima</option>','<option value="fabula">Tema: Fábula Ultima / Deltarune</option>\n                                        <option value="3det">Tema: 3D&amp;T Victory / Clássico</option>\n                                        <option value="jojo4">Tema: 3D&amp;T / Morioh (JoJo 4)</option>\n                                        <option value="jojo9">Tema: 3D&amp;T / The JOJOLands (JoJo 9)</option>');
  rep('<option value="ordem">Tema: Ordem Paranormal</option>','<option value="ordem">Tema: Ordem Paranormal / Ordo Realitas</option>');
  writeFileSync(path,app);
}
assert(app.includes("theme === 'jojo4' ? 'theme-jojo4'")&&app.includes("theme === 'jojo9' ? 'theme-jojo9'"));


// Regressão: validar o seletor REAL, não apenas a existência de editores ou banners.
const selectionStart=app.indexOf('{showSystemModal && ReactDOM.createPortal(');
const selectionEnd=app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal(',selectionStart);
assert(selectionStart>=0&&selectionEnd>selectionStart);
const selection=app.slice(selectionStart,selectionEnd);
for(const handler of ['setShowDbModelModal(true)','setShowThreatModal(true)','setShowDndModelModal(true)','setShowFabulaModelModal(true)','setShow3DetModelModal(true)','setShowSkyfallModelModal(true)','setShowOrdemModelModal(true)','setShowSom6ModelModal(true)','setShowCyberpunkThreatModal(true)']){
 assert.equal(selection.split(handler).length-1,1,'Seletor de sistemas: '+handler+' deve aparecer exatamente uma vez');
}
assert(selection.includes("createCyberpunkSheet(createTarget==='pc'?'pc':'pnj')"));
assert(!selection.includes('setShowRotaZeroModelModal(true)')&&!selection.includes('setShowRotaZeroThreatModal(true)'));
assert(selection.includes('Object.entries(NEW_SYSTEMS).filter(([key])=>[].includes(key))'));
for(const modal of ['showSkyfallModelModal','showOrdemModelModal'])assert(app.includes('{'+modal+' && ReactDOM.createPortal('),'Modal nativo '+modal);
console.log('✓ Seletor: oito sistemas principais para PJ/ameaça, Rota Zero via Victory, três prévias pausadas.');


// Limita o tema global do seletor ao próprio modal, garantindo contraste e rolagem.
if(!app.includes('pj-system-picker-dialog')){
 const a=app.indexOf('{showSystemModal && ReactDOM.createPortal('),z=app.indexOf('{showRotaZeroThreatModal && ReactDOM.createPortal(',a);
 let block=app.slice(a,z);
 assert(block.includes('max-h-[88vh]')&&block.includes('grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto min-h-0'));
 block=block.replace('className="bg-white rounded-sm shadow-2xl w-full max-w-3xl max-h-[88vh]', 'role="dialog" aria-modal="true" aria-label="Selecionar sistema" className="pj-system-picker-dialog bg-white rounded-sm shadow-2xl w-full max-w-3xl max-h-[88vh]');
 block=block.replace('className="p-4 bg-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto min-h-0"','className="pj-system-picker-grid p-4 bg-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto min-h-0"');
 app=app.slice(0,a)+block+app.slice(z);
 writeFileSync(path,app);
}

// Add the seventh carousel action only after all historical anchors were applied.
if(!app.includes('onCreateDnd={()=>')){
 rep("onCreateFabula={()=>{setCreateTarget('pc');setFabulaCreateSupplements({...FABULA_DEFAULT_SUPPLEMENTS});setShowFabulaModelModal(true)}}>","onCreateFabula={()=>{setCreateTarget('pc');setFabulaCreateSupplements({...FABULA_DEFAULT_SUPPLEMENTS});setShowFabulaModelModal(true)}} onCreateDnd={()=>loadTemplate(initialDndPcData)}>");
 writeFileSync(path,app);
}
