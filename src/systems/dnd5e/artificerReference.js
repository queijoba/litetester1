// Referências resumidas do PDF fornecido pelo usuário, Eberron (classe legada 5e).
// Numeração do arquivo PDF (não paginação impressa). Não aplica efeitos automaticamente.
export const ARTIFICER_SOURCE='Eberron · Artífice (5e legado)';
export const ARTIFICER_URL='https://drive.google.com/file/d/1i_Mg5eJLfCOUUkK4d5fnCsf1NKwKKnFr/view';
export const ARTIFICER_GUIDE_URL='https://drive.google.com/file/d/1InsBYV4JKhYsQLBQSdT7WcNexfUIP6co/view';
export const ARTIFICER_CLASS={id:'artifice',label:'Artífice',icon:'⚙',edition:'5e legado',fonte:ARTIFICER_SOURCE,paginaLivro:'PDF pp. 1–6',summary:'Inventor arcano de Eberron. INT, dado de vida d8; conjura com ferramentas e cria protótipos mágicos. Classe legada 5e: confirme sua compatibilidade com as regras 2024 e o mestre.',subclassLabel:'Especialidade',subclasses:['Alquimista','Artilheiro','Ferreiro de Batalha'],fields:[{key:'infusoesConhecidas',label:'Infusões conhecidas',type:'tracker'},{key:'itensInfundidos',label:'Itens infundidos',type:'tracker'},{key:'lampejoGenio',label:'Lampejo de Gênio',type:'tracker'},{key:'itemArmazenaMagia',label:'Item de armazenar magia',type:'tracker'},{key:'sintonia',label:'Itens em sintonia',type:'tracker'},{key:'especialidade',label:'Recursos de especialidade',type:'tracker'},{key:'ferramentas',label:'Ferramentas e projetos',type:'text'}]};
const feature=(nome,nivelMinimo,page,desc,subclasse,categoria)=>({nome,classId:'artifice',classe:'Artífice',tipo:'classe',origem:subclasse?'subclasse':'classe',...(subclasse?{subclasse}:{}),...(categoria?{categoria}:{}),nivelMinimo,desc,resumoPt:desc,fonte:ARTIFICER_SOURCE,paginaLivro:'PDF p. '+page,sourceUrl:ARTIFICER_URL,edition:'5e legado',catalogId:'eberron-artifice:'+nome+':'+(subclasse||categoria||'')});
export const ARTIFICER_PROFILES=[
 {classId:'artifice',subclasse:'Alquimista',fonte:ARTIFICER_SOURCE,paginaLivro:'PDF pp. 6–7',resumoPt:'Produz elixires e melhora magias de cura e dano químico.'},
 {classId:'artifice',subclasse:'Artilheiro',fonte:ARTIFICER_SOURCE,paginaLivro:'PDF pp. 7–8',resumoPt:'Canhão mágico, foco arcano ofensivo e defesa de aliados.'},
 {classId:'artifice',subclasse:'Ferreiro de Batalha',fonte:ARTIFICER_SOURCE,paginaLivro:'PDF pp. 8–10',resumoPt:'Combate com armas mágicas e companheiro construto.'}
];
export const ARTIFICER_FEATURES=[
 feature('Gambiarra Mágica',1,2,'Imbui objetos diminutos com pequenos efeitos sensoriais. Controle a quantidade pelo modificador de INT (mín. 1).'),
 feature('Conjuração (Artífice)',1,3,'Conjurador de INT com foco de ferramentas. CD 8 + proficiência + INT; ataque mágico = proficiência + INT. Prepara INT + metade do nível arredondada para baixo (mín. 1); começa com 2 truques.'),
 feature('Infundir Item',2,5,'Aprende 4 infusões e pode manter 2 objetos infundidos inicialmente. Revise limites ao subir de nível; aplicação e retirada manuais.'),
 feature('Ferramenta Certa para o Trabalho',3,5,'Cria temporariamente um conjunto de ferramentas de artesão com uma hora de trabalho.'),
 feature('Especialização em Ferramenta',6,5,'Dobra o bônus de proficiência nos testes com ferramentas em que possui proficiência.'),
 feature('Lampejo de Gênio',7,5,'Reação para somar INT a um teste de atributo ou resistência próprio ou de uma criatura a 9 m. Usos = INT (mín. 1), recuperados no descanso longo.'),
 feature('Adepto em Item Mágico',10,6,'Até 4 itens sintonizados; fabricação comum/incomum com um quarto do tempo e metade do custo, conforme esta edição.'),
 feature('Item de Armazenar Magia',11,6,'Ao fim do descanso longo, armazena magia de 1º/2º círculo compatível com a regra. Usos = dobro de INT (mín. 2).'),
 feature('Erudito em Item Mágico',14,6,'Até 5 itens sintonizados; ignora determinados requisitos de uso e sintonia.'),
 feature('Mestre em Item Mágico',18,6,'Até 6 itens sintonizados.'),
 feature('Alma de Artífice',20,6,'Bônus de resistência por item sintonizado; pode encerrar infusão para resistir à queda a zero PV em certas condições.'),
 feature('Proficiência de Ferramentas e Elixir Experimental',3,6,'Suprimentos alquímicos e elixires após descanso longo (1; depois 2 no nível 6 e 3 no 15). Elixires adicionais podem usar espaços de magia.','Alquimista'),
 feature('Sábio Alquímico',5,7,'INT melhora uma jogada de cura ou dano elegível quando usa os suprimentos como foco.','Alquimista'),
 feature('Reagentes Restauradores',9,7,'Elixires passam a conceder PV temporários; usos de restauração menor com INT como limite.','Alquimista'),
 feature('Mestre Químico',15,7,'Proteções contra ácido, veneno e a condição envenenado; acesso limitado a cura e restauração maior.','Alquimista'),
 feature('Canhão Místico',3,8,'Ferramentas de entalhador; conjura um canhão com efeito de fogo, energia ou defesa temporária. Use a ficha de referência para alcance e PV.','Artilheiro'),
 feature('Arma de Fogo Arcana',5,8,'Transforma um foco apropriado em condutor arcano; soma 1d8 em uma jogada de dano da magia canalizada.','Artilheiro'),
 feature('Canhão Explosivo',9,8,'Melhora dano do canhão e permite sua detonação como ação.','Artilheiro'),
 feature('Posição Fortificada',15,8,'Cobertura perto do canhão e capacidade de manter dois canhões com ativação conjunta.','Artilheiro'),
 feature('Pronto para a Batalha e Defensor de Aço',3,9,'Proficiência de ferreiro e armas marciais; INT para armas mágicas e acesso a companheiro construto. Consulte bloco na p. 10 do PDF.','Ferreiro de Batalha'),
 feature('Ataque Adicional',5,9,'Duas jogadas de ataque ao usar a ação Atacar.','Ferreiro de Batalha'),
 feature('Choque Arcano',9,9,'Ao acertar com arma mágica ou defensor, pode causar dano adicional ou curar. Usos = INT (mín. 1) por descanso longo.','Ferreiro de Batalha'),
 feature('Defensor Melhorado',15,10,'Aumenta a proteção e capacidade ofensiva do defensor; Choque Arcano passa a 4d6.','Ferreiro de Batalha'),
 ...[
 ['Botas do Caminho Sinuoso',6,10,'Teleporte curto para posição já ocupada no turno; sintonia.'],
 ['Foco Arcano Melhorado',2,10,'Bônus de ataques mágicos; melhora no nível 10.'],
 ['Defesa Melhorada',2,10,'Bônus de CA em armadura ou escudo; melhora no nível 10.'],
 ['Arma Melhorada',2,10,'Bônus no ataque e dano; melhora no nível 10.'],
 ['Servo Homúnculo',6,10,'Cria companheiro a partir de gema ou estilha de dragão; consulte bloco do PDF.'],
 ['Arma Radiante',6,11,'Arma aprimorada com luz e cargas defensivas.'],
 ['Tiro Repetitivo',2,11,'Infusão de arma à distância que pode produzir munição e facilita disparos.'],
 ['Replicar Item Mágico',2,11,'Escolha o item nas tabelas por nível das páginas 11–12.'],
 ['Escudo de Repulsão',6,12,'Escudo aprimorado com cargas para afastar atacante.'],
 ['Armadura Resistente',6,12,'Armadura sintonizada com resistência a tipo de dano escolhido.'],
 ['Arma do Retorno',2,12,'Arma de arremesso aprimorada que retorna após arremesso.']
 ].map(([n,l,p,d])=>feature(n,l,p,d,undefined,'Infusão'))
];
export const ARTIFICER_SLOTS=['2','2','3','3','4 / 2','4 / 2','4 / 3','4 / 3','4 / 3 / 2','4 / 3 / 2','4 / 3 / 3','4 / 3 / 3','4 / 3 / 3 / 1','4 / 3 / 3 / 1','4 / 3 / 3 / 2','4 / 3 / 3 / 2','4 / 3 / 3 / 3 / 1','4 / 3 / 3 / 3 / 1','4 / 3 / 3 / 3 / 2','4 / 3 / 3 / 3 / 2'];
export function artificerLimits(level){const n=Math.max(1,Math.min(20,Math.floor(Number(level)||1)));return {known:n<2?0:n<6?4:n<10?6:n<14?8:n<18?10:12,active:n<2?0:n<6?2:n<10?3:n<14?4:n<18?5:6,cantrips:n<10?2:n<14?3:4,attuned:n<10?3:n<14?4:n<18?5:6,slots:ARTIFICER_SLOTS[n-1]}}
// Restrict the optional legacy spell filter to overlapping SRD spells; no extra copied descriptions.
const common=['Acid Splash','Dancing Lights','Fire Bolt','Guidance','Light','Mage Hand','Mending','Message','Poison Spray','Prestidigitation','Ray of Frost','Resistance','Shocking Grasp','Spare the Dying','Thorn Whip','Alarm','Cure Wounds','Detect Magic','Disguise Self','Expeditious Retreat','Faerie Fire','False Life','Feather Fall','Grease','Identify','Jump','Longstrider','Purify Food and Drink','Sanctuary','Aid','Alter Self','Arcane Lock','Blur','Continual Flame','Darkvision','Enhance Ability','Enlarge/Reduce','Heat Metal','Invisibility','Lesser Restoration','Levitate','Magic Mouth','Magic Weapon','Protection from Poison','Rope Trick','See Invisibility','Spider Climb','Web','Blink','Create Food and Water','Dispel Magic','Elemental Weapon','Fly','Glyph of Warding','Haste','Protection from Energy','Revivify','Water Breathing','Water Walk','Arcane Eye','Fabricate','Freedom of Movement','Secret Chest','Faithful Hound','Private Sanctum','Resilient Sphere','Stone Shape','Stoneskin','Animate Objects','Arcane Hand','Creation','Greater Restoration','Wall of Stone'];
const spellKey=s=>String(s||'').toLowerCase().replace(/[^a-z]/g,'');const allowed=new Set(common.map(spellKey));
export const artificerSpellAllowed=entry=>allowed.has(spellKey(entry.nomeOriginal));
