// PJLite — Tormenta20 Jogo do Ano. Numeric mechanics and independent
// data model; supplement text and unique character stat blocks remain in the books.
export const T20_ATTRS=[['for','Força'],['des','Destreza'],['con','Constituição'],['int','Inteligência'],['sab','Sabedoria'],['car','Carisma']];
export const T20_CLASSES=[
 ['Arcanista',8,2,6,36],['Bárbaro',24,6,3,40],['Bardo',12,3,4,43],['Bucaneiro',16,4,3,46],['Caçador',16,4,4,49],['Cavaleiro',20,5,3,52],['Clérigo',16,4,5,56],['Druida',16,4,4,60],['Guerreiro',20,5,3,64],['Inventor',12,3,4,67],['Ladino',12,3,4,72],['Lutador',20,5,3,75],['Nobre',16,4,4,78],['Paladino',20,5,3,81]
].map(([nome,pvInicial,pvNivel,pmNivel,pagina])=>({nome,pvInicial,pvNivel,pmNivel,pagina}));
export const T20_RACES=[['Humano',19],['Anão',20],['Dahllan',21],['Elfo',22],['Goblin',23],['Lefou',24],['Minotauro',25],['Qareen',26],['Golem',27],['Hynne',27],['Kliren',28],['Medusa',28],['Osteon',29],['Sereia / Tritão',29],['Sílfide',30],['Suraggel',30],['Trog',31]];
export const T20_SKILLS=[['Acrobacia','des',true],['Adestramento','car'],['Atletismo','for'],['Atuação','car'],['Cavalgar','des'],['Conhecimento','int'],['Cura','sab'],['Diplomacia','car'],['Enganação','car'],['Fortitude','con'],['Furtividade','des',true],['Guerra','int'],['Iniciativa','des'],['Intimidação','car'],['Intuição','sab'],['Investigação','int'],['Jogatina','car'],['Ladinagem','des',true],['Luta','for'],['Misticismo','int'],['Nobreza','int'],['Ofício','int'],['Ofício 2','int'],['Percepção','sab'],['Pilotagem','des'],['Pontaria','des'],['Reflexos','des'],['Religião','sab'],['Sobrevivência','sab'],['Vontade','sab']];
export const T20_TRAINED_ONLY=['Adestramento','Atuação','Conhecimento','Guerra','Jogatina','Ladinagem','Misticismo','Nobreza','Ofício','Ofício 2','Pilotagem','Religião'];
export function normalizeT20Skills(rows){
 const base=Array.isArray(rows)?rows:T20_SKILLS.map(([nome,atributo,penalidade])=>({nome,atributo,treinada:false,bonus:0,penalidade:!!penalidade,manual:''}));
 const result=base.map(row=>({...row,somenteTreinada:row.somenteTreinada??T20_TRAINED_ONLY.includes(row.nome)}));
 const oficio=result.findIndex(row=>row.nome==='Ofício');
 if(oficio>=0&&!result.some(row=>row.nome==='Ofício 2'))result.splice(oficio+1,0,{nome:'Ofício 2',atributo:'int',treinada:false,bonus:0,penalidade:false,manual:'',somenteTreinada:true});
 return result;
}
export const T20_CONDITIONS=['Abalado','Agarrado','Alquebrado','Amedrontado','Atordoado','Caído','Cego','Confuso','Desprevenido','Doente','Enjoado','Enredado','Envenenado','Exausto','Fascinado','Fatigado','Fraco','Frustrado','Imóvel','Inconsciente','Lento','Ofuscado','Paralisado','Pasmo','Petrificado','Sangrando','Sobrecarregado','Surdo','Surpreendido','Vulnerável'];
const num=(x,f=0)=>x!==''&&x!==null&&x!==undefined&&Number.isFinite(Number(x))?Number(x):f;
const integer=(x,f=0)=>Math.trunc(num(x,f));
export const signed=n=>Number(n)>=0?'+'+n:String(n);
export const trainingBonus=n=>n>=15?6:n>=7?4:2;
export const classData=(nome)=>T20_CLASSES.find(c=>c.nome===nome);
export function t20Derived(data={}) {
 const t=data.t20||{},a=data.atributos||{},s=data.status||{},pc=data.type==='pc';
 const cls=Array.isArray(t.classes)&&t.classes.length?t.classes:[{nome:data.bio?.classe||'Guerreiro',nivel:1}];
 let level=Math.max(1,cls.reduce((sum,c)=>sum+Math.max(0,integer(c.nivel)),0));
 if(!pc)level=Math.max(1,integer(data.bio?.nivel,1));
 const con=integer(a.con),des=integer(a.des),forca=integer(a.for);
 let maxPV=0,maxPM=0;
 cls.forEach((c,i)=>{const cd=classData(c.nome),n=Math.max(0,integer(c.nivel));if(!n)return;
 const start=integer(c.pvInicial,cd?.pvInicial??12),per=integer(c.pvNivel,cd?.pvNivel??3),pm=integer(c.pmNivel,cd?.pmNivel??3);
 maxPV+=(i===0?Math.max(1,start+con)+(n-1)*Math.max(1,per+con):n*Math.max(1,per+con));maxPM+=n*pm;});
 maxPV=Math.max(1,maxPV+integer(t.pvExtra));maxPM=Math.max(0,maxPM+integer(t.pmExtra));
 if(!pc||t.manualRecursos){maxPV=Math.max(1,integer(s.pvMax,1));maxPM=Math.max(0,integer(s.pmMax));}
 const defense=pc&&!t.manualDefesa?10+(t.armaduraPesada?0:des)+integer(t.armadura)+integer(t.escudo)+integer(t.defesaExtra):integer(s.defesa,10);
 const init=t20Skill(data,'Iniciativa',level);
 const magicAttribute=t.magicAttr||'int';
 const dc=10+Math.floor(level/2)+integer(a[magicAttribute])+integer(t.cdExtra);
 const cap=Math.max(0,10+(forca<0?forca:2*forca)+integer(t.cargaExtra));
 const load=(data.inventario||[]).reduce((sum,x)=>sum+Math.max(0,num(x.quantidade,1))*Math.max(0,num(x.espacos)),0);
 return {level,maxPV,maxPM,defense,init,dc,load,cap,training:trainingBonus(level)};
}
export function t20SkillDetails(data,row={},explicitLevel){
 const ref=T20_SKILLS.find(s=>s[0]===row.nome),attr=row.atributo||ref?.[1]||'int';
 const t=data.t20||{},level=explicitLevel??(data.type==='pc'?Math.max(1,(t.classes||[]).reduce((n,c)=>n+Math.max(0,integer(c.nivel)),0)):Math.max(1,integer(data.bio?.nivel,1)));
 const half=Math.floor(level/2),attribute=integer(data.atributos?.[attr]),training=row.treinada?trainingBonus(level):0,other=integer(row.bonus),penalty=row.penalidade?-Math.abs(integer(t.penalidadeArmadura)):0;
 const auto=half+attribute+training+other+penalty,manual=row.manual!==undefined&&row.manual!==null&&row.manual!=='';
 return {attr,half,attribute,training,other,penalty,auto,manual,total:manual?integer(row.manual):auto};
}
export function t20Skill(data,nome,explicitLevel){
 const row=(data.pericias||[]).find(s=>s.nome===nome);
 return t20SkillDetails(data,row||{nome},explicitLevel).total;
}
export function syncT20(data){
 if(data.system!=='tormenta20')return data;
 data={...data,pericias:normalizeT20Skills(data.pericias)};
 const d=t20Derived(data),s=data.status||{},b=data.bio||{},pc=data.type==='pc';
 return {...data,nome:b.nome||data.nome||'',bio:{...b,ancestralidade:b.raca||b.ancestralidade||'',nivel:d.level,classe:pc?(data.t20?.classes||[]).filter(c=>integer(c.nivel)>0).map(c=>c.nome).join(' / ')||b.classe:b.classe},
 status:{...s,pvMax:d.maxPV,pvAtual:Math.min(d.maxPV,integer(s.pvAtual,d.maxPV)),pmMax:d.maxPM,pmAtual:Math.min(d.maxPM,Math.max(0,integer(s.pmAtual,d.maxPM))),defesa:d.defense,iniciativa:d.init},nivel:d.level};
}
export function createT20Sheet(type='pc'){
 const pc=type==='pc';
 const attrs=Object.fromEntries(T20_ATTRS.map(([key])=>[key,0]));
 const base={id:'',system:'tormenta20',type,nome:'',bio:{proficiencias:'',caracteristicas:'',nome:pc?'Novo aventureiro':type==='pnj'?'Novo NPC':'Nova ameaça',jogador:'',classe:pc?'Guerreiro':'',raca:'',origem:'',divindade:'',nivel:1,imagem:'',historia:'',conceito:'',tamanho:'Médio'},atributos:attrs,
 status:{pvAtual:pc?20:12,pvMax:pc?20:12,pmAtual:3,pmMax:3,defesa:10,deslocamento:'9 m',iniciativa:0},
 pericias:T20_SKILLS.map(([nome,atributo,penalidade])=>({nome,atributo,treinada:pc&&['Luta','Fortitude'].includes(nome),bonus:0,penalidade:!!penalidade,manual:''})),
 poderes:[],magias:[],ataques:[],inventario:[],condicoes:{},notas:'',t20:{estilo:'legiao',armaduraNome:'',escudoNome:'',armaduraPenalidade:'',escudoPenalidade:'',xpProximo:'',equipado:'',classes:[{nome:'Guerreiro',nivel:1}],manualRecursos:!pc,manualDefesa:!pc,pvExtra:0,pmExtra:0,armadura:0,escudo:0,defesaExtra:0,armaduraPesada:false,penalidadeArmadura:0,cdExtra:0,magicAttr:'int',cargaExtra:0,money:0,ouro:0,platina:0,xp:0,nd:'1/2',categoria:'Solo',tipoCriatura:'Humanoide',fontes:['basico'],notasRegra:''}};
 return syncT20(base);
}
export function t20Roll(bonus=0,roll=()=>Math.floor(Math.random()*20)+1){const dado=roll();return {dado,total:dado+integer(bonus),bonus:integer(bonus)}}
export function t20Chat(data){
 const d=t20Derived(data),b=data.bio||{},s=data.status||{},t=data.t20||{};
 return ['**TORMENTA20 | '+(b.nome||data.nome||'Ficha')+'**',data.type==='pc'?[b.raca,b.classe,'Nível '+d.level,b.origem,b.divindade].filter(Boolean).join(' · '):'ND '+(t.nd||'—')+' · '+(t.tipoCriatura||'—'),'📊 ATRIBUTOS E STATUS',T20_ATTRS.map(([k])=>k.toUpperCase()+' '+signed(data.atributos?.[k]||0)).join(' | '),'PV '+(s.pvAtual??d.maxPV)+'/'+d.maxPV+' | PM '+(s.pmAtual??d.maxPM)+'/'+d.maxPM+' | Defesa '+d.defense+' | Iniciativa '+signed(d.init),'PERÍCIAS',...(data.pericias||[]).filter(x=>x.treinada||x.manual!==''&&x.manual!==undefined).map(x=>'• '+x.nome+' '+signed(t20Skill(data,x.nome))), '⚔ COMBATE',...(data.ataques||[]).map(x=>'• '+x.nome+' · '+(x.dano||'—')+(x.critico?' · crítico '+x.critico:'')+(x.tipo?' · '+x.tipo:'')), '✨ PODERES E MAGIAS',...[...(data.poderes||[]),...(data.magias||[])].map(x=>'• '+x.nome+(x.desc?' — '+x.desc:'')+(x.fonte?' ['+x.fonte+(x.pagina?' p. '+x.pagina:'')+']':'')), '🎒 INVENTÁRIO',...(data.inventario||[]).map(x=>'• '+x.nome+' ×'+(x.quantidade||1)), 'T$ '+num(t.money), 'PROFICIÊNCIAS E CARACTERÍSTICAS',b.proficiencias||'',b.caracteristicas||'','📝 NOTAS', data.notas||''].join('\n');
}
