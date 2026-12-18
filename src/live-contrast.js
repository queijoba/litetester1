import {parseCssRgb,blendRgb,contrastCorrection} from './contrast.js';
// Apply only to readable HTML text on solid surfaces. Preserve artwork,
// banners, SVGs, colored glyphs, disabled controls and print layouts.
const SKIP='.pj-system-picker-dialog,svg,canvas,video,script,style,[aria-hidden="true"],[data-no-contrast],.lite-feature-carousel,.lite-home-hero,.ce-room-banner,.ca-arena,.ca-grid,.ca-token-art,.journey-portrait,.pj-threat-art,.lite-hero-art,.sv-token-frame';
const SELECT='h1,h2,h3,h4,h5,h6,p,small,span,strong,b,label,legend,summary,a,code,pre,caption,button,input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=hidden]),textarea,select,td,th,li,dt,dd,[contenteditable=true],div';
function textNode(el){return el.matches('input,textarea,select')||Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent.trim())}
export function installLiveContrast(){
 if(typeof document==='undefined'||!document.body||typeof MutationObserver==='undefined')return ()=>{};
 let timer=0,stopped=false;const marked=new Set();
 const clear=()=>{for(const el of marked)el.removeAttribute('data-pj-contrast');marked.clear()};
 const scan=()=>{if(stopped)return;clear();const styles=new WeakMap(),surfaces=new WeakMap();const css=el=>{if(!styles.has(el))styles.set(el,getComputedStyle(el));return styles.get(el)};
 const surface=el=>{if(!el)return [255,255,255,1];if(surfaces.has(el))return surfaces.get(el);const s=css(el),b=parseCssRgb(s.backgroundColor)||[0,0,0,0];let result;if(b[3]>=.99&&s.backgroundImage==='none')result=b;else if(s.backgroundImage!=='none'&&el!==document.body&&el!==document.documentElement)result=null;else{const parent=surface(el.parentElement);result=parent?blendRgb(b,parent):null}surfaces.set(el,result);return result};
 const fixes=[];for(const el of document.querySelectorAll(SELECT)){if(el.closest(SKIP)||el.matches(':disabled')||!textNode(el)||!el.getClientRects().length)continue;const s=css(el);if(s.visibility!=='visible'||Number(s.opacity)<.8)continue;const fixed=contrastCorrection(parseCssRgb(s.webkitTextFillColor)||parseCssRgb(s.color),surface(el));if(fixed)fixes.push([el,fixed])}for(const [el,value] of fixes){el.setAttribute('data-pj-contrast',value);marked.add(el)}};
 const schedule=()=>{if(stopped)return;clearTimeout(timer);timer=setTimeout(scan,100)};
 const observer=new MutationObserver(schedule);observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden','aria-pressed','aria-selected','aria-current','open','data-custom-tone']});
 window.addEventListener('pjlite:theme-changed',schedule);window.addEventListener('resize',schedule);document.addEventListener('change',schedule,true);document.addEventListener('focusin',schedule,true);document.addEventListener('focusout',schedule,true);document.addEventListener('transitionend',schedule,true);
 window.addEventListener('beforeprint',clear);window.addEventListener('afterprint',schedule);schedule();
 return ()=>{stopped=true;clearTimeout(timer);observer.disconnect();clear();window.removeEventListener('pjlite:theme-changed',schedule);window.removeEventListener('resize',schedule);document.removeEventListener('change',schedule,true);document.removeEventListener('focusin',schedule,true);document.removeEventListener('focusout',schedule,true);document.removeEventListener('transitionend',schedule,true);window.removeEventListener('beforeprint',clear);window.removeEventListener('afterprint',schedule)};
}
