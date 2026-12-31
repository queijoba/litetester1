// D&D uses copper pieces; other systems keep separate, user-defined currency units.
export const COINS={PC:1,PP:10,PE:50,PO:100,PL:1000};
export const CATEGORIES=['Comuns','Mágicos','Serviços','Personalizados'];
export const FORMATS={receipt57:{label:'Nota térmica 57/58 mm',width:384,thermal:true},receipt80:{label:'Nota térmica 80 mm',width:576,thermal:true},service:{label:'Documento de serviço',width:1240,thermal:false},letter:{label:'Carta / correspondência',width:1240,thermal:false}};
export const DOCUMENT_FONTS={auto:'Padrão do formato',classic:'Clássica / livro',handwritten:'Manuscrita',typewriter:'Máquina de escrever',modern:'Limpa / comercial'};
export const LOGO_PRESETS={none:'Sem logo',tavern:'Taverna · caneca',smith:'Ferreiro · martelo',alchemy:'Alquimia · frasco',guild:'Guilda · escudo',merchant:'Comerciante · balança',archive:'Arquivo · pena',mechanic:'Oficina · engrenagem'};
export const SEAL_PRESETS={none:'Sem selo',waxRed:'Lacre de cera vinho',waxBlue:'Lacre de cera azul',inkRound:'Carimbo circular',inkRect:'Carimbo retangular'};
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const unitName=value=>String(value??'').trim().slice(0,24);
export const workshopKey=(campaignId,system='dnd5e')=>'pjlite:dm-workshop:'+(system==='dnd5e'?'dnd':encodeURIComponent(system))+':v1:'+String(campaignId||'local');
export const makeLine=(item={},system='dnd5e')=>({id:id(),name:String(item.name||''),category:CATEGORIES.includes(item.category)?item.category:'Personalizados',qty:1,price:item.price??'',coin:system==='dnd5e'?(Object.hasOwn(COINS,item.coin)?item.coin:'PO'):unitName(item.coin),note:String(item.note||'')});
export const makeDocument=()=>({id:id(),format:'receipt57',establishment:'',location:'',logo:'',logoPreset:'none',fontStyle:'auto',sealStyle:'none',sealText:'',sealSymbol:'guild',title:'',number:'',date:'',recipient:'',issuer:'',body:'',footer:'',lines:[]});
export function parsePrice(value){
 const m=String(value??'').trim().match(/^(\d+(?:[,.]\d+)?)\s*(PC|PP|PE|PO|PL)$/i);
 return m?{price:Number(m[1].replace(',','.')),coin:m[2].toUpperCase()}:{price:'',coin:'PO'};
}
export function priceCopper(price,coin){
 if(price===''||price===null||price===undefined||!COINS[coin])return null;
 const n=Number(price);const c=Math.round(n*COINS[coin]);
 return Number.isFinite(n)&&n>=0&&Math.abs(c-n*COINS[coin])<1e-6&&c<=1e9?c:null;
}
function manualPrice(price){
 if(price===''||price===null||price===undefined||!String(price).trim())return null;
 const n=Number(price), cents=Math.round(n*100);
 return Number.isFinite(n)&&n>=0&&Math.abs(cents-n*100)<1e-6&&cents<=1e9?cents:null;
}
export function summarizeLines(lines=[],system='dnd5e'){
 const dnd=system==='dnd5e',groups=new Map();
 let total=0,missing=0;
 const rows=lines.map(l=>{const qty=Math.max(1,Math.min(9999,Math.floor(Number(l.qty)||1))),unit=dnd?priceCopper(l.price,l.coin):manualPrice(l.price);
 const subtotal=unit===null?null:qty*unit;if(subtotal===null)missing++;else if(dnd)total+=subtotal;else{const k=unitName(l.coin);groups.set(k,(groups.get(k)||0)+subtotal)}return {...l,qty,unit,subtotal};});
 return {total:dnd?total:null,missing,rows,groups:[...groups]};
}
export function formatCopper(n){
 if(n===null)return 'A combinar';
 const parts=[];let v=Math.round(n);
 for(const [coin,mul] of [['PO',100],['PP',10],['PC',1]]){if(v>=mul){parts.push(Math.floor(v/mul)+' '+coin);v%=mul;}}
 return parts.join(' · ')||'0 PC';
}
const amountFormat=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
export function formatWorkshopAmount(n,coin,system='dnd5e'){
 if(n==null)return 'A combinar';
 if(system==='dnd5e')return formatCopper(n);
 return amountFormat.format(n/100)+(unitName(coin)?' '+unitName(coin):'');
}
export function formatWorkshopTotal(sum,system='dnd5e'){
 return system==='dnd5e'?formatCopper(sum.total):sum.groups.map(([coin,n])=>formatWorkshopAmount(n,coin,system)).join(' · ')||(sum.missing?'A combinar':'0');
}
export const GENERIC_CATALOG=[
 ['Suprimentos','Comuns'],['Ferramentas','Comuns'],['Equipamento','Comuns'],['Item especial','Mágicos'],
 ['Hospedagem','Serviços'],['Alimentação','Serviços'],['Transporte','Serviços'],['Reparo','Serviços'],['Trabalho especializado','Serviços']
].map(([name,category],i)=>({id:'generic-'+i,name,category,price:'',coin:'',note:'Modelo editável · preço definido pelo mestre'}));
export const SERVICES=[
 ['Hospedagem simples','', 'PO','Preço da campanha por diária'],
 ['Refeição e bebida','', 'PP','Preço da campanha por refeição'],
 ['Transporte / passagem','', 'PO','Ajuste distância e duração'],
 ['Reparo de equipamento','', 'PO','Ajuste material e trabalho'],
 ['Trabalho de artesão',1,'PO','Por hora · Guia de Sobrevivência Rò, PDF p. 26/74 (contratação de artesãos)'],
 ['Trabalho de encantador',20,'PO','Por hora · Guia de Sobrevivência Rò, PDF p. 26/74 (contratação de artesãos)'],
 ['Serviço de coleta','', 'PO','Ajuste perigo e componentes'],
 ['Identificação / avaliação','', 'PO','Ajuste preço conforme a mesa']
].map(([name,price,coin,note],i)=>({id:'service-'+i,name,price,coin,note,category:'Serviços'}));
export function catalogEntry(item){
 const p=parsePrice(item.preco);
 return {id:item.id,name:item.nome,category:item.raridade&&item.raridade!=='Não mágico'?'Mágicos':'Comuns',...p,note:[item.fonte,item.preco&&!p.price&&p.price!==0?('Preço indicado: '+item.preco):'',item.raridade&&item.raridade!=='Não mágico'?item.raridade:''].filter(Boolean).join(' · ')};
}
export function readWorkshop(storage,key){
 try{const v=JSON.parse(storage.getItem(key)||'null');if(v&&Array.isArray(v.docs)&&v.docs.length&&Array.isArray(v.custom)){const docs=v.docs.filter(d=>d?.id&&Array.isArray(d.lines));if(docs.length)return {docs,custom:v.custom.filter(x=>x?.id&&x?.name),active:docs.some(d=>d.id===v.active)?v.active:docs[0].id};}}catch{}
 const doc=makeDocument();return {docs:[doc],custom:[],active:doc.id};
}
export function saveWorkshop(storage,key,state){try{storage.setItem(key,JSON.stringify(state));return true}catch{return false}}
export function copyDocument(doc){return {...doc,id:id(),lines:doc.lines.map(l=>({...l,id:id()}))}}
export const documentFilename=doc=>((doc.title||doc.establishment||FORMATS[doc.format]?.label||'documento').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,60)||'documento')+'.png';
export const MAX_LINES=50;
