import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');const app=read('src/PJLiteApp.jsx'),panel=read('src/cloud/RealCloudPanel.jsx'),db=read('src/systems/dragonbane/components/Editor.jsx'),css=read('src/mobile-final-130.css');
assert(app.includes('lite-account-content-slot')&&panel.includes('directAccount?accountContentSlot:document.body'));
assert(app.includes('navigateLite("/");window.scrollTo(0,0)'));assert(app.includes('aria-expanded={!newsCollapsed}'));
assert(db.includes('setPortraitToolsOpen')&&db.includes('Recolher retrato'));
assert(css.includes('height:auto!important;min-height:104px')&&css.includes('flex-wrap:wrap!important;overflow:visible!important'));
assert(read('src/main.jsx').includes('./mobile-final-130.css'));
console.log('Mobile 1.3.0: navegação, fechamento da conta, cards, retrato e controles verificados estruturalmente.');
