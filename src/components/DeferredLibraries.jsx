import React, {lazy, Suspense, useEffect} from 'react';
import {createPortal} from 'react-dom';

// As folhas já eram globais. Mantê-las no carregamento inicial conserva a ordem
// de temas e as correções de contraste; só o código e os dados passam a ser tardios.
import './dndLibraryModal.css';
import '../systems/dnd5e/dnd-sheet-themes.css';
import '../systems/ordemParanormal/ordem-library.css';
import '../systems/skyfall/skyfall-library.css';
import '../systems/fabulaUltima/fabula-library.css';
import './otherSystemLibrary.css';

function ModalStatus({label, onClose, failed=false}) {
  useEffect(()=>{
    function handleKey(event){ if(event.key==='Escape') onClose?.(); }
    window.addEventListener('keydown',handleKey);
    return ()=>window.removeEventListener('keydown',handleKey);
  },[onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[310] flex items-center justify-center bg-black/60 p-4">
      <section className="w-full max-w-sm rounded-lg border border-gray-500 bg-white p-4 text-gray-900 shadow-lg" role="dialog" aria-modal="true" aria-label={label}>
        <div className="flex items-center justify-between gap-4">
          <strong>{label}</strong>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded px-3 py-1 text-xl font-bold">×</button>
        </div>
        <p className="mt-3 text-sm" role={failed?'alert':'status'}>
          {failed?'Não foi possível carregar a biblioteca. Seus dados foram preservados. Feche e tente novamente; se persistir, salve sua ficha antes de atualizar a página.':'Carregando biblioteca…'}
        </p>
      </section>
    </div>,document.body);
}

class DeferredBoundary extends React.Component {
  constructor(props){ super(props); this.state={failed:false}; }
  static getDerivedStateFromError(){ return {failed:true}; }
  render(){ return this.state.failed?this.props.fallback:this.props.children; }
}

// Não monta nem computa filtros das bibliotecas enquanto estiverem fechadas.
function deferredModal(label, load) {
  const Library = lazy(load);
  return function LibraryOnDemand(props) {
    if(!props.open) return null;
    return <DeferredBoundary fallback={<ModalStatus label={label} onClose={props.onClose} failed/>}>
      <Suspense fallback={<ModalStatus label={label} onClose={props.onClose}/>}>
        <Library {...props}/>
      </Suspense>
    </DeferredBoundary>;
  };
}

const DndLibraryModal = deferredModal('Biblioteca de D&D', ()=>import('./DndLibraryModal.jsx'));
export const OrdemLibraryModal = deferredModal('Biblioteca de Ordem Paranormal', ()=>import('../systems/ordemParanormal/OrdemLibraryModal.jsx'));
export const SkyfallLibraryModal = deferredModal('Biblioteca de Skyfall', ()=>import('../systems/skyfall/SkyfallLibraryModal.jsx'));
export const FabulaLibraryModal = deferredModal('Biblioteca de Fábula Última', ()=>import('../systems/fabulaUltima/FabulaLibraryModal.jsx'));
export const OtherSystemLibraryModal = deferredModal('Biblioteca', ()=>import('./OtherSystemLibraryModal.jsx'));
export default DndLibraryModal;

const RegularCatalog = lazy(()=>import('./ThreatCatalog.jsx'));
const SrdCatalog = lazy(()=>Promise.all([
  import('./ThreatCatalog.jsx'),
  import('../systems/dnd5e/srd521-monsters.js')
]).then(([catalog, srd])=>({
  default: function LoadedSrdCatalog(props) {const Catalog=catalog.default;return <Catalog {...props} groups={srd.SRD521_MONSTER_GROUPS}/>;}
})));
function CatalogStatus({failed=false}) {
  return <p className="rounded-lg border border-gray-300 p-4 text-sm" role={failed?'alert':'status'}>
    {failed?'Não foi possível carregar os modelos. Você ainda pode criar uma ficha em branco. Feche e tente novamente; se persistir, salve antes de atualizar a página.':'Carregando modelos de ameaças…'}
  </p>;
}
export function ThreatCatalog({sourceCatalog,...props}) {
  const Catalog=sourceCatalog==='srd521'?SrdCatalog:RegularCatalog;
  return <DeferredBoundary fallback={<CatalogStatus failed/>}>
    <Suspense fallback={<CatalogStatus/>}>
      <Catalog {...props}/>
    </Suspense>
  </DeferredBoundary>;
}
