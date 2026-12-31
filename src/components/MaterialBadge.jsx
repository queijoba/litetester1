import React from 'react';
import {materialType,MATERIAL_LABELS} from './materialSource.js';
import './material-source.css';
export default function MaterialBadge({entry,system,personal=false}){
 const type=materialType(entry,system,personal);
 return <span className="pj-material-badge" data-material={type}>{MATERIAL_LABELS[type]}</span>
}
