export const LIMBO_SYSTEM='guardioesLimbo';
// Pausado para novos testes; fichas/mesas existentes continuam compatíveis.
export const LIMBO_ENABLED=false;
export const LIMBO_NAME='Guardiões do Limbo';
export const TRACK_SIZES=[3,5,8,13];
export const EXCLUSIVES=['Atenção','Controle','Força','Mãos Rápidas','Rastreio','Trapaça'];
const a=(skills,abilities,collections,posts,page,exclusive='',stellar=false)=>({skills,abilities,collections,posts,page,exclusive,stellar});
export const ARCHETYPES={
 'Balofo':a(['Briga','Força','Reparos','Sinais Ocultos'],['Quebrar Objetos','Muralha','Enchimento de Sobra','Bolso Secreto'],['Elefantes','Hipopótamos','Ursos'],['Travesseiros','Enfeites de Cama','Descansos de Porta'],41,'Força'),
 'Remendado':a(['Atenção','Briga','Reparos','Lacaios'],['Grito de Guerra','Mestre do Remendo','Lista','Entender Profundamente'],['Ursos','Cães','Leões'],['Pelúcias Antigas','Companheiros de Sono','Almofadas de Guerra'],43,'Atenção'),
 'Bicho de Máquinas':a(['Acrobacias','Briga','Mãos Rápidas','Sorrateiro'],['Fujão','Corpo Leve','Pelas Costas','Sortudo'],['Gatos','Raposas','Ratos'],['Objetos de Colecionador','Enfeites de Cama','Pêndulos'],45,'Mãos Rápidas'),
 'Vigilante':a(['Acrobacias','Engenhocas','Rastreio','Sorrateiro'],['Sensibilidade Aprimorada','Luneta de Precisão','Na Mira','Amigo do Passado'],['Ursos','Macacos','Cães'],['Pelúcias de Viagem','Guardas de Baús','Descansos de Porta'],47,'Rastreio'),
 'Vidente dos Sonhos':a(['Controle','Lacaios','Sinais Ocultos','Sorrateiro'],['Ele Está Aqui','Dominar a Mente','Esconder Identidade','Chamas na Medida'],['Corujas','Gatos','Sapos'],['Indefinido'],49,'Controle'),
 'Encantador':a(['Engenhocas','Trapaça','Sinais Ocultos','Reparos'],['Distração Sonora','Palavras de Conforto','Nivelar Conversa','Canção de Ninar'],['Coelhos','Ursos','Pássaros'],['Pelúcias de Viagem','Enfeites de Cama','Recordações'],51,'Trapaça'),
 'Comandante':a(['Briga','Lacaios','Sinais Ocultos'],['Experiência do Passado','Sentido de Líder','Aprimorar Armas','Chamado Final'],['Comando Estelar'],[],73,'',true),
 'Atirador de Elite':a(['Acrobacias','Sorrateiro','Sinais Ocultos'],['Experiência do Passado','Luneta de Precisão','Encontrar Recursos','Marcar um Alvo'],['Comando Estelar'],[],75,'',true),
 'Piloto':a(['Acrobacias','Engenhocas','Reparos'],['Experiência do Passado','Solução Emergencial','Esquiva','Coisas Impressionantes'],['Comando Estelar'],[],77,'',true),
};
export const ITEM_SUGGESTIONS=['Agulha e linha','Botões','Caixa de algodão','Clipe de papel','Elásticos','Fita adesiva','Lanterna','Lupa','Novelo de linha','Plumas de algodão','Régua','Tampa de panela'];
export const COADJUVANTES=[['Horripilantes',56],['Baderneiros',57],['Pelúcias Infectadas',58],['Caminhantes do Ralo',59],['Bonecas do Abismo',60],['Cabeças Articuladas',61],['Autômatos',62],['Atentadores',63],['Entidades',64],['Outros coadjuvantes',67]];
export const ASPECT_LEVELS=['Limitada','Razoável','Acima da média','Não definido'];
export const UPGRADES=['Espaço Adicional','Reforço de Tranca','Decoração Externa','Bancada de Ferramentas'];
export const MATERIALS=['Livro básico · Guardiões do Limbo','Artbook','Eco do Brinquedo Esquecido','Passeio no Parque','O Acampamento','Caixinha de Música','Herdeiros','Quarto de Clara','Costuras Não Falam','Delírios da Rainha'];
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export const integer=(value,min=0,max=Number.MAX_SAFE_INTEGER)=>Math.min(max,Math.max(min,Number.isFinite(Number(value))?Math.trunc(Number(value)):min));
const str=v=>typeof v==='string'?v:'';
const list=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'): [];
export const newTrack=(kind='desafio',name='',size=5)=>({id:uid(),kind,name,size:kind==='sonho'||kind==='pesadelo'?8:TRACK_SIZES.includes(Number(size))?Number(size):5,filled:0});
export function normalizeTrack(t={},kind=t.kind||'desafio'){
 const size=kind==='sonho'||kind==='pesadelo'?8:TRACK_SIZES.includes(Number(t.size))?Number(t.size):5;
 return {...t,id:str(t.id)||uid(),kind,name:str(t.name),size,filled:integer(t.filled,0,size)};
}
export function normalizeStory(s={}){
 return {...s,dream:normalizeTrack(s.dream||{},'sonho'),nightmare:normalizeTrack(s.nightmare||{},'pesadelo'),
 heart:str(s.heart),hideout:str(s.hideout),upgrades:[...new Set(list(s.upgrades).filter(x=>UPGRADES.includes(x)))].slice(0,3),workbench:str(s.workbench),
 tracks:(Array.isArray(s.tracks)?s.tracks:[]).filter(t=>t&&typeof t==='object').map(t=>normalizeTrack(t,t.kind==='contagem'?'contagem':'desafio')),
 scene:str(s.scene),notes:str(s.notes),facts:str(s.facts),outcomes:str(s.outcomes)};
}
export function newLimboSheet(type='pc'){
 const nome=type==='pc'?'Novo Guardião':'Novo coadjuvante';
 return {system:LIMBO_SYSTEM,type:type==='pc'?'pc':'pnj',id:'',nome,bio:{nome,profissao:'',ancestralidade:'',jogador:'',imagem:''},meta:{favorite:false,campanha:'',createdAt:'',updatedAt:''},
 limbo:{archetype:'',exclusive:'',collection:'',post:'',hope:0,skills:[],abilities:[],abilityNotes:'',obstacles:[],item:{name:'',kind:'Comum',notes:''},extraItem:{name:'',kind:'Comum',notes:''},extraAllowed:false,notes:'',story:normalizeStory(),npc:{category:'',reaction:'',intelligence:'Não definido',movement:'Não definido',resistance:'Não definido',intention:'',source:''}}};
}
export function normalizeLimboSheet(sheet){
 if(sheet?.system!==LIMBO_SYSTEM)return sheet;
 const base=newLimboSheet(sheet.type),s=sheet.limbo||{},name=str(sheet.bio?.nome||sheet.nome)||base.nome;
 return {...sheet,nome:name,bio:{...base.bio,...sheet.bio,nome:name},limbo:{...base.limbo,...s,hope:integer(s.hope),skills:[...new Set(list(s.skills))],abilities:[...new Set(list(s.abilities))],obstacles:list(s.obstacles),item:{...base.limbo.item,...s.item},extraItem:{...base.limbo.extraItem,...s.extraItem},story:normalizeStory(s.story||{}),npc:{...base.limbo.npc,...s.npc}}};
}
export const allowedSkills=s=>{const a=ARCHETYPES[s.archetype];return a?[...a.skills,...(a.stellar&&EXCLUSIVES.includes(s.exclusive)?[s.exclusive]:[])]:[]};
export function rollReference(playerDice,masterDice,skillOrItem=false,spendHope=false,helpers=0){
 const player=integer(1+Number(!!skillOrItem)+Number(!!spendHope)+integer(helpers,0,2),1,3),master=integer(masterDice,1,3);
 return {player,master,impact:player,cost:master};
}
export const compareChecks=(player,master)=>{if(!Number.isInteger(player)||!Number.isInteger(master)||player<1||player>6||master<1||master>6)return null;return player>master?'Sucesso':player===master?'Sucesso com consequência':'Falha'};
export const oracle=sum=>sum>=2&&sum<=3?'Não, e…':sum>=4&&sum<=6?'Não':sum===7?'Sim, mas…':sum>=8&&sum<=10?'Sim':sum>=11&&sum<=12?'Sim, e…':'';
export function limboChat(raw){
 const sheet=normalizeLimboSheet(raw),s=sheet.limbo,b=sheet.bio;
 const list=(a)=>a.filter(Boolean).join(', ')||'—',track=t=>t.name+' ('+t.filled+'/'+t.size+')';
 if(sheet.type!=='pc')return ['**'+LIMBO_NAME+' — '+b.nome+'**','Categoria: '+(s.npc.category||'Coadjuvante'),'Reação: '+(s.npc.reaction||'—'),'Inteligência: '+s.npc.intelligence,'Deslocamento: '+s.npc.movement,'Resistência: '+s.npc.resistance,'Intenção: '+s.npc.intention,'Notas: '+s.notes].join('\n');
 return ['**'+LIMBO_NAME+' — '+b.nome+'**',s.archetype||'Arquétipo a definir','Coleção: '+(s.collection||'—')+' | Posto: '+(s.post||'—'),'Esperança: '+s.hope,'Perícias: '+list(s.skills),'Habilidades: '+list(s.abilities),'Item: '+(s.item.name||'—')+(s.extraItem.name?' | Extra: '+s.extraItem.name:''),'Obstáculos: '+list(s.obstacles),'Sonho: '+track(s.story.dream),'Pesadelo: '+track(s.story.nightmare),'Coração: '+(s.story.heart||'—'),'Esconderijo: '+(s.story.hideout||'—'),'Trilhas: '+list(s.story.tracks.map(track)),s.abilityNotes,s.notes].filter(Boolean).join('\n');
}
