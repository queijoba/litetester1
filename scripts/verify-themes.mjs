import { readFile } from 'node:fs/promises';

const assert = (condition, message) => {
  if (!condition) throw new Error(`Temas: ${message}`);
};

const [legacy, polish, tresdet, integration, main] = await Promise.all([
  readFile('src/pjlite.css', 'utf8'),
  readFile('src/theme-polish.css', 'utf8'),
  readFile('src/systems/3det/3det-theme.css', 'utf8'),
  readFile('src/systems/3det/integration.js', 'utf8'),
  readFile('src/main.jsx', 'utf8'),
]);

const legacyThemes = ['theme-default', 'theme-classic', 'theme-dnd', 'theme-fabula', 'theme-som6', 'theme-dark', 'theme-custom'];
for (const theme of legacyThemes) {
  assert(legacy.includes(`body.${theme}`), `tema base ausente no CSS legado: ${theme}.`);
  assert(polish.includes(`body.${theme}`), `tema sem revisão visual complementar: ${theme}.`);
}

assert(tresdet.includes('body.theme-3det'), 'tema 3DeT não possui folha visual própria.');
assert(polish.includes('body.theme-3det'), 'tema 3DeT não participa da revisão visual global.');
assert(integration.includes("option.value = THEME_VALUE"), 'opção 3DeT não é criada no seletor de temas.');
assert(integration.includes("option.textContent = 'Tema: 3DeT Victory'"), 'rótulo do tema 3DeT ausente.');

for (const token of [
  'body.theme-dark .bg-zinc-50',
  'body.theme-dark .bg-amber-50',
  'body.theme-dark .bg-teal-50',
  'body.theme-som6 .bg-white',
  'body.theme-custom .text-gray-900',
  'body.theme-classic .bg-gray-300',
  'body.theme-dnd .bg-gray-300',
  'body.theme-fabula .bg-gray-300',
]) {
  assert(polish.includes(token), `correção de contraste ausente: ${token}.`);
}

assert(polish.includes('.pjlite-3det-guide-panel'), 'guia 3DeT sem ajuste responsivo na revisão visual.');
assert(main.includes("import './theme-polish.css';"), 'theme-polish.css não está carregado no app.');
assert(main.indexOf("./theme-polish.css") > main.indexOf("./systems/3det/integration.js"), 'revisão visual deve ser carregada depois do tema 3DeT.');

console.log('Temas: Padrão, Clássico DB, D&D, Fabula Ultima, O Som das Seis, 3DeT Victory, Modo Escuro e Personalizado verificados.');

const audit=await readFile('src/theme-audit.css','utf8');
const live=await readFile('src/live-contrast.js','utf8');
const guides=await readFile('src/PJLiteApp.jsx','utf8');
const demo=await readFile('demo/Demo.jsx','utf8');
const {contrast,parseCssRgb,contrastCorrection}=await import('../src/contrast.js');
assert(main.includes("import './theme-audit.css';")&&demo.includes("import '../src/theme-audit.css';"),'Paleta compartilhada no app e na demonstração');
assert(guides.includes('className="pj-guide-dialog '),'Guia deve ter escopo independente');
assert(audit.includes(':is(#root,body) [data-pj-contrast="dark"]'),'Portais fora do root devem receber correção');
assert(audit.includes('.bg-indigo-50')&&audit.includes('.text-emerald-950'),'Blocos claros e títulos dos guias cobertos');
assert(audit.includes('.jornadas-clean.jornadas-night')&&audit.includes('--pj-ui-panel:var(--j-panel'),'Tema local da campanha deve fornecer as cores dos painéis');
assert(audit.includes('.pc-share-pop')&&audit.includes('.ca-shell button:not(.ca-unit)'),'Botões de compartilhamento e combate cobertos');
assert(live.includes('s.webkitTextFillColor')&&live.includes("'style','hidden'"),'Cor real de preenchimento e mudanças dinâmicas devem ser verificadas');
assert(parseCssRgb('color(srgb 0 0.5 1 / 0.5)')?.join(',')==='0,127.5,255,0.5','Cor sRGB computada de color-mix precisa ser interpretada');
assert(contrastCorrection(parseCssRgb('color(srgb 0.1 0.1 0.1)'),parseCssRgb('rgb(20, 20, 20)'))==='light','Corrigir texto escuro sobre superfície escura');
for(const [bg,ink] of [["#41252d","#ffd7dc"],["#3d321b","#ffe7aa"],["#173a30","#c7f3df"],["#22354a","#d0e9ff"],["#352a4c","#e9dcff"]])assert(contrast(bg,ink)>=4.5,'Paletas sem contraste suficiente: '+bg+' / '+ink);
console.log('Auditoria geral: portais, guias, paletas semânticas, campos, campanhas e contraste dinâmico verificados.');

assert(!integration.includes("version.textContent = 'PJ Lite 0.8.0v Alpha'"),'A integração legada não deve sobrescrever a versão atual do guia.');
