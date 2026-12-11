import JSZip from 'jszip';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const expected=["esfolar.png","sede-de-adrenalina.png","odor-da-cacada.png","martirio-de-sangue.png","apagar-as-luzes.png","lingua-morta.png","fedor-putrido.png","singularidade-temporal.png","desfazer-sinapses.png","aurora-da-verdade.png","relembrar-fragmento.png","pronunciar-sigilo.png","overclock.png","tremeluzir.png","mutar.png","milagre-ionizante.png"];
const zip=await JSZip.loadAsync(readFileSync('assets/ordem-sah-symbols.zip'),{checkCRC32:true});
mkdirSync('public/ordem-rituais',{recursive:true});
for(const name of expected){const f=zip.file(name);if(!f)throw Error('Missing ritual art: '+name);const bytes=await f.async('nodebuffer');if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Invalid PNG: '+name);writeFileSync('public/ordem-rituais/'+name,bytes);}
console.log('✓ Sobrevivendo ao Horror: 16 sigilos extraídos do PDF e preparados localmente.');
