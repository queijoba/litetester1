export const screen='/campanhas-demo.html';
export const demoSystem=new URLSearchParams(window.location.search).get('sistema')==='dnd5e'?'dnd5e':'ordemParanormal';
export const player=new URLSearchParams(window.location.search).get('perfil')==='jogador';
export function navigateLite(path,{replace=false}={}){
 const target=new URL(path,location.origin);
 const params=new URLSearchParams({perfil:player?'jogador':'mestre'});
 if(demoSystem==='dnd5e')params.set('sistema','dnd5e');
 if(target.searchParams.has('mesa')){
  params.set('mesa',target.searchParams.get('mesa'));
  if(target.searchParams.has('secao'))params.set('secao',target.searchParams.get('secao'));
 }else params.set('lista','1');
 const next=screen+'?'+params;
 if(next!==location.pathname+location.search)history[replace?'replaceState':'pushState']({},'',next);
 window.dispatchEvent(new Event('pjlite:navigate'));window.scrollTo(0,0);
}
