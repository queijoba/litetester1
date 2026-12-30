import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {initialOrdemPcData,normalizeOrdemPcData} from '../src/systems/ordemParanormal/data.js';
import {ORDEM_SHEET_THEMES,ACTIVE_ORDEM_SHEET_THEMES,ORDEM_SEASON_THEMES,visibleOrdemTheme,normalizeOrdemTheme,hexatombePowerSummary} from '../src/systems/ordemParanormal/sheetThemes.js';
const old=structuredClone(initialOrdemPcData);old.bio.nome='Agente';old.atributos.agi=0;old.status.recursoMental='sanidade';old.habilidades=[{nome:'Poder de teste',custo:'2 PE',desc:'Descrição'}];
const copy=structuredClone(old);
assert.equal(normalizeOrdemPcData(old).ordemTheme,'dossie');
assert.deepEqual(old,copy);
const hex=normalizeOrdemPcData({...old,ordemTheme:'hexatombe'});
assert.equal(hex.ordemTheme,'hexatombe');assert.equal(hex.atributos.agi,0);assert.equal(hex.status.recursoMental,'sanidade');
assert.equal(normalizeOrdemTheme('invalid'),'dossie');assert.equal(ORDEM_SHEET_THEMES.length,6);
assert.deepEqual(hexatombePowerSummary(old),[{nome:'Poder de teste',custo:'2 PE',desc:'Descrição'}]);assert.deepEqual(old,copy);
const editor=read('src/systems/ordemParanormal/components/CharacterEditor.jsx','utf8'),css=read('src/systems/ordemParanormal/components/hexatombe.css','utf8');
assert(editor.includes("updateField('ordemTheme',normalizeOrdemTheme(e.target.value))")&&editor.includes('hexMode?')&&editor.includes('ordem-hexatombe-sheet')&&editor.includes('ordem-paper-sheet'));
assert(editor.includes("updateField('atributos.'+k,num(e.target.value))"));
for(const a of ['agi','for','int','pre','vig'])assert(css.includes('[data-ordem-attribute="'+a+'"]'));
assert(css.includes('clip-path:polygon')&&css.includes('@container (max-width:740px)')&&css.includes('.ordem-hex-power-grid'));
assert(!css.includes('body.theme-ordem'));
console.log('✓ Ordem: estilo Hexatombe por personagem, dossiê padrão, cinco atributos, poderes reais e regras preservadas.');

const finish=read('src/systems/ordemParanormal/components/ordem-style-finish.css','utf8');
assert(editor.includes('ordem-sheet ordem-dark-sheet p-3 sm:p-5'));
assert(read('src/main.jsx','utf8').includes("import './systems/ordemParanormal/components/ordem-style-finish.css';"));
assert(finish.includes('body .ordem-sheet:is(.ordem-dark-sheet,.ordem-hexatombe-sheet) :is(.ordem-derived,.ordem-combat-summary,.ordem-dt-grid)>label'));
assert(finish.includes('background:var(--op-ui-raised)!important;color:var(--op-ui-ink)!important'));
assert(!finish.includes('body.theme-ordem')&&!finish.includes('.ordem-paper-sheet'));
const luminance=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
for(const pairs of [['#f2eee7','#2a3033'],['#c0c7c9','#202427'],['#f19a9a','#14191c'],['#fff1eb','#2a151c'],['#ffd0ce','#31151e'],['#e2bfc2','#1c1115']].map(([a,b])=>[luminance(a),luminance(b)]))assert((Math.max(...pairs)+.05)/(Math.min(...pairs)+.05)>=4.5);
console.log('✓ Ordem: modo escuro independente, cartões derivados escuros, contraste e visual Hexatombe refinado.');

const seasonCss=read('src/systems/ordemParanormal/components/season-styles.css','utf8');
assert(editor.includes('data-ordem-season={season?.id}')&&editor.includes('ordem-season-sheet')&&editor.includes('!hexMode&&!season'));
for(const id of ['floresta','desconjuracao','ilha','alheios']){
 const v=normalizeOrdemPcData({...old,ordemTheme:id});
 assert.equal(v.ordemTheme,id);assert.equal(v.atributos.agi,0);assert.equal(v.status.recursoMental,'sanidade');
 assert(seasonCss.includes('[data-ordem-season="'+id+'"]'));
}
assert(read('src/main.jsx','utf8').includes('season-styles.css'));
console.log('✓ Ordem: seis estilos individuais, quatro temporadas, regras e dados preservados.');

