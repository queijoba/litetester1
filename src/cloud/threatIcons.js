import {threatArtwork} from './threatArtPack.js';
import {THREAT_ICON_KEYS} from './threatIconKeys.js';
export {THREAT_ICON_KEYS};
const valid=new Set(THREAT_ICON_KEYS);
export const threatAsset=key=>valid.has(key)?'/threat-icons/'+key+'.svg':'';
export const isThreatAsset=value=>typeof value==='string'&&THREAT_ICON_KEYS.some(key=>value===threatAsset(key));
const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const rules=[
 ['dragon',/dragao|dragon|draco|wyvern|serpe/],['wolf',/lobo|wolf|lobisomem|canideo|cao\b|cachorro|hiena/],['skeleton',/esqueleto|skeleton|ossada|caveira|lich/],['zombie',/zumbi|zombie|cadaver|carnical|infectado|morto.vivo|ghoul|goul|revenant/],['ghost',/fantasma|ghost|espectro|wraith|assombr|aparicao|espirito|sombra|banshee|morte/],['goblin',/goblin|hobgoblin/],['orc',/\borc\b|orcs|ogro|ogre|troll|gigante/],['demon',/demon|diabo|devil|infernal|sucub|incub/],['bear',/urso|bear/],['bat',/morcego|bat\b|vampir/],['snake',/cobra|snake|serpente|basilisco|medusa|naga|hidra|hydra/],['rat',/rato|rat\b|roedor|camundongo/],['bird',/ave\b|corvo|raven|aguia|eagle|harpia|harpy|grifo|griff|roc\b|cisne|passaro|coruja/],['plant',/arvore|arboreo|treant|planta|plant|vinha|ent\b|mandragora|fungo/],['tentacle',/tentacul|polvo|octopus|kraken|aboleth|abissal|desconjura|amalgama|limo|geleia|gosma/],['eye',/olho|eye|observador|beholder|espreitador|conhecimento|knowledge|escriba|enigma/],['horse',/cavalo|horse|centauro|centaur|unicorn|pegas/],['frog',/anurideo|sapo|frog|ra\b/],['fairy',/fada|fairy|pixie|sprite/],['machine',/robo|robot|golem|maquina|construct|construto|automato|drone|android/],['mask',/mascara|mascarado|cultista|cultist|ocultista|ocultist|assassino|ninja/],['elemental',/elemental|fogo|fire|lava|chama/],['blood',/sangue|blood|bestial|escarlate/],['energy',/energia|energy|eletric|raio|lightning|anomalia/],['human',/humano|human|bandido|guarda|soldado|npcs?\b|pnjs?\b/]
];
export function defaultThreatIcon(data={},system='',force=false){
 if(!force&&(!data.type||data.type==='pc'))return '';
 const art=threatArtwork(data,system);if(art)return art;
 const name=fold(data.bio?.nome||data.nome||data.name||'');
 const category=fold([data.elemento,data.categoria,data.grupo,data.especie,data.tipo,data.ancestralidade,data.bio?.ancestralidade].filter(Boolean).join(' '));
 const choose=t=>rules.find(([key,re])=>valid.has(key)&&re.test(t))?.[0];
 const key=choose(name)||choose(category)||(data.type==='pnj'||data.type==='npc'?'human':system==='ordemParanormal'||data.system==='ordemParanormal'?'demon':'beast');
 return threatAsset(key)||threatAsset('beast');
}
