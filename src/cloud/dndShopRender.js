import {drawDocumentEmblem,drawDocumentSeal} from './dndDocumentMarks.js';
import {FORMATS,summarizeLines,formatWorkshopAmount,formatWorkshopTotal} from './dndShopDocuments.js';
const loadImage=url=>new Promise(resolve=>{if(!url){resolve(null);return;}const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=url;});
// Draw to a physical-width canvas; layout is measured before rendering so long letters/receipts never crop.
export async function renderShopDocument(doc,system='dnd5e'){
 const format=FORMATS[doc.format]||FORMATS.receipt57,thermal=format.thermal,W=format.width,scale=thermal?W/384:2.5;
 const pad=Math.round((thermal?18:30)*scale),cw=W-2*pad,canvas=document.createElement('canvas'),measure=document.createElement('canvas').getContext('2d');
 const style=doc.fontStyle||'auto',handwritten=style==='handwritten';
 if(handwritten&&typeof document.fonts?.load==='function'){
  try{await document.fonts.load('20px "PJ Caveat"');await document.fonts.load('bold 20px "PJ Caveat"')}catch{}
 }
 const faces={classic:['Georgia, serif','Georgia, serif'],handwritten:['"PJ Caveat", cursive','"PJ Caveat", cursive'],typewriter:['"Courier New", monospace','"Courier New", monospace'],modern:['system-ui, sans-serif','system-ui, sans-serif']};
 const [face,body]=faces[style]||(thermal?['monospace','monospace']:['Georgia, serif','system-ui, sans-serif']);
 const ink=thermal?'#101010':'#302d25',muted=thermal?'#242424':'#6a5b45',gold=thermal?'#111111':'#90704a';
 const commands=[];let y=pad;
 const text=(value,options={})=>{if(value==null||String(value).trim()==='')return;const {size=14,bold=false,align='left',color=ink,font=body,maxWidth=cw}=options;
  const fs=Math.round(size*scale*(handwritten?1.27:1)),lh=Math.ceil(fs*1.38),ft=(bold?'bold ':'')+fs+'px '+font;measure.font=ft;
  const paragraphs=String(value).split(/\r?\n/);const lines=[];
  for(const paragraph of paragraphs){let line='';for(const token of paragraph.split(/\s+/)){if(!token)continue;let word=token;while(measure.measureText(word).width>maxWidth&&word.length>1){let k=word.length-1;while(k>1&&measure.measureText(word.slice(0,k)).width>maxWidth)k--;if(line){lines.push(line);line=''}lines.push(word.slice(0,k));word=word.slice(k);}const test=line?line+' '+word:word;if(line&&measure.measureText(test).width>maxWidth){lines.push(line);line=word;}else line=test;}lines.push(line);}
  for(const line of lines){const at=y;commands.push(ctx=>{ctx.font=ft;ctx.textAlign=align;ctx.textBaseline='top';ctx.fillStyle=color;ctx.fillText(line,align==='center'?W/2:align==='right'?W-pad:pad,at);});y+=lh;}
 };
 const space=(n=8)=>{y+=Math.round(n*scale)};
 const rule=()=>{space(5);const at=y;commands.push(ctx=>{ctx.strokeStyle=gold;ctx.lineWidth=thermal?1:2;if(thermal)ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(pad,at);ctx.lineTo(W-pad,at);ctx.stroke();ctx.setLineDash([])});space(10)};
 const logo=await loadImage(doc.logo);
 if(logo){const max=thermal?Math.round(88*scale):185,s=Math.min(max/logo.width,max/logo.height),w=logo.width*s,h=logo.height*s,at=y;commands.push(ctx=>{if(thermal)ctx.filter='grayscale(1) contrast(1.5)';ctx.drawImage(logo,(W-w)/2,at,w,h);ctx.filter='none'});y+=h;space(8);}
 if(!logo&&doc.logoPreset&&doc.logoPreset!=='none'){const size=Math.round((thermal?76:79)*scale),at=y;commands.push(ctx=>drawDocumentEmblem(ctx,doc.logoPreset,W/2,at+size/2,size,thermal?'#101010':gold));y+=size;space(7);}
 const fallback=doc.format==='letter' ?'Correspondência':doc.format==='service'?'Ordem de serviço':'Recibo de venda';
 text(doc.establishment||'Estabelecimento',{size:thermal?19:24,bold:true,align:'center',font:face});text(doc.location,{size:12,align:'center',color:muted});rule();
 text(doc.title||fallback,{size:thermal?17:27,bold:true,align:'center',font:face});
 text([doc.number?'Nº '+doc.number:'',doc.date].filter(Boolean).join('  •  '),{size:12,align:'center',color:muted});space(9);
 text(doc.recipient?'Destinatário: '+doc.recipient:'',{bold:true});text(doc.issuer?'Emitente: '+doc.issuer:'',{size:13});
 if(doc.body){space(10);text(doc.body,{size:thermal?13:16});}
 if(doc.lines?.length){rule();text(doc.format==='service'?'Serviços e materiais':'Itens e serviços',{bold:true,size:16,font:face});space(4);
 const sum=summarizeLines(doc.lines,system),{rows,missing}=sum;
 rows.forEach(r=>{text(r.qty+' × '+(r.name||'Item sem nome'),{bold:true,size:thermal?13:15});text((r.unit===null?'Preço a combinar':formatWorkshopAmount(r.unit,r.coin,system)+' / un.')+'  |  '+(r.subtotal===null?'—':formatWorkshopAmount(r.subtotal,r.coin,system)),{size:thermal?12:13,align:'right',color:muted});if(r.note)text(r.note,{size:11,color:muted});space(thermal?5:7)});
 rule();text((missing?'Subtotal conhecido: ':'TOTAL: ')+formatWorkshopTotal(sum,system),{bold:true,size:thermal?17:20,align:'right',font:face});if(missing)text(missing+' linha(s) sem preço definido.',{size:12,align:'right',color:muted});}
 if(doc.footer){space(20);text(doc.footer,{size:13,align:thermal?'center':'left',color:muted});}
 if(doc.sealStyle&&doc.sealStyle!=='none'){space(16);const size=Math.round((thermal?93:86)*scale),at=y;const label=String(doc.sealText||'').slice(0,32);commands.push(ctx=>drawDocumentSeal(ctx,doc.sealStyle,doc.sealSymbol,label,thermal?W/2:W-pad-size/2,at+size/2,size,thermal));y+=size;space(5);}
 if(!thermal){space(40);const lineY=y;commands.push(ctx=>{ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W/2-165,lineY);ctx.lineTo(W/2+165,lineY);ctx.stroke()});space(6);text(doc.issuer||'Assinatura',{align:'center',size:13,color:muted});}
 const H=Math.ceil(Math.max(y+pad,thermal?190:1754));if(H>26000)throw Error('Documento muito longo. Reduza a quantidade de itens ou o texto.');
 canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');
 ctx.fillStyle=thermal?'#fff':'#fff8e8';ctx.fillRect(0,0,W,H);
 if(!thermal){ctx.strokeStyle='#9d825a';ctx.lineWidth=3;ctx.strokeRect(25,25,W-50,H-50);ctx.lineWidth=1;ctx.strokeRect(33,33,W-66,H-66);ctx.fillStyle='#9d825a';for(const [x,z] of [[42,42],[W-42,42],[42,H-42],[W-42,H-42]]){ctx.beginPath();ctx.arc(x,z,4,0,Math.PI*2);ctx.fill();}}
 commands.forEach(draw=>draw(ctx));return canvas;
}
