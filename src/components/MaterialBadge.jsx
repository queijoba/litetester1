import React from 'react';
import {materialType,MATERIAL_LABELS,MATERIAL_CODES} from './materialSource.js';
import './material-source.css';
export default function MaterialBadge({entry,system,personal=false}){
 const type=materialType(entry,system,personal);
 return <abbr className="pj-material-badge" data-material={type} title={MATERIAL_LABELS[type]} aria-label={MATERIAL_LABELS[type]}>{MATERIAL_CODES[type]}</abbr>
}
