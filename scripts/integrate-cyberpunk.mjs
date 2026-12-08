import {readFileSync,writeFileSync} from 'node:fs';
const path='src/PJLiteApp.jsx';let s=readFileSync(path,'utf8');
if(!s.includes('CYBERPUNK_FINAL_PATCH')){
const rep=(a,b)=>{if(!s.includes(a))throw new Error('Cyberpunk integration marker missing: '+a);s=s.replace(a,b)};
rep("const topBarColor = isDnd ?","const topBarColor = isCyberpunk?'bg-[#14141c]':isDnd ?");
rep("                    {/* Editor Fabula Ultima — compatibilidade consolidada */}","                    {/* CYBERPUNK_FINAL_PATCH */}\n                    {isCyberpunk?<CyberpunkEditor key={data.id} data={data} setData={setData} showToast={showToast}/>:<>\n                    {/* Editor Fabula Ultima — compatibilidade consolidada */}");
rep("                    </ThreatCardWorkspace>\n                </div></React.Fragment>","                    </ThreatCardWorkspace>\n                    </>}\n                </div></React.Fragment>");
writeFileSync(path,s);
}
