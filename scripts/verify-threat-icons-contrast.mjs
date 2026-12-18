import assert from 'node:assert/strict';import {existsSync,readFileSync} from 'node:fs';import {THREAT_ICON_KEYS,defaultThreatIcon,isThreatAsset} from '../src/cloud/threatIcons.js';import {sheetVisual,safeSheetImage} from '../src/cloud/sheetVisual.js';import {contrast,readableColor} from '../src/contrast.js';assert(THREAT_ICON_KEYS.length>=26);for(const k of THREAT_ICON_KEYS){const path='public/threat-icons/'+k+'.svg';assert(existsSync(path));const svg=readFileSync(path,'utf8');assert(!svg.includes('M0 0h512v512H0z'));assert(!/<script|foreignObject/i.test(svg))}assert(isThreatAsset(defaultThreatIcon({type:'ameaca',nome:'Dragão'})));assert.notEqual(defaultThreatIcon({type:'ameaca',nome:'Dragão'}),defaultThreatIcon({type:'ameaca',nome:'Lobo'}));assert.equal(defaultThreatIcon({type:'pc',nome:'Lobo'}),'');assert.equal(sheetVisual({type:'ameaca',nome:'Lobo',meta:{visual:{token:'https://example.com/art.png',usePortrait:false}}}).token,'https://example.com/art.png');assert.equal(sheetVisual({type:'ameaca',nome:'Lobo',meta:{visual:{hideDefaultIcon:true}}}).token,'');assert.equal(safeSheetImage('/threat-icons/../../x.svg'),'');for(const c of ['#fff','#000','#777777','#225566','#ffaa00','#ad97b4'])assert(contrast(c,readableColor(c))>=4.5);assert.equal(readableColor('#fff','#222'),'#222');assert(readFileSync('src/main.jsx','utf8').includes('contrast-finish.css'));assert(readFileSync('src/components/ThreatCatalog.jsx','utf8').includes('pj-threat-art'));console.log('✓ Ícones transparentes locais, prioridade de arte própria e contraste WCAG dos temas personalizados.');
import {parseThreatArtPack,threatArtwork} from '../src/cloud/threatArtPack.js';const validPack={format:'pjlite-threat-art-v1',entries:[{system:'dragonbane',name:'Goblin',image:'data:image/webp;base64,AAAA'}]};assert.equal(parseThreatArtPack(validPack).length,1);assert.throws(()=>parseThreatArtPack({...validPack,entries:[{...validPack.entries[0],image:'https://example.com/image.png'}]}));assert.equal(threatArtwork({system:'dragonbane',nome:'Goblin'}),'');assert(readFileSync('src/components/ThreatCatalog.jsx','utf8').includes('<ThreatArtImport'));assert(readFileSync('src/main.jsx','utf8').includes('restoreThreatArt'));console.log('✓ Pacotes pessoais de arte, persistência local e prioridade sobre ícones genéricos.');

assert(readFileSync('src/PJLiteApp.jsx','utf8').includes('<ThreatArtImport/>'));assert(readFileSync('src/components/threatCardData.js','utf8').includes('image:sheetVisual'));console.log('✓ Arte pessoal na coleção, editor, minificha, card de ameaça e tokens vinculados.');

import {parseCssRgb,blendRgb,contrastCorrection,rgbContrast} from '../src/contrast.js';
import {persistThreatArtwork} from '../src/cloud/sheetVisual.js';
assert.equal(contrastCorrection(parseCssRgb('rgb(200, 200, 200)'),parseCssRgb('rgb(255, 255, 255)')),'dark');
assert.equal(contrastCorrection(parseCssRgb('rgb(34, 34, 34)'),parseCssRgb('rgb(20, 20, 20)')),'light');
assert.equal(contrastCorrection(parseCssRgb('rgb(255, 255, 255)'),parseCssRgb('rgb(20, 20, 20)')),'');
assert.deepEqual(blendRgb([0,0,0,.5],[255,255,255,1]),[127.5,127.5,127.5,1]);
assert.equal(rgbContrast([0,0,0,1],[255,255,255,1]),21);
const generic={type:'ameaca',nome:'Lobo'};assert.equal(persistThreatArtwork(generic),generic);
assert(readFileSync('src/main.jsx','utf8').includes('installLiveContrast()'));assert(readFileSync('src/PJLiteApp.jsx','utf8').includes('savingData=persistThreatArtwork(savingData)'));
console.log('✓ Contraste medido em superfícies sólidas e persistência de arte pessoal na ficha.');

