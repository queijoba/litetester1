export const stats=[['f','Força','F'],['h','Habilidade','H'],['r','Resistência','R'],['a','Armadura','A'],['pdf','Poder de Fogo','PdF']];
export const skills=['Animais','Arte','Ciência','Crime','Esporte','Idiomas','Investigação','Manipulação','Máquinas','Medicina','Sobrevivência'];
export const scales=['Ningen','Sugoi','Kiodai','Kami'];
export const n=(v,f=0)=>v==null||v===''?f:Number.isFinite(Number(v))?Number(v):f;
export const die=()=>1+Math.floor(Math.random()*6);
export function createAlphaSheet(type='pc'){const nome=type==='pc'?'Novo aventureiro':'Nova ameaça';return {id:'',system:'alpha3det',type,nome,bio:{nome,profissao:'',ancestralidade:'',imagem:'',jogador:''},meta:{favorite:false,campanha:'',createdAt:'',updatedAt:''},alpha:{attrs:{f:0,h:1,r:1,a:0,pdf:0},budget:5,scale:'Ningen',hp:5,mp:5,hpExtra:0,mpExtra:0,xp:0,money:0,traits:[],skills:[],spells:[],items:[],notes:'',damageF:'Corte',damagePdF:'Fogo'}}}
export function totals(s){const a=s.attrs||{},base=Math.max(1,5*n(a.r));const spent=stats.reduce((sum,[k])=>sum+n(a[k]),0)+(s.traits||[]).reduce((sum,t)=>sum+n(t.cost),0)+(s.skills||[]).reduce((sum,t)=>sum+n(t.cost,2),0);return {hp:Math.max(1,base+n(s.hpExtra)),mp:Math.max(1,base+n(s.mpExtra)),spent,remaining:n(s.budget,5)-spent}}
export function testAttr(value,modifier=0,roll=die()){const target=n(value)+n(modifier);return {roll,target,success:roll!==6&&roll<=target}}
export function combat(base,h,bonus=0,roll=die()){return {roll,critical:roll===6,total:n(base)*(roll===6?2:1)+n(h)+n(bonus)+roll}}
export const damage=(fa,fd)=>Math.max(0,n(fa)-n(fd));
export function skillTest(h,trained,difficulty,modifier=0,roll=die()){if(difficulty==='easy'&&trained)return {automatic:true,success:true};if(difficulty==='hard'&&!trained)return {blocked:true,success:false};return testAttr(h,n(modifier)+(difficulty==='easy'?-1:difficulty==='hard'?-2:trained?1:-3),roll)}
export function alphaChat(item){const s=item.alpha||{},t=totals(s);return ['**3D&T Alpha — '+(item.bio?.nome||item.nome||'Aventureiro')+'**',stats.map(([k,l,abbr])=>abbr+' '+n(s.attrs?.[k])).join(' | '),'PV '+s.hp+'/'+t.hp+' • PM '+s.mp+'/'+t.mp,'Pontos '+t.spent+'/'+s.budget+' • PE '+s.xp+' • '+s.scale,...(s.traits||[]).map(x=>x.name+' ('+x.cost+')')].join('\n')}
