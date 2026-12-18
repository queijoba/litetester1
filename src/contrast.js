export function luminance(hex){const raw=String(hex||'').replace(/^#/,'');const expanded=raw.length===3?raw.split('').map(x=>x+x).join(''):raw;if(!/^[a-f0-9]{6}$/i.test(expanded))return null;const ch=expanded.match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*ch[0]+.7152*ch[1]+.0722*ch[2]}
export function contrast(a,b){const x=luminance(a),y=luminance(b);return x===null||y===null?0:(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
export function readableColor(background,preferred){if(contrast(background,preferred)>=4.5)return preferred;return contrast(background,'#000000')>=contrast(background,'#ffffff')?'#000000':'#ffffff'}

export function parseCssRgb(value){const m=String(value||'').match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)\s*[, ]\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*(\d+(?:\.\d+)?))?\s*\)$/i);if(m)return [...m.slice(1,4).map(Number),m[4]===undefined?1:Number(m[4])];const srgb=String(value||'').trim().match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)$/i);return srgb?[...srgb.slice(1,4).map(v=>Math.min(1,Math.max(0,Number(v)))*255),srgb[4]===undefined?1:Math.min(1,Math.max(0,Number(srgb[4])))]:null}
export function blendRgb(front,back){const a=front[3]+back[3]*(1-front[3]);return a?[0,1,2].map(i=>(front[i]*front[3]+back[i]*back[3]*(1-front[3]))/a).concat(a):[0,0,0,0]}
export function rgbContrast(a,b){const lum=c=>[.2126,.7152,.0722].reduce((v,w,i)=>{const x=Math.min(255,Math.max(0,c[i]))/255;return v+w*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0);const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
export function contrastCorrection(foreground,background){if(!foreground||!background||background[3]<.99||foreground[3]<.05)return '';if(rgbContrast(blendRgb(foreground,background),background)>=4.5)return '';return rgbContrast([0,0,0,1],background)>=rgbContrast([255,255,255,1],background)?'dark':'light'}


// Gradients are only handled when a reliable solid base and their CSS color
// stops can be resolved. Photographs, masks and unknown images remain out of scope.
export function gradientColors(image){
 const value=String(image||'');
 if(!/(?:linear|radial|conic)-gradient\(/i.test(value)||/(?:url|image-set|cross-fade|paint|element)\(/i.test(value))return null;
 if(/(?:oklch|oklab|lab|lch|hsl|hwb|color\((?!srgb))/i.test(value))return null;
 const colors=Array.from(value.matchAll(/rgba?\([^)]*\)|color\(srgb[^)]*\)|\btransparent\b/gi),m=>m[0].toLowerCase()==='transparent'?[0,0,0,0]:parseCssRgb(m[0])).filter(Boolean);
 return colors.length>=2?colors:null;
}
export function contrastCorrectionAcrossSurfaces(foreground,surfaces){
 if(!foreground||foreground[3]<.05||!surfaces?.length||surfaces.some(c=>!c||c[3]<.99))return '';
 if(surfaces.every(c=>rgbContrast(blendRgb(foreground,c),c)>=4.5))return '';
 const worst=fg=>Math.min(...surfaces.map(c=>rgbContrast(fg,c)));
 const dark=worst([0,0,0,1]),light=worst([255,255,255,1]);
 if(Math.max(dark,light)<4.5)return '';
 return dark>=light?'dark':'light';
}