const pickerCss=readFileSync('src/contrast-finish.css','utf8');
const oldPicker=readFileSync('src/banner-inspired-themes.css','utf8');
assert(!oldPicker.includes('.pj-system-picker-grid>div.bg-white{background:#fff!important'));
assert(!pickerCss.includes('.pj-system-picker-grid>div.bg-white :is(h3,p,small,span'));
assert(pickerCss.includes('var(--pj-system-icon-ink,#f1f5f9)')&&pickerCss.includes('h3+span.bg-amber-100'));
assert(pickerCss.includes('color-scheme:dark;--picker-focus')&&pickerCss.includes('calc(100dvh - 32px)'));
for(const [bg,fg] of [['#123c34','#b8f9df'],['#493810','#ffe5a1'],['#402b65','#efe1ff'],['#52252e','#ffd4d8'],['#d7f4e8','#134e3a'],['#fff0bb','#654400'],['#ede5ff','#42207d'],['#ffe0e0','#862326'],['#17202c','#abb8c7'],['#f3ead8','#b91c1c'],['#090909','#f5b000'],['#151923','#e6f85b'],['#151923','#c4d0dc'],['#090909','#ff7777'],['#331362','#f4edff']])assert(contrast(bg,fg)>=4.5,bg+' / '+fg);
assert(readFileSync('src/system-icons.js','utf8').includes("icon.style.setProperty('--pj-system-icon-ink'"));
console.log('✓ Seletor de sistemas: paletas independentes para ícones, badges, títulos e superfícies em todos os temas.');


import {gradientColors,contrastCorrectionAcrossSurfaces} from '../src/contrast.js';
const stops=gradientColors('linear-gradient(135deg, rgb(20, 20, 20), rgb(40, 40, 40))');
assert.equal(stops.length,2);
assert.equal(contrastCorrectionAcrossSurfaces([100,100,100,1],stops),'light');
assert.equal(contrastCorrectionAcrossSurfaces([255,255,255,1],stops),'');
assert.equal(contrastCorrectionAcrossSurfaces([160,160,160,1],[[244,244,244,1],[255,255,255,1]]),'dark');
assert.equal(contrastCorrectionAcrossSurfaces([127,127,127,1],[[10,10,10,1],[250,250,250,1]]),'');
assert.equal(gradientColors('linear-gradient(rgb(20,20,20),rgb(30,30,30)), url("/image.png")'),null);
const themeAudit=readFileSync('src/theme-audit.css','utf8');
for(const token of ['.lite-editor-shell,.fixed.inset-0','.pj-threat-workspace-preview','.pj-threat-card-scroll','.sv-dialog,.pc-share-pop,.demo-dialog','.campaign-mindmap-board','--pj-surface-raised','transition-property:opacity,transform,box-shadow','[data-pj-contrast]::placeholder']) assert(themeAudit.includes(token),'Missing paired theme surface: '+token);
const opThreat=readFileSync('src/systems/ordemParanormal/components/ThreatEditor.jsx','utf8');
assert(opThreat.includes('ordem-dark-sheet ordem-threat-dossier')&&opThreat.includes('document.body.matches')&&opThreat.includes('aria-pressed={!paperMode}'));
for(const [bg,fg] of [['#17202c','#e6edf7'],['#20243b','#f4f1ff'],['#343044','#fff5dc'],['#33204e','#f8f0ff'],['#1b2628','#e7eeeb'],['#292723','#fff8df'],['#fffaf0','#352b21'],['#fff8ea','#3b2e27'],['#1b1d20','#eff3f0'],['#252a32','#bfc9c7'],['#f5eee8','#505b53'],['#202427','#f2eee7']])assert(contrast(bg,fg)>=4.5,bg+' / '+fg);
console.log('✓ Superfícies dos temas, modo escuro local, gradientes seguros e contraste no editor, modais e mapas mentais.');

assert(themeAudit.includes('.pj-threat-workspace-preview-scroll > .pj-threat-card:not(.pj-threat-card--cyberpunkred)'));
assert(readFileSync('src/components/ThreatCardWorkspace.jsx','utf8').includes('Prévia no tema atual'));
