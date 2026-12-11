import React,{useState} from 'react';
import {opEquipmentImage} from '../inventoryImages.js';
import './equipmentArtwork.css';
export default function EquipmentArtwork({item,large=false}){const art=opEquipmentImage(item);const [failed,setFailed]=useState('');return <span className={'op-equipment-art'+(large?' op-equipment-art-large':'')} data-kind={art.kind}>{failed!==art.src?<img src={art.src} alt={large?(art.kind==='book'?'Ilustração de ':'Ícone ilustrativo de ')+(item.nome||'equipamento'):''} loading="lazy" onError={()=>setFailed(art.src)}/>:<span role="img" aria-label="Ícone de referência">{art.glyph||'▧'}</span>}{large&&<span className="op-equipment-credit">{art.kind==='book'?art.credit:<a href={art.url} target="_blank" rel="noopener noreferrer">{art.credit}</a>}</span>}</span>}
