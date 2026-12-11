// Original PJLite illustrations, deliberately not official book art. Pure display-only classification.
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const itemRules=[
 ['potion',/pocao|elixir|ether|eter|frasco|tonico|antidoto|cicatrizante|remedio|medicamento|medkit|stim|drug|medicine|poison|veneno/],
 ['scroll',/pergaminho|scroll/],['book',/grimorio|livro|manual|tomo|spellbook/],
 ['ring',/anel|ring|amuleto|colar|pingente|joia|acessorio magico/],
 ['shield',/escudo|shield/],['armor',/armadura|armor|armour|cota de malha|peitoral|colete|couraca|kevlar/],
 ['helmet',/elmo|capacete|helmet/],['boot',/bota|sapato|boot/],
 ['bow',/balestra|besta\b|arco\b|crossbow|longbow|shortbow/],
 ['ammo',/municao|ammunition|balas\b|cartucho|flechas\b|projeteis|ammo/],
 ['gun',/pistola|pistol|revolver|revólver|arma de fogo|handgun/],
 ['rifle',/rifle|espingarda|shotgun|fuzil|metralhadora|carabina|submetralhadora/],
 ['bomb',/granada|grenade|explosiv|dinamite|bomb/],
 ['axe',/machado|machadinha|acha\b|axe/],
 ['hammer',/martelo|marreta|maca\b|mangual|hammer|mace/],
 ['spear',/lanca\b|alabarda|tridente|pique\b|spear/],
 ['blade',/espada|sword|adaga|faca|punhal|katana|sabre|florete|cimitarra|rapier|dagger|knife/],
 ['staff',/cajado|varinha|bastao|foco arcano|staff|wand|orbe/],
 ['pack',/mochila|sacola|bolsa|saco\b|backpack|bag/],
 ['lantern',/lanterna|lamparina|tocha|torch|lantern|flashlight/],
 ['rope',/corda|corrente|rope|chain/],
 ['food',/racao|alimento|comida|agua\b|canteen|ration|food/],
 ['horse',/cavalo|montaria|mula\b|burro\b|alpaca|horse/],
 ['medical',/medic|cura\b|bandagem|curativo|first aid/],
 ['chip',/chip|programa|program|netrunner|cyberdeck|software|neural|dados digitais/],
 ['camera',/camera|binoculo|oculos|visor|sensor|scanner/],
 ['radio',/radio|comunicador|telefone|celular|agent\b/],
 ['tool',/ferramenta|kit\b|tool|gazua|chave|p[aá] de cabra/],
 ['coin',/moeda|tesouro|ouro|coin|gema|cristal|reliquia/],
 ['cloth',/roupa|manto|capa|vestimenta|cloak|cloth/]
];
const schoolRules=[
 ['abjuration',/abjur/],['divination',/adivinh|divinat/],['conjuration',/conjur/],['enchantment',/encant|enchant/],['evocation',/evoc/],['illusion',/ilus|illus/],['necromancy',/necrom/],['transmutation',/transmut/]
];
const spellRules=[
 ['heal',/\bcurar\b|cura\b|restauracao|heal|reviver|revivify|ressurreicao/],
 ['fire',/fogo|chama|flama|ignis|fire|inferno|incendio/],
 ['ice',/gelo|geada|congel|frio|ice\b|glacies|frost/],
 ['lightning',/raio\b|trovao|relampago|eletric|lightning|fulgur|thunder/],
 ['light',/\blux\b|luz\b|radiante|radiant|light\b/],
 ['dark',/trevas|escuridao|sombra|umbra|dark|shadow/],
 ['wind',/vento|vendaval|ar\b|aer\b|wind/],
 ['earth',/terra\b|pedra|rocha|terremoto|earth/],
 ['water',/agua|onda\b|mar\b|water/],
 ['poison',/veneno|toxic|poison/],
 ['shield',/escudo|barreira|protecao|shield|prote[ct]/],
 ['time',/tempo\b|temporal|celeridade|lentidao|time/]
];
const find=(rules,text)=>rules.find(([,re])=>re.test(text))?.[0];
export const RPG_THEMES={
 dnd5e:{bg:'#29232a',fg:'#ecd7ab',edge:'#a88a5c',style:'medieval'},
 fabulaUltima:{bg:'#173c4c',fg:'#b5f2dd',edge:'#63c0c3',style:'jrpg'},
 skyfall:{bg:'#211e3a',fg:'#e4d3ff',edge:'#a88bd7',style:'arcane'},
 cyberpunkRed:{bg:'#111e27',fg:'#77f7e5',edge:'#3fa7a5',style:'cyber'},
 somDasSeis:{bg:'#392b21',fg:'#f2d6a1',edge:'#b68c57',style:'western'}
};
const colors={fire:'#ffae69',ice:'#a0eaff',lightning:'#f4d76c',heal:'#9de7a9',light:'#fff3ae',dark:'#c6a3ee',earth:'#e8bd88',wind:'#b5e9c1',water:'#7bcde9',poison:'#b6e18a',abjuration:'#9bdcf1',divination:'#d9c6ff',conjuration:'#b3e4bc',enchantment:'#f2aacb',evocation:'#ffbf85',illusion:'#c6b0ee',necromancy:'#b9d8af',transmutation:'#f4d189'};
const rarityColors={comum:'#9ca3af',incomum:'#6bbd82',raro:'#69a8ef','muito raro':'#bd92ec',lendario:'#e9bd62',artefato:'#ef9d70'};
export function rpgIconInfo(system,entry={},kind='item'){
 system=system==='fabula'?'fabulaUltima':system==='somdas6'?'somDasSeis':system;
 const theme=RPG_THEMES[system]||RPG_THEMES.dnd5e;
 const name=norm(entry.nome||entry.name),type=norm(entry.tipoOriginal||entry.tipo||entry.category||entry.categoria||entry.slot||entry.dest),group=norm(entry.grupo||entry.descritores),school=norm(entry.escola||entry.school),discipline=norm(entry.disciplina||entry.classe),layer=norm(entry.camada);
 let glyph,detail,mark='';
 if(kind==='spell'){
  if(system==='dnd5e'){glyph=find(schoolRules,school)||find(spellRules,name)||'arcane';detail=entry.escola||entry.school||'Magia';}
  else if(system==='skyfall'){glyph=find(spellRules,name)||(/ofensivo/.test(group)?'burst':/controle/.test(group)?'control':/utilitario/.test(group)?'utility':'arcane');detail=[entry.camada,entry.grupo||entry.descritores].filter(Boolean).join(' • ')||'Magia';mark=({'truque':'T','superficial':'S','rasa':'R','profunda':'P'})[layer]||'';}
  else{glyph=find(spellRules,name)||(/espiritual/.test(discipline)?'heal':/entrop/.test(discipline)?'time':/quimer/.test(discipline)?'beast':/elemental/.test(discipline)?'arcane':'arcane');detail=entry.disciplina||'Feitiço';}
 }else if(kind==='power'){glyph=type==='maldicao'?'dark':type==='legado'?'crest':type==='heroico'?'star':type==='classe'?'book':'burst';detail=entry.tipo||'Poder / habilidade';}
 else {glyph=find(itemRules,name)||find(itemRules,type)||(/arma|weapon/.test(type)?'blade':/consum/.test(type)?'potion':/armor|armadura/.test(type)?'armor':/munic/.test(type)?'ammo':/program/.test(type)?'chip':/equip|gear/.test(type)?'pack':'utility');detail=entry.tipoOriginal||entry.tipo||entry.categoria||entry.category||'Equipamento';}
 const rarity=system==='dnd5e'&&kind==='item'?norm(entry.raridade):'';
 return {...theme,glyph,detail,mark,fg:colors[glyph]&&kind==='spell'?colors[glyph]:theme.fg,edge:rarityColors[rarity]||theme.edge,rarity:entry.raridade||''};
}