for(const p of [{"id":"floresta","name":"Segredo na Floresta","kicker":"CADERNO DE CAMPO // CARPAZINHA","subtitle":"Registro de expedição • evidências e anotações","seal":"♧","code":"SF","identity":"Registro de campo","stamp":"EXPEDIÇÃO","bg":"#172019","panel":"#273127","raised":"#333f30","field":"#1b261e","ink":"#f0e6d2","muted":"#cfceb0","edge":"#857b5c","accent":"#e4d29a","button":"#615138","buttonInk":"#fff7e7","pattern":"repeating-linear-gradient(0deg,transparent 0 25px,#a7a17a14 26px 27px)","shape":"7px","font":"Georgia,serif"},{"id":"desconjuracao","name":"Desconjuração","kicker":"CÍRCULO OCULTO // REGISTRO RITUALÍSTICO","subtitle":"Grimório de investigação • símbolos e vestígios","seal":"◇","code":"DC","identity":"Registro ocultista","stamp":"SIGILO","bg":"#120d11","panel":"#20161c","raised":"#34212d","field":"#181016","ink":"#f4ece3","muted":"#d7c0cc","edge":"#946278","accent":"#e1c38d","button":"#6a324b","buttonInk":"#fff4e7","pattern":"repeating-linear-gradient(45deg,transparent 0 51px,#b79a6a12 52px 53px,transparent 54px 104px)","shape":"50%","font":"Georgia,serif"},{"id":"calamidade","name":"Calamidade","kicker":"OPERAÇÃO CRÍTICA // ALERTA PARANORMAL","subtitle":"Relatório tático • situação de emergência","seal":"!","code":"CL","identity":"Registro operacional","stamp":"ALERTA","bg":"#0f0f12","panel":"#1a1b20","raised":"#292a32","field":"#14151a","ink":"#f3f1ed","muted":"#c7c9d0","edge":"#946269","accent":"#ff8a88","button":"#8a2934","buttonInk":"#fff5f3","pattern":"repeating-linear-gradient(135deg,transparent 0 46px,#d1303019 47px 50px,transparent 51px 94px)","shape":"0","font":"system-ui,sans-serif"},{"id":"ilha","name":"Segredo na Ilha","kicker":"REGISTRO COSTEIRO // ARQUIVO DE INVESTIGAÇÃO","subtitle":"Ilha • isolamento • mistérios","seal":"≈","code":"SI","identity":"Registro de visitante","stamp":"ILHA","bg":"#0f2430","panel":"#183544","raised":"#224757","field":"#102a36","ink":"#f7f2e8","muted":"#c4dcdb","edge":"#699e9f","accent":"#f1cd91","button":"#365e64","buttonInk":"#fff7e8","pattern":"repeating-linear-gradient(165deg,transparent 0 32px,#6ec0bd17 33px 34px,transparent 35px 67px)","shape":"12px","font":"Georgia,serif"},{"id":"panacea","name":"Quarentena / Panaceia","kicker":"PANACEA // REGISTRO DE PESQUISA","subtitle":"Prontuário • avaliação biométrica • contenção","seal":"+","code":"PN","identity":"Registro de participante","stamp":"CONTENÇÃO","bg":"#e8ecec","panel":"#f7f9f8","raised":"#e1ece8","field":"#ffffff","ink":"#1e2a2c","muted":"#435c59","edge":"#68867d","accent":"#245e4e","button":"#286553","buttonInk":"#ffffff","pattern":"repeating-linear-gradient(90deg,transparent 0 23px,#4c8f7a10 24px 25px)","shape":"4px","font":"system-ui,sans-serif","light":true},{"id":"alheios","name":"Sinais do Outro Lado / Alheios","kicker":"SDOL // TERMINAL DE TRANSMISSÃO","subtitle":"Sinal recebido • registro de frequência","seal":"⌁","code":"SD","identity":"Identificação do operador","stamp":"SINAL","bg":"#0b1020","panel":"#161d33","raised":"#222b47","field":"#0e1528","ink":"#eef3ff","muted":"#c2cde9","edge":"#747fb7","accent":"#8ce9e9","button":"#4b397f","buttonInk":"#f8f4ff","pattern":"repeating-linear-gradient(0deg,transparent 0 3px,#8a63ff0a 4px 5px)","shape":"0","font":"'Courier New',monospace"},{"id":"vigilia","name":"A Vigília","kicker":"CRÔNICA DA VIGÍLIA // REGISTRO DE JORNADA","subtitle":"Brumas medievais • manuscrito de campo","seal":"✦","code":"VG","identity":"Crônica do personagem","stamp":"VIGÍLIA","bg":"#1c1916","panel":"#2c2721","raised":"#3b3328","field":"#211c17","ink":"#f2e6ce","muted":"#d4c6a6","edge":"#9b8762","accent":"#e7ca8c","button":"#635033","buttonInk":"#fff3d8","pattern":"repeating-linear-gradient(90deg,transparent 0 69px,#c9b15f0b 70px 71px)","shape":"3px","font":"Georgia,serif"}])for(const [a,b] of [['ink','panel'],['ink','field'],['muted','panel'],['accent','panel'],['buttonInk','button'],['ink','raised']]){const x=luminance(p[a]),y=luminance(p[b]);assert((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,p.id+' contraste '+a+'/'+b);}

assert(seasonCss.includes("url('/ordem-floresta-header.svg')")&&read('public/ordem-floresta-header.svg','utf8').includes('<svg'));
const forestTheme=({"id":"floresta","name":"Segredo na Floresta","kicker":"ORDEM PARANORMAL // CARPAZINHA","subtitle":"Caderno de investigação • vestígios na mata","seal":"✧","code":"SF","identity":"Caderno de campo","stamp":"CASO EM ABERTO","bg":"#101a12","panel":"#1a2c20","raised":"#273728","field":"#101f16","ink":"#f0ead4","muted":"#c5cfb5","edge":"#77834d","accent":"#d6e67b","button":"#445b31","buttonInk":"#f7f6db","pattern":"repeating-linear-gradient(0deg,transparent 0 25px,#a7b66b0d 26px 27px)","shape":"50%","font":"Georgia,serif"});for(const [a,b] of [['ink','panel'],['ink','field'],['muted','panel'],['accent','panel'],['buttonInk','button'],['ink','raised']]){const x=luminance(forestTheme[a]),y=luminance(forestTheme[b]);assert((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,'Floresta '+a+'/'+b);}
console.log('✓ Ordem: Floresta revisada, banner local e contraste dos campos.');

for(const asset of ['ordem-floresta-anel.svg','ordem-floresta-medalhao.svg']){
 assert(read('public/'+asset,'utf8').startsWith('<svg'));assert(seasonCss.includes("url('/"+asset+"')"));
}
assert(seasonCss.includes('pointer-events:none;z-index:0;opacity:1!important'));
assert(editor.includes("updateField('atributos.'+k,num(e.target.value))"));
console.log('✓ Floresta: anéis de madeira e espirais de Morte, vetores locais e atributos editáveis.');

const archive=read('src/systems/ordemParanormal/components/archive-styles.css','utf8');
assert(editor.includes("data-ordem-archive={archiveMode?(paperMode?'physical':'digital'):undefined}"));
assert(editor.includes("const archiveMode=sheetTheme==='dossie'")&&editor.includes('ARQUIVO DE AGENTE'));
assert(read('src/main.jsx','utf8').includes('archive-styles.css'));
for(const id of ['vida','sanidade','esforco','determinacao'])assert(archive.includes('.ordem-meter--'+id));
assert(archive.includes('width:var(--fill)!important')&&editor.includes('aria-label={label+" atual"}'));
assert(!archive.includes('ordem-season-sheet')&&!archive.includes('ordem-hexatombe-sheet')&&!archive.includes('body.theme-'));
for(const [a,b] of [['#ffffff','#903b38'],['#ffffff','#465f8e'],['#ffffff','#94702e'],['#ffffff','#77538d'],['#292720','#f6f1e5'],['#f2eee7','#14191c'],['#365244','#f6f1e5'],['#b5d6c1','#14191c']]){const x=luminance(a),y=luminance(b);assert((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,'Arquivo contraste '+a+'/'+b);}
console.log('✓ Ordem: arquivo físico e digital, recursos por cor, progresso e isolamento dos estilos.');

const {ordemCardIdentity,isOrdemSystem}=await import('../src/systems/ordemParanormal/cardIdentity.js');
const {ritualSymbolInfo}=await import('../src/systems/ordemParanormal/ritualSymbols.js');
const {RITUAL_SYMBOL_ASSETS}=await import('../src/systems/ordemParanormal/ritualSymbolAssets.js');
for(const theme of ORDEM_SHEET_THEMES){const item=ordemCardIdentity({system:'ordemParanormal',ordemTheme:theme.id});assert.equal(item.id,['dossie','hexatombe','floresta','ilha'].includes(theme.id)?theme.id:'dossie');if(item.id==='dossie'){assert.equal(item.icon,'/system-icons/ordo-realitas.webp');const icon=read('public'+item.icon);assert.equal(icon.toString('ascii',0,4),'RIFF');assert.equal(icon.toString('ascii',8,12),'WEBP');}else{assert(read('public'+item.icon,'utf8').startsWith('<svg'));}}
assert.equal(ordemCardIdentity({system:'dragonbane'}),null);
assert(isOrdemSystem('ordem'));
for(const [name,src] of Object.entries(RITUAL_SYMBOL_ASSETS)){assert(read('public'+src).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));assert.equal(ritualSymbolInfo({nome:name}).src,src);}
assert.equal(ritualSymbolInfo({nome:'Decadência',elemento:'Morte'}).src,'/ordem-rituais/decadencia.png');
assert.equal(ritualSymbolInfo({nome:'Esfolar',elemento:'Sangue'}).src,'/ordem-rituais/esfolar.png');
assert.equal(ritualSymbolInfo({nome:'Ritual sem arte',elemento:'Sangue'}).src,'/ordem-rituais/elemento-sangue.png');
assert.equal(ritualSymbolInfo({nome:'Ritual sem arte',elemento:'Sangue'}).individual,false);
assert.equal(Object.keys(RITUAL_SYMBOL_ASSETS).length,110);
assert.equal(ritualSymbolInfo({nome:'Esfolar',elemento:'Sangue'}).element.label,'Sangue');
assert(read('src/PJLiteApp.jsx','utf8').includes('const ordemCard=ordemCardIdentity(char)'));
assert(editor.includes('<RitualSymbol ritual={x}/>'));
console.log('✓ Ordem: cards com sistema correto e quatro estilos ativos, '+Object.keys(RITUAL_SYMBOL_ASSETS).length+' imagens do acervo e fallback honesto.');

for(const id of ['calamidade','panacea','vigilia']){const v=normalizeOrdemPcData({...old,ordemTheme:id});assert.equal(v.ordemTheme,'dossie');assert.equal(v.bio.nome,old.bio.nome);assert.equal(v.atributos.agi,old.atributos.agi);assert.deepEqual(v.habilidades,normalizeOrdemPcData(old).habilidades);}
const {RITUAL_ELEMENT_ASSETS}=await import('../src/systems/ordemParanormal/ritualSymbolAssets.js');
for(const [name,src] of Object.entries(RITUAL_ELEMENT_ASSETS)){assert(read('public'+src).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));assert.equal(ritualSymbolInfo({nome:'Sem arte',elemento:name}).src,src);}
assert.equal(ritualSymbolInfo({nome:'Cicatrização',elemento:'Morte'}).src,'/ordem-rituais/cicatrizacao.png');
assert.equal(ritualSymbolInfo({nome:'Amaldiçoar Arma',elemento:'Sangue'}).src,'/ordem-rituais/amaldicoar-arma-com-sangue.png');
assert.equal(ritualSymbolInfo({nome:'Amaldiçoar Arma',elemento:'Energia'}).src,'/ordem-rituais/amaldicoar-arma-com-energia.png');
assert(read('src/systems/ordemParanormal/OrdemLibraryModal.jsx','utf8').includes('<RitualSymbol ritual={x.entry}/>'));
console.log('✓ Ordem: estilos retirados migram para dossiê sem perda de dados; sigilos com fallback visual dos cinco elementos.');

const {ORDEM_LIBRARY_CATALOG}=await import('../src/systems/ordemParanormal/libraryCatalog.js');
const officialRituals=ORDEM_LIBRARY_CATALOG.filter(r=>r.tipo==='ritual');
assert.equal(officialRituals.length,107);
for(const r of officialRituals){
 const options=r.elementosPossiveis?.length?r.elementosPossiveis:[r.elemento];
 for(const elemento of options){const info=ritualSymbolInfo({...r,elemento});assert(info.individual,'Falta símbolo individual: '+r.nome+' / '+elemento);assert(read('public'+info.src).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));}
}
assert.equal(ritualSymbolInfo({nome:'Amaldiçoar Arma',elemento:'Variável'}).variants.length,4);
console.log('✓ Ordem: cobertura individual integral dos 107 rituais do catálogo (110 desenhos com variantes).');

