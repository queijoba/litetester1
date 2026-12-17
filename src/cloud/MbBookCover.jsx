import * as React from 'react';
import {mbCoverCandidates} from './mbLiteCatalog.js';
export default function MbBookCover({bookId,title='',fallback='📕'}){const [attempt,A]=React.useState(0);const sources=mbCoverCandidates(bookId);React.useEffect(()=>A(0),[bookId]);return sources[attempt]?<img className="mb-book-cover-art" src={sources[attempt]} alt={title?'Capa de '+title:'Capa do livro'} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>A(v=>v+1)}/>:<span className="mb-book-cover-fallback" role="img" aria-label="Capa indisponível">{fallback}</span>}
