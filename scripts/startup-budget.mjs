import {gzipSync} from 'node:zlib';

// Mede só os módulos alcançados por importação síncrona do entrypoint principal.
// Um catálogo pesado no caminho inicial é regressão, mesmo se estiver em outro chunk.
export function startupBudget() {
  return {
    name:'pjlite-startup-budget',
    generateBundle(_options,bundle){
      const chunks=Object.values(bundle).filter(entry=>entry.type==='chunk');
      const entries=chunks.filter(chunk=>chunk.isEntry);
      const byName=new Map(chunks.map(chunk=>[chunk.fileName,chunk]));
      const seen=new Set();
      const visit=chunk=>{
        if(!chunk||seen.has(chunk.fileName))return;
        seen.add(chunk.fileName);
        chunk.imports.forEach(name=>visit(byName.get(name)));
      };
      entries.forEach(visit);
      const initial=chunks.filter(chunk=>seen.has(chunk.fileName));
      const modules=initial.flatMap(chunk=>Object.keys(chunk.modules));
      const deferred=modules.filter(id=>/\/(?:bookThreatModels\.js|srd521-monsters(?:-\d+)?\.js|(?:Dnd|Ordem|Skyfall|Fabula|OtherSystem)LibraryModal\.jsx|ThreatCatalog\.jsx)$/.test(id));
      if(deferred.length)this.error('Biblioteca retornou ao carregamento inicial: '+deferred.join(', '));
      const bytes=initial.reduce((sum,chunk)=>sum+Buffer.byteLength(chunk.code),0);
      const gzip=initial.reduce((sum,chunk)=>sum+gzipSync(chunk.code).length,0);
      this.emitFile({type:'asset',fileName:'startup-budget.json',source:JSON.stringify({initialBytes:bytes,initialGzipBytes:gzip,initialChunks:initial.map(chunk=>chunk.fileName),deferredChunks:chunks.filter(chunk=>!seen.has(chunk.fileName)).map(chunk=>chunk.fileName)},null,2)});
      console.log('[PJLite startup] JS inicial: '+bytes+' bytes; gzip: '+gzip+' bytes; chunks sob demanda: '+(chunks.length-initial.length));
    }
  };
}