// Segredo na Ilha: ativação individual, contraste real, dados e recursos intactos.
assert.deepEqual(ACTIVE_ORDEM_SHEET_THEMES.map(t=>t.id),['dossie','hexatombe','floresta','ilha']);
assert.equal(visibleOrdemTheme('ilha'),'ilha');
for(const hidden of ['desconjuracao','alheios','calamidade','panacea','vigilia'])assert.equal(visibleOrdemTheme(hidden),'dossie');
const islandTheme=ORDEM_SEASON_THEMES.find(t=>t.id==='ilha');
assert(islandTheme.subtitle.includes('Sobrevivendo ao Horror'));
for(const [a,b] of [['ink','panel'],['ink','field'],['muted','panel'],['accent','panel'],['buttonInk','button'],['ink','raised'],['accent','field']]){const x=luminance(islandTheme[a]),y=luminance(islandTheme[b]);assert((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,'Ilha contraste '+a+'/'+b);}
const ilhaSheet=normalizeOrdemPcData({...old,ordemTheme:'ilha'});
assert.deepEqual({...ilhaSheet,ordemTheme:'dossie'},normalizeOrdemPcData(old));
const islandArt=read('public/ordem-ilha-header.webp');
assert.equal(islandArt.toString('ascii',0,4),'RIFF');assert.equal(islandArt.toString('ascii',8,12),'WEBP');
assert(seasonCss.includes("url('/ordem-ilha-header.webp')")&&seasonCss.includes('[data-ordem-season="ilha"]'));
assert.equal(ordemCardIdentity({...ilhaSheet,system:'ordemParanormal'}).icon,'/ordem-card-icons/ilha.svg');
console.log('✓ Ilha: quarto tema ativo, arte local, contraste, dados e modos de sobrevivência preservados.');

// A estética costeira permanece escopada; os cinco atributos conservam os inputs editáveis.
for(const id of ['agi','for','int','pre','vig'])assert(seasonCss.includes('[data-ordem-season="ilha"] .ordem-attrs--portrait [data-ordem-attribute="'+id+'"]'));
const cartaNautica=seasonCss.slice(seasonCss.indexOf('/* Segredo na Ilha — Carta Náutica'));
assert(cartaNautica.includes('--ilha-paper:')&&cartaNautica.includes('background:var(--ilha-paper)!important')&&cartaNautica.includes('clip-path:polygon(')&&cartaNautica.includes('z-index:-1;pointer-events:none')&&seasonCss.includes('--ilha-grain'));
for(const ink of ['#252b23','#3b4034'])for(const paper of ['#ede0bd','#ded0ad','#cbb892'])assert((luminance(paper)+.05)/(luminance(ink)+.05)>=4.5,'Carta Náutica: contraste de tinta sobre papel');
assert(cartaNautica.includes('Pincelada salpicada')&&cartaNautica.includes('z-index:0;pointer-events:none')&&cartaNautica.includes('50% 11%,59% 15%'),'Ilha: pincelada conecta os papéis sem interceptar cliques');
assert(cartaNautica.includes('ordem-attr:focus-within')&&cartaNautica.includes('color:var(--ilha-paper-ink)!important'));
assert(seasonCss.includes('@media(max-width:360px)')&&seasonCss.includes('url(\'/ordem-ilha-header.webp\')'));
console.log('✓ Ilha: papel da Carta Náutica com contraste, cinco atributos e controles nativos preservados.');
