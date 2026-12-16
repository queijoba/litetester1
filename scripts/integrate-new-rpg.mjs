import {readFileSync,writeFileSync} from 'node:fs';
// Prévia pausada: o seletor de criação não oferece sistemas experimentais.
// Os modelos e editores permanecem disponíveis para fichas já salvas.
const path='src/PJLiteApp.jsx';let app=readFileSync(path,'utf8');
if(!app.includes('NEW_RPG_FINAL_PATCH')){
const rep=(a,b)=>{if(!app.includes(a))throw Error('New RPG anchor: '+a);app=app.replace(a,b)};
rep("import CyberpunkEditor,{CyberpunkBanner} from './systems/cyberpunk/Editor.jsx';","import CyberpunkEditor,{CyberpunkBanner} from './systems/cyberpunk/Editor.jsx';\nimport NewRpgEditor from './systems/newRpg/Editor.jsx';\nimport {names as NEW_SYSTEMS,createNewSheet,newSheetChat} from './systems/newRpg/model.js';");
rep("if(item.system==='cyberpunkRed')return cyberpunkChat(item);","if(NEW_SYSTEMS[item.system])return newSheetChat(item);\n            if(item.system==='cyberpunkRed')return cyberpunkChat(item);");
rep("const isCyberpunk=data.system==='cyberpunkRed';","const isCyberpunk=data.system==='cyberpunkRed';\n            const isNewRpg=!!NEW_SYSTEMS[data.system];");
rep("const topBarColor = isCyberpunk?","const topBarColor = isNewRpg?(data.system==='morkBorg'?'bg-black':'bg-[#422421]'):isCyberpunk?");
rep("{isCyberpunk?'CYBERPUNK RED","{isNewRpg?NEW_SYSTEMS[data.system]:isCyberpunk?'CYBERPUNK RED");
rep("{isCyberpunk?<CyberpunkEditor","{/* NEW_RPG_FINAL_PATCH */}\n                    {isNewRpg?<NewRpgEditor key={data.id} data={data} setData={setData} showToast={showToast}/>:isCyberpunk?<CyberpunkEditor");
app=app.replaceAll("data.type !== 'pc' && !isCyberpunk &&","data.type !== 'pc' && !isCyberpunk && !isNewRpg &&");
// Paused systems remain editable but do not appear in collection filter options.
rep("const isCyberpunk=char.system==='cyberpunkRed';","const isCyberpunk=char.system==='cyberpunkRed';\n                                        const newRpgName=NEW_SYSTEMS[char.system];");
rep(":isCyberpunk?`PV ${char.cpr?.hp??35} • €$ ${char.cpr?.money??0}`:",":char.system==='alpha3det'?`PV ${char.alpha?.hp??1} • PM ${char.alpha?.mp??1}`:isCyberpunk?`PV ${char.cpr?.hp??35} • €$ ${char.cpr?.money??0}`:");
rep(":isCyberpunk?`${char.bio?.profissao||'Edgerunner'} • ${char.cpr?.rank??4}º grau`:",":char.system==='alpha3det'?`${char.bio?.profissao||'Aventureiro'} • ${char.alpha?.budget??5} pts`:isCyberpunk?`${char.bio?.profissao||'Edgerunner'} • ${char.cpr?.rank??4}º grau`:");
rep(":isCyberpunk?'Cyberpunk RED':",":newRpgName?newRpgName:isCyberpunk?'Cyberpunk RED':");
rep("{sys==='cyberpunkRed'?`${threat.bio?.profissao||'NPC'} • PV ${threat.cpr?.hp??35}`:","{sys==='alpha3det'?`${threat.bio?.profissao||'NPC'} • PV ${threat.alpha?.hp??1}`:sys==='cyberpunkRed'?`${threat.bio?.profissao||'NPC'} • PV ${threat.cpr?.hp??35}`:");
rep(":sys==='cyberpunkRed'?'Cyberpunk RED • NPC':",":NEW_SYSTEMS[sys]?NEW_SYSTEMS[sys]+' • NPC':sys==='cyberpunkRed'?'Cyberpunk RED • NPC':");
rep('<button type="button" className="cpr-picker"','{Object.entries(NEW_SYSTEMS).filter(([key])=>[].includes(key)).map(([key,name])=><button key={key} type="button" className={"nr-picker "+(key==="morkBorg"?"mork":key==="alpha3det"?"alpha":"")} onClick={()=>{setShowSystemModal(false);loadTemplate(createNewSheet(key,createTarget==="pc"?"pc":"pnj"))}}><b>{key==="morkBorg"?"MB":key==="alpha3det"?"α":"PF2"}</b><span><strong>{name}</strong><small>{createTarget==="pc"?"Personagem":"NPC / ameaça"} · Prévia</small></span></button>)}\n                                        <button type="button" className="cpr-picker"');
}
// Also clean up generated sources from earlier releases, without touching saved sheets.
app=app.replace(/<option value="(?:morkBorg|pathfinder2e|alpha3det)">[^<]*<\/option>/g,'');
writeFileSync(path,app,'utf8');
