import React from 'react';
import {ACTIONS,OTHER_PROGRESS} from './SystemPlayerAid.jsx';
import {GM_SHIELD_TABLES} from '../cloud/gmShieldTables.js';

export default function LibraryRules({system}){
 const actions=ACTIONS[system]||[];
 const tables=[...new Set([...actions,...(GM_SHIELD_TABLES[system]||[]),...(OTHER_PROGRESS[system]||[])])];
 return <section className="vl-rules" aria-label="Ações e tabelas de referência">
  {tables.map(t=><section key={t.title}>
   <h2>{t.title}</h2>
   <div tabIndex={0} role="region" aria-label={t.title}>
    <table><thead><tr>{t.columns.map((label,i)=><th scope="col" key={i}>{label}</th>)}</tr></thead>
     <tbody>{t.rows.map((row,i)=><tr key={i}>{row.map((value,j)=>j===0?<th key={j} scope="row">{value}</th>:<td key={j}>{value}</td>)}</tr>)}</tbody>
    </table>
   </div>
  </section>)}
 </section>
}
