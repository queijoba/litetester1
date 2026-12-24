import {readFileSync,writeFileSync} from 'node:fs';
const edit=(path,fn)=>{const old=readFileSync(path,'utf8');const next=fn(old);if(next!==old)writeFileSync(path,next)};
function replace(s,a,b){if(!s.includes(a))throw Error('Tormenta20 integration anchor missing: '+a.slice(0,120));return s.replace(a,b)}
edit('src/PJLiteApp.jsx',app=>{
 if(app.includes('T20_FINAL_PATCH'))return app;
 const rep=(a,b)=>{app=replace(app,a,b)};
 rep("import CyberpunkEditor,{CyberpunkBanner} from './systems/cyberpunk/Editor.jsx';","import CyberpunkEditor,{CyberpunkBanner} from './systems/cyberpunk/Editor.jsx';\nimport T20Editor,{T20ThreatPicker} from './systems/tormenta20/Editor.jsx';\nimport {createT20Sheet,t20Chat,syncT20} from './systems/tormenta20/model.js';");
 rep("<CyberpunkBanner onCreate=", "<CyberpunkBanner onCreateT20={()=>loadTemplate(createT20Sheet('pc'))} onCreate=");
 rep("if(item.system==='cyberpunkRed')return cyberpunkChat(item);","if(item.system==='tormenta20')return t20Chat(item);\n            if(item.system==='cyberpunkRed')return cyberpunkChat(item);");
 rep("const isCyberpunk=data.system==='cyberpunkRed';","const isCyberpunk=data.system==='cyberpunkRed';\n            const isT20=data.system==='tormenta20';");
 rep("const topBarColor = ","const topBarColor = isT20?'bg-[#8e2733]':");
 rep("{isNewRpg?NEW_SYSTEMS[data.system]:isCyberpunk?'CYBERPUNK RED","{isT20?'TORMENTA20 • '+(data.type==='pc'?'PERSONAGEM':data.type==='pnj'?'NPC':'AMEAÇA'):isNewRpg?NEW_SYSTEMS[data.system]:isCyberpunk?'CYBERPUNK RED");
 rep("{isNewRpg?<NewRpgEditor","{/* T20_FINAL_PATCH */}\n                    {isT20?<T20Editor key={data.id} data={data} setData={setData} showToast={showToast}/>:isNewRpg?<NewRpgEditor");
 rep('<option value="all">Todos os sistemas</option><option value="cyberpunkRed">','<option value="all">Todos os sistemas</option><option value="tormenta20">Tormenta20</option><option value="cyberpunkRed">');
 rep('<button type="button" className="cpr-picker"',"{createTarget==='pc'?<button type=\"button\" className=\"t20-picker\" onClick={()=>{setShowSystemModal(false);loadTemplate(createT20Sheet('pc'))}}><b>T20</b><span><strong>Tormenta20</strong><small>Jogo do Ano · Fantasia sombria · Prévia</small></span></button>:<T20ThreatPicker onSelect={item=>{setShowSystemModal(false);loadTemplate(item)}}/>}\n                                        <button type=\"button\" className=\"cpr-picker\"");
 // Collection cards, names and summaries.
 rep(":newRpgName?newRpgName:isCyberpunk?'Cyberpunk RED':",":char.system==='tormenta20'?'Tormenta20':newRpgName?newRpgName:isCyberpunk?'Cyberpunk RED':");
 rep(":char.system==='alpha3det'?\u0060\u0024{char.bio?.profissao||'Aventureiro'}"," :char.system==='tormenta20'?(char.bio?.raca||'Sem raça')+' • '+(char.bio?.classe||'Sem classe'):char.system==='alpha3det'?\u0060\u0024{char.bio?.profissao||'Aventureiro'}");
 rep(":char.system==='alpha3det'?\u0060PV"," :char.system==='tormenta20'?'Nível '+(char.bio?.nivel||1)+' • PV '+(char.status?.pvAtual??0)+'/'+(char.status?.pvMax??0):char.system==='alpha3det'?\u0060PV");
 rep(":NEW_SYSTEMS[sys]?NEW_SYSTEMS[sys]+' • NPC':",":sys==='tormenta20'?'Tormenta20 • '+(threat.type==='pnj'?'NPC':'Ameaça'):NEW_SYSTEMS[sys]?NEW_SYSTEMS[sys]+' • NPC':");
 rep("{sys==='alpha3det'?","{sys==='tormenta20'?'ND '+(threat.t20?.nd||'—')+' • PV '+(threat.status?.pvAtual??0)+'/'+(threat.status?.pvMax??0):sys==='alpha3det'?");
 // Normalize resources consistently for newly imported and saved sheets.
 rep("clone.companheiros = Array.isArray(clone.companheiros) ? clone.companheiros : [];\n            return clone;","clone.companheiros = Array.isArray(clone.companheiros) ? clone.companheiros : [];\n            return clone.system==='tormenta20'?syncT20(clone):clone;");
 rep("{data.system==='cyberpunkRed'&&<button","{isT20&&<><button type=\"button\" className=\"pjlite-toolbar-library\" aria-label=\"Biblioteca Tormenta20\" title=\"Biblioteca Tormenta20\" onClick={()=>window.dispatchEvent(new Event('pjlite:t20-library'))}>📚</button><button type=\"button\" className=\"px-3 py-1 rounded bg-black/30 text-white font-bold text-xs\" onClick={()=>window.print()}>Imprimir / PDF</button></>}\n                            {data.system==='cyberpunkRed'&&<button");
 app=app.replaceAll("data.type !== 'pc' && !isCyberpunk && !isNewRpg &&","data.type !== 'pc' && !isCyberpunk && !isNewRpg && !isT20 &&");
 app=app.replaceAll("data.type !== 'pc' && !isNewRpg &&","data.type !== 'pc' && !isNewRpg && !isT20 &&");
 // Guide entry remains within the existing guide modal.
 rep("<button onClick={() => setGuideTab('cyberpunk')}","<button onClick={() => setGuideTab('tormenta20')} className={\u0060flex-1 py-2.5 px-4 text-xs font-bold uppercase border-b-4 whitespace-nowrap \u0024{guideTab === 'tormenta20' ? 'border-red-600 text-red-900 bg-white' : 'border-transparent text-gray-500 hover:bg-gray-300'}\u0060}>Tormenta20</button>\n                                        <button onClick={() => setGuideTab('cyberpunk')}");
 rep("{guideTab === 'cyberpunk' &&","{guideTab === 'tormenta20' && <div className=\"space-y-3 text-sm\"><h3 className=\"font-bold text-lg\">Tormenta20 · Prévia Jogo do Ano</h3><p>Novo personagem → Tormenta20. Informe raça, origem e classe. Os atributos são modificadores. PV/PM, Defesa e perícias têm cálculo base, com ajustes manuais para poderes e suplementos.</p><p>Use Combate para ataques e condições, Poderes/Magias para habilidades e grimório, e Inventário para itens e carga. Na Biblioteca, filtre o material e a edição. Referências são editáveis; consulte o livro e a errata de novembro de 2026.</p><p>Para o mestre: Criar Ameaça/PNJ → Tormenta20, escolha um modelo original ou a ficha em branco. Campanhas usam as minifichas e o escudo de Tormenta20. A ficha inclui o estilo Legião, de fantasia sombria, e Clássico; escolha no cabeçalho. Salve, exporte ZIP ou imprima em PDF.</p></div>}\n                                        {guideTab === 'cyberpunk' &&");
 return app;
});
edit('src/cloud/SheetQuickView.jsx',s=>s.includes("tormenta20:'Tormenta20'")?s:replace(s,"const displaySystem={","const displaySystem={tormenta20:'Tormenta20',"));
edit('src/cloud/GroupRoom.jsx',s=>s.includes("tormenta20:'Tormenta20'")?s:replace(s,"const systems={","const systems={tormenta20:'Tormenta20',"));
edit('src/cloud/JornadasPanel.jsx',s=>s.includes("tormenta20:'Tormenta20'")?s:replace(replace(s,"const systemLabel={","const systemLabel={tormenta20:'Tormenta20',"),"const levels={","const levels={tormenta20:'Teste: d20 + bônus. Acompanhe Defesa, PV, PM, condições e iniciativa; confira os efeitos do suplemento em uso.',"));
edit('src/cloud/journeySheetSummary.js',s=>s.includes("tormenta20:['for'")?s:replace(replace(replace(s,"const SYSTEM_ORDERS={","const SYSTEM_ORDERS={\n tormenta20:['for','des','con','int','sab','car'],"),"bio.ancestralidade||bio.linhagem","(sys==='tormenta20'?bio.raca:undefined)||bio.ancestralidade||bio.linhagem"),"firstFilled(data.feitiços,data.feiticos)","firstFilled(sys==='tormenta20'?data.magias:undefined,data.feitiços,data.feiticos)"));
console.log('Tormenta20: integração PJLite preparada.');
