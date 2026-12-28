import fs from 'node:fs';
const path='src/PJLiteApp.jsx';
let app=fs.readFileSync(path,'utf8');
if(!app.includes('PJLITE_LIMBO_MODULE')){
const rep=(a,b)=>{if(!app.includes(a))throw Error('Limbo anchor: '+a);app=app.replace(a,b)};
rep("import {createCyberpunkSheet,cyberpunkChat} from './systems/cyberpunk/model.js';","import {createCyberpunkSheet,cyberpunkChat} from './systems/cyberpunk/model.js';\nimport LimboEditor from './systems/guardioesLimbo/Editor.jsx';\nimport {LIMBO_SYSTEM,LIMBO_ENABLED,newLimboSheet,normalizeLimboSheet,limboChat} from './systems/guardioesLimbo/model.js'; // PJLITE_LIMBO_MODULE");
rep("if(item.system==='cyberpunkRed')return cyberpunkChat(item);","if(item.system===LIMBO_SYSTEM)return limboChat(item);\n            if(item.system==='cyberpunkRed')return cyberpunkChat(item);");
rep("let templateData = normalizeMetaItem(modelo);","let templateData = normalizeLimboSheet(normalizeMetaItem(modelo));");
rep("return normalizedData;\n            };\n\n            const handleImport","return normalizeLimboSheet(normalizedData);\n            };\n\n            const handleImport");
rep("<option value=\"cyberpunkRed\">Cyberpunk RED</option>","{LIMBO_ENABLED&&<option value=\"guardioesLimbo\">Guardiões do Limbo</option>}<option value=\"cyberpunkRed\">Cyberpunk RED</option>");
rep("<button type=\"button\" className=\"cpr-picker\"","{LIMBO_ENABLED&&<button type=\"button\" className=\"gdl-picker\" onClick={()=>{setShowSystemModal(false);loadTemplate(newLimboSheet(createTarget==='pc'?'pc':'pnj'))}}><b aria-hidden=\"true\">🧸</b><span><strong>Guardiões do Limbo</strong><small>{createTarget==='pc'?'Personagem · ficha narrativa':'Coadjuvante · ficha narrativa'}</small></span></button>}<button type=\"button\" className=\"cpr-picker\"");
rep("const isCyberpunk=data.system==='cyberpunkRed';","const isCyberpunk=data.system==='cyberpunkRed';\n            const isLimbo=data.system===LIMBO_SYSTEM;");
rep("const topBarColor = isNewRpg?","const topBarColor = isLimbo?'bg-[#171717]':isNewRpg?");
rep("{isNewRpg?NEW_SYSTEMS[data.system]:isCyberpunk?'CYBERPUNK RED","{isLimbo?'GUARDIÕES DO LIMBO · '+(data.type==='pc'?'GUARDIÃO':'COADJUVANTE'):isNewRpg?NEW_SYSTEMS[data.system]:isCyberpunk?'CYBERPUNK RED");
rep("{isNewRpg?<NewRpgEditor","{isLimbo?<LimboEditor key={data.id} data={data} setData={setData} showToast={showToast}/>:isNewRpg?<NewRpgEditor");
rep(":newRpgName?newRpgName:isCyberpunk?'Cyberpunk RED':",":char.system===LIMBO_SYSTEM?'Guardiões do Limbo':newRpgName?newRpgName:isCyberpunk?'Cyberpunk RED':");
rep(":isCyberpunk?`${char.bio?.profissao||'Edgerunner'} • ${char.cpr?.rank??4}º grau`:",":char.system===LIMBO_SYSTEM?`${char.limbo?.archetype||'Guardião'} • ${char.limbo?.collection||'Sem coleção'}`:isCyberpunk?`${char.bio?.profissao||'Edgerunner'} • ${char.cpr?.rank??4}º grau`:");
rep(":isCyberpunk?`PV ${char.cpr?.hp??35} • €$ ${char.cpr?.money??0}`:",":char.system===LIMBO_SYSTEM?`Esperança ${char.limbo?.hope??0}`:isCyberpunk?`PV ${char.cpr?.hp??35} • €$ ${char.cpr?.money??0}`:");
rep(":sys==='cyberpunkRed'?'Cyberpunk RED • NPC':",":sys===LIMBO_SYSTEM?'Guardiões do Limbo • Coadjuvante':sys==='cyberpunkRed'?'Cyberpunk RED • NPC':");
rep(":sys==='cyberpunkRed'?`${threat.bio?.profissao||'NPC'} • PV ${threat.cpr?.hp??35}`:",":sys===LIMBO_SYSTEM?`${threat.limbo?.npc?.category||'Coadjuvante'} • ${threat.limbo?.npc?.reaction||'Sem reação definida'}`:sys==='cyberpunkRed'?`${threat.bio?.profissao||'NPC'} • PV ${threat.cpr?.hp??35}`:");
app=app.replaceAll("{data.type !== 'pc' && !isNewRpg &&", "{!isLimbo && data.type !== 'pc' && !isNewRpg &&");
}
// Atualiza também árvores locais já geradas pela integração anterior (idempotente).
app=app.replace("{LIMBO_SYSTEM,newLimboSheet,normalizeLimboSheet,limboChat}","{LIMBO_SYSTEM,LIMBO_ENABLED,newLimboSheet,normalizeLimboSheet,limboChat}");
app=app.replace(/(?<!\{LIMBO_ENABLED&&)<option value="guardioesLimbo">Guardiões do Limbo<\/option>/g,'{LIMBO_ENABLED&&<option value="guardioesLimbo">Guardiões do Limbo</option>}');
app=app.replace(/(?<!\{LIMBO_ENABLED&&)(<button type="button" className="gdl-picker"[\s\S]*?<\/button>)/g,'{LIMBO_ENABLED&&$1}');
fs.writeFileSync(path,app);
console.log('Guardiões do Limbo: integração de compatibilidade preservada no Tester.');
