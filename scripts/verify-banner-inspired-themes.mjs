
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
const app=read('src/PJLiteApp.jsx','utf8'),hub=read('src/cloud/JornadasHub.jsx','utf8'),css=read('src/banner-inspired-themes.css','utf8');
for(const id of ['jojo4','jojo9','fabula','ordem','3det']){assert(app.includes('value="'+id+'"'));assert(hub.includes("['"+id+"',"));assert(css.includes('body.theme-'+id+',.jornadas-home-theme-'+id));}
assert(app.includes("theme === 'jojo4' ? 'theme-jojo4'")&&app.includes("theme === 'jojo9' ? 'theme-jojo9'"));
assert(hub.includes("localStorage.setItem(THEME_KEY,next)"));assert(read('src/main.jsx','utf8').includes("import './banner-inspired-themes.css';"));
assert(!css.includes('body.theme-cyberpunk'));
assert(css.includes('body.theme-fabula .fu-paper-editor')&&css.includes('.tresdet-sheet')&&css.includes('.ordem-sheet.ordem-paper-sheet'));
const lum=h=>{const rgb=h.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
for(const [id,p] of Object.entries({"jojo4":{"bg":"#29233c","bar":"#202b53","accent":"#e4c251","accentInk":"#20243b","panel":"#343044","ink":"#fff5dc","muted":"#dbd0bb","line":"#8879a5","soft":"#443955","art":"#f5d46b","title":"#f5d46b","field":"#28243a","decor":"#b38ac9","button":"#e4c251","buttonInk":"#20243b"},"jojo9":{"bg":"#241343","bar":"#34165e","accent":"#6330a8","accentInk":"#ffffff","panel":"#33204e","ink":"#f8f0ff","muted":"#d7c4e8","line":"#9068b4","soft":"#422860","art":"#f5d66f","title":"#f5d66f","field":"#27163e","decor":"#a56ce8","button":"#f5d66f","buttonInk":"#241343"},"fabula":{"bg":"#101323","bar":"#191e35","accent":"#30605d","accentInk":"#ffffff","panel":"#20243b","ink":"#f4f1ff","muted":"#c0c5dd","line":"#64739c","soft":"#303854","art":"#a9dccb","title":"#b6f1e2","field":"#14192c","decor":"#8973c9","button":"#a9dccb","buttonInk":"#17352f"},"ordem":{"bg":"#101619","bar":"#131b1e","accent":"#344d47","accentInk":"#ffffff","panel":"#1b2628","ink":"#e7eeeb","muted":"#b7c9c2","line":"#627b72","soft":"#283936","art":"#9fc8b6","title":"#b9dfcf","field":"#111b1c","decor":"#597a6e","button":"#a9cdbd","buttonInk":"#172722"},"3det":{"bg":"#191919","bar":"#171717","accent":"#eab308","accentInk":"#211c10","panel":"#292723","ink":"#fff8df","muted":"#d8cba4","line":"#8a7950","soft":"#39342a","art":"#f5d66f","title":"#f5d66f","field":"#211f1a","decor":"#95732d","button":"#f5d66f","buttonInk":"#211c10"}})){for(const [a,b] of [['ink','panel'],['muted','panel'],['title','panel'],['accentInk','accent'],['buttonInk','button'],['ink','field']])assert(contrast(p[a],p[b])>=4.5,id+' contraste '+a+'/'+b);}
console.log('✓ Temas Morioh, JOJOLands, Deltarune, Ordem e Victory: opções, persistência e contraste WCAG AA dos tokens principais.');

assert(!/body\.theme-ordem\s+\.ordem-sheet(?:\s|\{)/.test(css),'Tema global não deve recolorir o dossiê inteiro');
assert(!css.includes('body.theme-ordem .ordem-sheet :is('),'Não sobrescrever os campos e painéis nativos');
const ordem=read('src/systems/ordemParanormal/components/CharacterEditor.jsx','utf8');
assert(ordem.includes('useState(true)')&&ordem.includes('ordem-paper-sheet')&&ordem.includes('setPaperMode(value=>!value)'));
console.log('✓ Ordem: dossiê claro independente do tema global, alternância local preservada.');
