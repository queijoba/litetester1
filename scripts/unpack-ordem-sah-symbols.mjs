import JSZip from 'jszip';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const expected=["esfolar.png","sede-de-adrenalina.png","odor-da-cacada.png","martirio-de-sangue.png","apagar-as-luzes.png","lingua-morta.png","fedor-putrido.png","singularidade-temporal.png","desfazer-sinapses.png","aurora-da-verdade.png","relembrar-fragmento.png","pronunciar-sigilo.png","overclock.png","tremeluzir.png","mutar.png","milagre-ionizante.png"];
const zip=await JSZip.loadAsync(readFileSync('assets/ordem-sah-symbols.zip'),{checkCRC32:true});
mkdirSync('public/ordem-rituais',{recursive:true});
for(const name of expected){const f=zip.file(name);if(!f)throw Error('Missing ritual art: '+name);const bytes=await f.async('nodebuffer');if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Invalid PNG: '+name);writeFileSync('public/ordem-rituais/'+name,bytes);}
console.log('✓ Sobrevivendo ao Horror: 16 sigilos extraídos do PDF e preparados localmente.');

const extra=["transfusao-vital.png","enfeiticar.png","mergulho-mental.png","fortalecimento-sensorial.png","distorcer-aparencia.png","chamas-do-caos.png","armadura-de-sangue.png","alterar-memoria.png","vomitar-pestes.png","transfigurar-agua.png","terceiro-olho.png","rejeitar-nevoa.png","luz.png","inexistir.png","eletrocussao.png","ancora-temporal.png","amaldicoar-arma-com-sangue.png","amaldicoar-arma-com-morte.png","possessao.png","odio-incontrolavel.png","cineraria.png","descarnar.png","ouvir-os-sussurros.png","compreensao-paranormal.png","coincidencia-forcada.png","cicatrizacao.png","amaldicoar-tecnologia.png","aprimorar-mente.png","aprimorar-fisico.png","controle-mental.png","vinculo-de-sangue.png","elemento-sangue.png","elemento-morte.png","elemento-conhecimento.png","elemento-energia.png","elemento-medo.png"];
const supplement=await JSZip.loadAsync(readFileSync('assets/ordem-rituais-complemento.zip'),{checkCRC32:true});
for(const name of extra){const file=supplement.file(name);if(!file)throw Error('Missing ritual/element art: '+name);const bytes=await file.async('nodebuffer');if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Invalid PNG: '+name);writeFileSync('public/ordem-rituais/'+name,bytes);}
console.log('✓ Ordem: 31 símbolos/variantes adicionais e 5 símbolos dos elementos.');
