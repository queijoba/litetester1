// Selected reference records; original summaries, not reproductions of the book.
const gear=(id,name,category,cost,notes,page=351,extra={})=>({id,name,category,cost,notes,page,dest:'gear',...extra});
const ware=(id,name,category,cost,loss,dice,notes,page,extra={})=>({id,name,category,cost,loss,dice,notes,page,dest:'cyberware',...extra});
const weapon=(id,name,cost,damage,capacity,rof,notes,page=341)=>({id,name,category:'Armas',cost,damage,capacity,rof,notes,page,dest:'weapons'});
const program=(id,name,cost,type,atk,def,rez,notes,page=369)=>({id,name,category:'Programas NET',cost,type,atk,def,rez,notes,page,dest:'programs'});
export const catalog=[
 ware('light-tattoo','Light Tattoo','Fashionware',100,0,'—','Tatuagem luminosa.',358,{maxLoss:0,install:'Shopping'}),
 ware('shift-tacts','Shift Tacts','Fashionware',100,0,'—','Lentes cosméticas.',358,{maxLoss:0,install:'Shopping'}),
 ware('anti-dazzle','Anti-Dazzle','Cyberoptics',100,2,'1d6/2','Proteção contra flashes; exige par de olhos.',360,{requires:'Cybereye (par)',requiresId:'eye',install:'Shopping'}),
 ware('chyron','Chyron','Cyberoptics',100,2,'1d6/2','Subtela no campo visual.',360,{requires:'Cybereye',requiresId:'eye',install:'Shopping'}),
 ware('eye-color','Color Shift','Cyberoptics',100,2,'1d6/2','Muda cor e padrão do olho.',360,{requires:'Cybereye',requiresId:'eye',install:'Shopping'}),
 ware('microoptics','MicroOptics','Cyberoptics',100,2,'1d6/2','Ampliação microscópica.',361,{requires:'Cybereye',requiresId:'eye',install:'Clínica'}),
 ware('scratchers','Scratchers','Cyberlimbs',100,2,'1d6/2','Arma branca leve.',366,{limb:'arm',install:'Shopping'}),
 ware('shoulder-cam','Shoulder Cam','Cyberlimbs',500,7,'2d6','Câmera no ombro; ocupa dois slots.',366,{limb:'arm',requires:'Cyberarm',requiresId:'arm',install:'Clínica'}),
 ware('slice-dice','Slice N Dice','Cyberlimbs',500,3,'1d6','Arma branca média.',366,{limb:'arm',install:'Clínica'}),
 ware('techscanner','Techscanner','Cyberlimbs',500,7,'2d6','Auxílio a perícias técnicas; dois slots.',366,{limb:'arm',requires:'Cyberarm',requiresId:'arm',install:'Clínica'}),
 ware('toolhand','Tool Hand','Cyberlimbs',100,3,'1d6','Ferramentas integradas aos dedos.',366,{limb:'arm',install:'Clínica'}),
 ware('wolvers','Wolvers','Cyberlimbs',500,7,'2d6','Arma branca pesada.',366,{limb:'arm',install:'Clínica'}),
 ware('grip-foot','Grip Foot','Cyberlimbs',500,3,'1d6','Auxílio a escalada; exige par.',366,{limb:'leg',requires:'Cyberleg (par)',requiresId:'leg',install:'Clínica'}),
 ware('jump-booster','Jump Booster','Cyberlimbs',500,3,'1d6','Auxílio a saltos; dois slots por perna, exige par.',366,{limb:'leg',requires:'Cyberleg (par)',requiresId:'leg',install:'Clínica'}),
 ware('skate-foot','Skate Foot','Cyberlimbs',500,3,'1d6','Auxílio a corrida; exige par.',366,{limb:'leg',requires:'Cyberleg (par)',requiresId:'leg',install:'Clínica'}),
 ware('web-foot','Web Foot','Cyberlimbs',500,3,'1d6','Auxílio a natação; exige par.',367,{limb:'leg',requires:'Cyberleg (par)',requiresId:'leg',install:'Clínica'}),
 ware('plastic-cover','Plastic Covering','Cyberlimbs',100,0,'—','Revestimento plástico; sem slot de opção.',367,{maxLoss:0,requires:'Cyberarm ou Cyberleg',install:'Shopping'}),
 ware('realskinn','Realskinn','Cyberlimbs',500,0,'—','Revestimento de pele artificial; sem slot de opção.',367,{maxLoss:0,requires:'Cyberarm ou Cyberleg',install:'Shopping'}),
 ware('superchrome','Superchrome','Cyberlimbs',1000,0,'—','Revestimento metálico; sem slot de opção.',367,{maxLoss:0,requires:'Cyberarm ou Cyberleg',install:'Shopping'}),

 weapon('melee-light','Arma corpo a corpo leve',50,'1d6',0,2,'Categoria de arma branca.',340),
 weapon('sniper','Rifle de precisão',500,'5d6',4,1,'Arma de ombro.',341),
 weapon('bow','Arco / besta',100,'4d6',0,1,'Usa flechas.',341),
 weapon('grenade-launcher','Lançador de granadas',500,'6d6',2,1,'Categoria de arma pesada.',341),
 weapon('rocket-launcher','Lançador de foguetes',500,'8d6',1,1,'Categoria de arma pesada.',341),
 ware('pain-editor','Pain Editor','Neuralware',1000,14,'4d6','Ignora penalidades do estado gravemente ferido enquanto ativo.',360,{requires:'Chipware Socket',install:'N/A'}),
 ware('chemical','Analisador químico','Neuralware',500,3,'1d6','Identifica substâncias por análise.',359,{requires:'Chipware Socket',install:'N/A'}),
 ware('memory-chip','Chip de memória','Neuralware',10,0,'—','Armazenamento de dados.',359,{requires:'Chipware Socket',install:'N/A'}),
 ware('olfactory','Reforço olfativo','Neuralware',100,7,'2d6','Permite rastrear cheiros.',359,{requires:'Chipware Socket',install:'N/A'}),
 ware('tactile','Reforço tátil','Neuralware',100,7,'2d6','Detecta movimento por contato com superfícies.',360,{requires:'Chipware Socket',install:'N/A'}),
 ware('muscle-bone','Grafted Muscle & Bone Lace','Internal Cyberware',1000,14,'4d6','BODY +2; observar limite e recalcular PV manualmente.',363,{install:'Hospital'}),
 ware('nasal-filters','Filtros nasais','Internal Cyberware',100,2,'1d6/2','Proteção contra perigos inalados.',363,{install:'Clínica'}),
 ware('radar','Radar / Sonar','Internal Cyberware',1000,7,'2d6','Detecta movimento no entorno; não atravessa obstáculos.',363,{install:'Clínica'}),
 ware('toxin-binders','Aglutinantes de toxinas','Internal Cyberware',100,2,'1d6/2','Bônus de resistência a tortura/drogas.',363,{install:'Clínica'}),
 ware('skinweave','Skin Weave','External Cyberware',500,7,'2d6','SP 7 de cabeça e corpo; recuperação gradual com cura natural.',364,{install:'Hospital'}),
 ware('subdermal-armor','Armadura subdérmica','External Cyberware',1000,14,'4d6','SP 11 de cabeça e corpo; recuperação gradual com cura natural.',364,{install:'Hospital'}),
 ware('subdermal-pocket','Bolso subdérmico','External Cyberware',100,3,'1d6','Compartimento para objeto pequeno.',364,{install:'Clínica'}),
 ware('grapple-hand','Grapple Hand','Cyberlimbs',100,3,'1d6','Auxílio de escalada.',365,{requires:'Cyberarm',requiresId:'arm',install:'Clínica',limb:'arm'}),
 ware('arm-medscanner','Medscanner integrado','Cyberlimbs',500,7,'2d6','Auxílio a primeiros socorros e paramédico.',365,{requires:'Cyberarm',requiresId:'arm',install:'Clínica',limb:'arm'}),
 ware('quick-change','Quick Change Mount','Cyberlimbs',100,7,'2d6','Permite trocar braço cibernético; conferir perda de Humanidade.',365,{requires:'Cyberarm',requiresId:'arm',install:'Clínica',limb:'arm'}),
 ware('rippers','Rippers','Cyberlimbs',500,3,'1d6','Opção de braço; arma branca média.',365,{install:'Clínica',limb:'arm'}),
 ware('big-knucks','Big Knucks','Cyberlimbs',100,3,'1d6','Opção de braço; arma branca média.',364,{install:'Clínica',limb:'arm'}),
 ware('arm-deck','Cyberdeck integrado','Cyberlimbs',500,3,'1d6','Integra cyberdeck ao braço; exige três slots.',364,{requires:'Cyberarm',requiresId:'arm',install:'Clínica',limb:'arm'}),

 weapon('medium-pistol','Pistola média',50,'2d6',12,2,'Arma de mão de qualidade padrão.'),
 weapon('heavy-pistol','Pistola pesada',100,'3d6',8,2,'Arma de mão de qualidade padrão.'),
 weapon('vh-pistol','Pistola muito pesada',100,'4d6',8,1,'Arma de mão de qualidade padrão.'),
 weapon('smg','SMG',100,'2d6',30,1,'Arma de fogo padrão, com opções de autofire.'),
 weapon('heavy-smg','SMG pesada',100,'3d6',40,1,'Arma de fogo padrão, com opções de autofire.'),
 weapon('shotgun','Espingarda',500,'5d6',4,1,'Arma de ombro de qualidade padrão.'),
 weapon('assault','Rifle de assalto',500,'5d6',25,1,'Arma de ombro de qualidade padrão.'),
 weapon('melee-medium','Arma corpo a corpo média',50,'2d6',0,2,'Categoria genérica de arma branca.',340),
 weapon('melee-heavy','Arma corpo a corpo pesada',100,'3d6',0,2,'Categoria genérica de arma branca.',340),
 weapon('melee-vh','Arma corpo a corpo muito pesada',500,'4d6',0,1,'Categoria genérica de arma branca.',340),
 gear('mediumarmor','Medium Armorjack','Armaduras',100,'SP 12; penalidade de −2 em REF, DEX e MOVE.',350,{sp:12}),
 gear('heavyarmor','Heavy Armorjack','Armaduras',500,'SP 13; penalidade de −2 em REF, DEX e MOVE.',350,{sp:13}),
 gear('flak','Flak','Armaduras',500,'SP 15; penalidade de −4 em REF, DEX e MOVE.',350,{sp:15}),
 gear('metalgear','Metalgear','Armaduras',5000,'SP 18; penalidade de −4 em REF, DEX e MOVE.',350,{sp:18}),
 program('netarmor','Armor (NET)',50,'Defensor',0,0,7,'Reduz dano cerebral enquanto ativo. Consulte limites de uso.'),
 program('netflak','Flak (NET)',50,'Defensor',0,0,7,'Defesa contra programas atacantes comuns.'),
 program('netshield','Shield (NET)',20,'Defensor',0,0,7,'Proteção contra o primeiro efeito aplicável de dano cerebral.'),
 program('banhammer','Banhammer',50,'Antiprograma',1,0,0,'Ataque contra programas.'),
 program('sword','Sword (Espada)',50,'Antiprograma',1,0,0,'Ataque contra programas, especialmente Black ICE.'),

 gear('agent','Agente','Eletrônicos',100,'Dispositivo pessoal para comunicação e organização.',351),
 gear('flashlight','Lanterna','Exploração',20,'Fonte portátil de iluminação.',351),
 gear('binoculars','Binóculos','Exploração',50,'Observação à distância.',351),
 gear('carryall','Bolsa de transporte (Carryall)','Exploração',20,'Transporte de pertences.',351),
 gear('phone','Celular descartável','Eletrônicos',50,'Comunicação temporária.',351),
 gear('techtool','Techtool','Ferramentas',100,'Ferramenta para trabalho técnico.',351),
 gear('virtuality','Óculos de virtualidade','NET',100,'Visualização da NET durante a atividade física.',351),
 gear('deck','Cyberdeck padrão','NET',500,'Hardware para executar programas da NET; confira a configuração de slots.',351),
 gear('medscanner','Medscanner','Medicina',1000,'Equipamento de avaliação médica.',351),
 gear('bdviewer','Leitor de braindance','Eletrônicos',1000,'Reprodução de experiências gravadas.',351),
 gear('lightarmor','Light Armorjack','Armaduras',100,'SP 11; sem penalidade de atributo. Cabeça e corpo são peças distintas.',350,{sp:11}),
 gear('kevlar','Kevlar','Armaduras',50,'SP 7; sem penalidade de atributo. Escolha cabeça ou corpo.',350,{sp:7}),
 ware('biomonitor','Biomonitor','Fashionware',100,0,'—','Monitora sinais vitais.',358,{maxLoss:0,install:'Shopping'}),
 ware('chemskin','Chemskin','Fashionware',100,0,'—','Alterações cosméticas na pele.',358,{maxLoss:0,install:'Shopping'}),
 ware('empthread','EMP Threading','Fashionware',10,0,'—','Detalhes cosméticos subdérmicos.',358,{maxLoss:0,install:'Shopping'}),
 ware('skinwatch','Skinwatch','Fashionware',100,0,'—','Relógio exibido através da pele.',359,{maxLoss:0,install:'Shopping'}),
 ware('techhair','Techhair','Fashionware',100,0,'—','Cabelo artificial customizável.',359,{maxLoss:0,install:'Shopping'}),
 ware('neural','Link Neural','Neuralware',500,7,'2d6','Base para opções neurais.',359,{slots:5,install:'Clínica'}),
 ware('interface','Plugues de Interface','Neuralware',500,7,'2d6','Conexão física a dispositivos compatíveis.',359,{requires:'Link Neural',requiresId:'neural',install:'Clínica'}),
 ware('sandevistan','Sandevistan','Neuralware',500,7,'2d6','Speedware de iniciativa; confira duração e recarga.',359,{requires:'Link Neural',requiresId:'neural',install:'Clínica'}),
 ware('kerenzikov','Kerenzikov','Neuralware',500,14,'4d6','Speedware com efeito contínuo na iniciativa.',359,{requires:'Link Neural',requiresId:'neural',install:'Clínica'}),
 ware('bdrec','Gravador de braindance','Neuralware',500,7,'2d6','Registra experiências sensoriais.',359,{requires:'Link Neural',requiresId:'neural',install:'Clínica'}),
 ware('eye','Cybereye','Cyberoptics',100,7,'2d6','Olho artificial com opções próprias.',360,{slots:3,install:'Clínica'}),
 ware('audio','Cyberaudio Suite','Cyberaudio',500,7,'2d6','Base interna para módulos de áudio.',361,{slots:3,install:'Clínica'}),
 ware('amplified','Audição amplificada','Cyberaudio',100,3,'1d6','Auxílio a testes de percepção auditiva; não acumula consigo mesmo.',361,{requires:'Cyberaudio Suite',requiresId:'audio',install:'Shopping'}),
 ware('arm','Cyberarm','Cyberlimbs',500,7,'2d6','Braço cibernético; mão padrão incluída.',363,{slots:4,install:'Hospital'}),
 ware('leg','Cyberleg','Cyberlimbs',100,3,'1d6','Perna cibernética; pé padrão incluído.',364,{slots:3,install:'Hospital'})
];
export const categories=['Todas',...new Set(catalog.map(x=>x.category))];
export const byId=id=>catalog.find(x=>x.id===id);
const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function searchCatalog(query='',category='Todas',scope='all'){const q=normalize(query).trim();return catalog.filter(x=>(scope==='all'||(scope==='normal'?x.dest!=='cyberware':x.dest===scope))&&(category==='Todas'||x.category===category)&&normalize([x.name,x.category,x.notes,x.requires].join(' ')).includes(q))}
export function installWarnings(c,item){if(!item?.requiresId)return [];return (c.cyberware||[]).some(x=>x.installed===true&&x.catalogId===item.requiresId)?[]:['Confirme o implante-base instalado: '+item.requires+' (registros manuais antigos podem não estar identificados).']}
export function addCatalogItem(c,item,{buy=false,uid,region=''}={}){
 if(!item||!['gear','cyberware','weapons','programs'].includes(item.dest))return {error:'Registro inválido.'};
 const funds=Number(c.money)||0;
 if(buy&&funds<item.cost)return {error:'Eurodólares insuficientes.'};
 const row={id:uid,catalogId:item.id,name:item.name,cost:item.cost,notes:item.notes,source:'Cyberpunk RED · p. '+item.page};
 if(item.dest==='gear')Object.assign(row,{quantity:1,...(item.sp?{sp:item.sp}:{})});
 else if(item.dest==='weapons')Object.assign(row,{damage:item.damage,capacity:item.capacity,ammo:0,rof:item.rof});
 else if(item.dest==='programs')Object.assign(row,{type:item.type,atk:item.atk,def:item.def,rez:item.rez});
 else Object.assign(row,{slot:item.category,region,loss:0,installed:false,lossDice:item.dice,lossEstimate:item.loss,maxLoss:item.maxLoss??2,requires:item.requires||''});
 return {value:{...c,money:buy?funds-item.cost:c.money,[item.dest]:[...(c[item.dest]||[]),row]}};
}
export function changeInstallation(c,id,loss,apply,region){
 const row=(c.cyberware||[]).find(x=>x.id===id);
 if(!row||!row.catalogId||row.installed===true)return {error:'Implante não disponível ou já instalado.'};
 const item=byId(row.catalogId);if(!item)return {error:'Referência não localizada.'};
 const amount=Number(loss);if(!Number.isFinite(amount)||amount<0||!Number.isInteger(amount))return {error:'Informe uma perda inteira não negativa.'};
 const maxReduction=item.maxLoss??2;
 const max=Number(c.humanityMax)||0,hum=Number(c.humanity)||0;
 // Installation may reduce maximum independently of current loss.
 // Never apply twice, and do not recalculate legacy implants.
 const nextMax=apply?Math.max(0,max-maxReduction):max;
 const nextHum=apply?Math.min(nextMax,hum-amount):hum;
 return {value:{...c,humanityMax:nextMax,humanity:nextHum,cyberware:c.cyberware.map(x=>x.id===id?{...x,region:region||x.region||'',installed:true,loss:amount,humanityApplied:!!apply,installedAt:new Date().toISOString()}:x)}};
}
