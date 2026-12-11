// Índice de consulta a partir dos três PDFs fornecidos. Páginas impressas, não posição do arquivo.
export const BOOKS=[
  {
    "id": "sah",
    "title": "Sobrevivendo ao Horror",
    "ref": "Livro, capítulo 4",
    "url": "https://drive.google.com/file/d/1CXTBOfII8buhmQ84HOZQr8nN9VrU-AT9/view"
  },
  {
    "id": "casos",
    "title": "Casos Paranormais",
    "ref": "Missões 1–4",
    "url": "https://drive.google.com/file/d/1meT0XArUcDgXj3PGJijBdpE_PnSLiVLG/view"
  },
  {
    "id": "vendeta",
    "title": "Vendeta Oculta — volume 1",
    "ref": "Série, NEX 0% a 35%",
    "url": "https://drive.google.com/file/d/1C3it0-Q0fr2zavqObhQCKs5mfAgMIaIS/view"
  }
];
export const MISSIONS=[
  {
    "id": "sah-compras",
    "book": "sah",
    "title": "Noite de Compras",
    "min": 0,
    "max": 0,
    "nex": "Sobreviventes • 1º estágio",
    "page": 168,
    "summary": "Uma ida ao shopping se transforma em uma luta pela sobrevivência.",
    "sections": [
      [
        "Regras da missão",
        169
      ],
      [
        "Prólogo",
        170
      ],
      [
        "Presos no shopping",
        171
      ],
      [
        "Blecaute",
        172
      ],
      [
        "Exploração",
        174
      ],
      [
        "Átrio norte",
        174
      ],
      [
        "Praça central",
        179
      ],
      [
        "Setor operacional",
        183
      ],
      [
        "Piso superior — ala norte",
        184
      ],
      [
        "Piso superior — ala sul",
        185
      ],
      [
        "Setor administrativo",
        186
      ],
      [
        "Subsolo e fuga pelo estacionamento",
        188
      ],
      [
        "Combate final",
        190
      ],
      [
        "Epílogo",
        191
      ]
    ],
    "materials": "Consulte a missão e as regras de determinação (104), medo (87), perseguição (90) e furtividade (92)."
  },
  {
    "id": "sah-terminal",
    "book": "sah",
    "title": "O Terminal do Fim",
    "min": 55,
    "max": 65,
    "nex": "NEX 55–65% • níveis 11–13",
    "page": 194,
    "summary": "Agentes investigam manifestações em uma linha de metrô interditada.",
    "sections": [
      [
        "Histórico e preparação",
        195
      ],
      [
        "Prólogo",
        196
      ],
      [
        "Na Linha Magenta",
        198
      ],
      [
        "Viagem entre estações",
        198
      ],
      [
        "Estação 1 — Chácara Tomas Belmont",
        201
      ],
      [
        "Estação 2 — Jardim das Dores",
        204
      ],
      [
        "Estação 3 — Savana",
        208
      ],
      [
        "Estação 4 — Parque Bernardes",
        212
      ],
      [
        "Epílogo",
        216
      ],
      [
        "Enigma de Medo",
        217
      ]
    ],
    "materials": "Ficha de Investigação, mapa da linha e materiais da missão: consulte o capítulo a partir da p. 194."
  },
  {
    "id": "cp-maos",
    "book": "casos",
    "title": "As Mãos que nos Acolhem",
    "min": 5,
    "max": 5,
    "nex": "NEX 5%",
    "page": 8,
    "pdfPage": 10,
    "summary": "Recrutas investigam desaparecimentos em Tronco do Oeste.",
    "sections": [
      [
        "Prólogo",
        9
      ],
      [
        "Tronco do Oeste",
        11
      ],
      [
        "A pediatra",
        12
      ],
      [
        "Revolta parental",
        14
      ],
      [
        "O paciente zero",
        15
      ],
      [
        "Sozinho no escuro",
        18
      ],
      [
        "Amor profano",
        19
      ],
      [
        "O dilema",
        19
      ],
      [
        "A fábrica",
        20
      ],
      [
        "Epílogo",
        22
      ]
    ],
    "materials": "NPCs p. 23; pistas e documentos pp. 24–27.",
    "handouts": 24
  },
  {
    "id": "cp-carga",
    "book": "casos",
    "title": "Carga Mortal",
    "min": 10,
    "max": 10,
    "nex": "NEX 10%",
    "page": 28,
    "pdfPage": 30,
    "summary": "Uma nova operação leva os agentes a investigar uma carga e seus desdobramentos.",
    "sections": [
      [
        "Prólogo",
        29
      ],
      [
        "O terminal",
        29
      ],
      [
        "Armazém 88",
        31
      ],
      [
        "Crime hediondo",
        31
      ],
      [
        "Frente a frente com a morte",
        33
      ],
      [
        "Velocidade máxima",
        33
      ],
      [
        "A trama se complica",
        35
      ],
      [
        "Sob a lua cheia",
        36
      ],
      [
        "O culto",
        37
      ],
      [
        "Noite eterna",
        39
      ],
      [
        "Finalizando a missão",
        42
      ]
    ],
    "materials": "NPCs p. 43; consulte os documentos e cenas no capítulo."
  },
  {
    "id": "cp-espinhos",
    "book": "casos",
    "title": "Os Espinhos da Aurora Escarlate",
    "min": 20,
    "max": 20,
    "nex": "NEX 20%",
    "page": 44,
    "pdfPage": 46,
    "summary": "Uma investigação leva os agentes à Cidade das Flores.",
    "sections": [
      [
        "Prólogo",
        45
      ],
      [
        "Cidade das Flores",
        45
      ],
      [
        "A praça",
        47
      ],
      [
        "Os zumbis de Sangue",
        48
      ],
      [
        "A delegacia de polícia",
        51
      ],
      [
        "A biblioteca",
        54
      ],
      [
        "O necrotério",
        58
      ],
      [
        "O velho Geraldo",
        60
      ],
      [
        "Delegacia, mais uma vez",
        62
      ],
      [
        "O cerco",
        63
      ],
      [
        "Combate contra cultistas",
        67
      ],
      [
        "Confronto final",
        67
      ],
      [
        "Fim da missão",
        68
      ]
    ],
    "materials": "NPCs e pistas/documentos pp. 71–75.",
    "handouts": 71
  },
  {
    "id": "cp-luz",
    "book": "casos",
    "title": "(Não) Siga a Luz",
    "min": 30,
    "max": 30,
    "nex": "NEX 30%",
    "page": 76,
    "pdfPage": 78,
    "summary": "Uma missão de horror e investigação em ambiente hospitalar.",
    "sections": [
      [
        "Prólogo",
        77
      ],
      [
        "Hospital",
        78
      ],
      [
        "Sala de recuperação",
        79
      ],
      [
        "Cuidados intensivos",
        81
      ],
      [
        "Centro cirúrgico",
        82
      ],
      [
        "Laboratório secreto",
        83
      ],
      [
        "Salas de atendimento",
        84
      ],
      [
        "Espaço de convivência",
        84
      ],
      [
        "Farmácia",
        85
      ],
      [
        "Raio-X",
        86
      ],
      [
        "Vigilância",
        87
      ],
      [
        "Combate contra o ciborgue",
        89
      ],
      [
        "Escapando",
        89
      ]
    ],
    "materials": "Pistas e documentos p. 91; mapa do hospital p. 92; equipamento p. 93.",
    "handouts": 91
  },
  {
    "id": "vo-fumaca",
    "book": "vendeta",
    "title": "Fumaça Púrpura",
    "min": 0,
    "max": 0,
    "nex": "NEX 0% → 5%",
    "page": 14,
    "summary": "Prólogo da série Vendeta Oculta, para personagens antes de ingressar na Ordem.",
    "sections": [
      [
        "Histórico e resumo",
        15
      ],
      [
        "Prólogo",
        16
      ],
      [
        "Cenas",
        19
      ],
      [
        "Epílogo",
        29
      ],
      [
        "NPCs e criaturas",
        30
      ]
    ],
    "materials": "Handouts pp. 32–33.",
    "handouts": 32
  },
  {
    "id": "vo-mar",
    "book": "vendeta",
    "title": "A Canção do Mar",
    "min": 5,
    "max": 5,
    "nex": "NEX 5% → 15%",
    "page": 34,
    "summary": "Primeira missão completa da série, destinada a agentes iniciantes.",
    "sections": [
      [
        "Resumo e histórico",
        35
      ],
      [
        "Prólogo",
        37
      ],
      [
        "A chegada",
        38
      ],
      [
        "Segredos na praia",
        47
      ],
      [
        "Epílogo",
        57
      ],
      [
        "NPCs e criaturas",
        58
      ]
    ],
    "materials": "Handouts pp. 63–65.",
    "handouts": 63
  },
  {
    "id": "vo-disturbio",
    "book": "vendeta",
    "title": "Distúrbio Selvagem",
    "min": 15,
    "max": 15,
    "nex": "NEX 15% → 25%",
    "page": 66,
    "summary": "O segundo caso da série leva os agentes à Capital das Araras.",
    "sections": [
      [
        "Resumo",
        67
      ],
      [
        "Prólogo",
        68
      ],
      [
        "Capital das Araras",
        69
      ],
      [
        "Hospital Carandá",
        72
      ],
      [
        "Bioparque Pantanal",
        78
      ],
      [
        "CRAS",
        84
      ],
      [
        "Parque do Prosa",
        90
      ],
      [
        "O ritual",
        99
      ],
      [
        "Epílogo",
        108
      ],
      [
        "NPCs e criaturas",
        110
      ]
    ],
    "materials": "Handouts pp. 115–117.",
    "handouts": 115
  },
  {
    "id": "vo-coracao",
    "book": "vendeta",
    "title": "Coração da Insanidade",
    "min": 25,
    "max": 25,
    "nex": "NEX 25% → 35%",
    "page": 118,
    "summary": "A última missão do primeiro volume reúne agentes veteranos para concluir a série.",
    "sections": [
      [
        "Resumo e histórico",
        119
      ],
      [
        "Prólogo",
        121
      ],
      [
        "Coração da Serra",
        122
      ],
      [
        "Coração das Chagas",
        131
      ],
      [
        "Epílogo",
        138
      ],
      [
        "NPCs e criaturas",
        139
      ]
    ],
    "materials": "Handouts p. 141; continuação p. 142.",
    "handouts": 141
  }
];
export const FORMS=[{title:'Ficha de Investigação',detail:'Casos Paranormais, p. 94 • PDF editável do acervo',url:'https://drive.google.com/file/d/1xg5cXJ6Fq2jvYuYHVksLUpTwxbXypP_m/view'},{title:'Ficha de Série',detail:'Sobrevivendo ao Horror, p. 224 • original para impressão',url:'https://drive.google.com/file/d/1kFQwPS4oT13pMmXrHIyjn5lLmRJ0b3P9/view'}];
export const OPTIONAL_RULES=[['Livro Básico','Personagens de NEX 0%','171'],['Livro Básico','Personagens de Idade Variada','172'],['Livro Básico','Contagem de Munição','174'],['Livro Básico','Lesões','174'],['Livro Básico','Inspiração Resoluta','174'],['Livro Básico','Loucura Não Letal','175'],['Sobrevivendo ao Horror','NEX & Experiência','98'],['Sobrevivendo ao Horror','Jogando sem Sanidade','104'],['Sobrevivendo ao Horror','Ferimentos Debilitantes','105'],['Sobrevivendo ao Horror','Jogando sem Mapa','106'],['Sobrevivendo ao Horror','Evolução por Patentes','108'],['Sobrevivendo ao Horror','Os Limites da Compreensão Humana','113'],['Sobrevivendo ao Horror','Conjuração Complexa','114'],['Sobrevivendo ao Horror','Conjurando Rituais Desconhecidos','117'],['Sobrevivendo ao Horror','Combate Narrativo','119']];
export const cleanText=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export const filteredMissions=(book='all',nex='',q='')=>MISSIONS.filter(m=>(book==='all'||m.book===book)&&(nex===''||(Number(nex)>=m.min&&Number(nex)<=m.max))&&cleanText(m.title+' '+m.summary).includes(cleanText(q))).sort((a,b)=>a.min-b.min);
export const blankInvestigation=()=>({caso:'',resumo:'',objetivo:'',perguntas:'',pistas:''});
export const blankSession=()=>({titulo:'',data:'',numero:'1',presentes:'',resumo:'',objetivos:'',acontecimentos:'',pendencias:'',proxima:''});
export const blankSeries=()=>({nome:'',sinopse:'',mestre:'',jogadores:'',regras:[]});
export const emptyCase=()=>({missionId:'',investigation:blankInvestigation(),session:blankSession(),series:blankSeries(),scenes:[],cards:[],notes:'',round:1,archives:[],releasedDocs:[]});
export const cardPayload=c=>[c.kind+' • '+c.title,c.publicText,c.url].filter(Boolean).join('\n');
export const MESSAGE_PREFIX='[PJLite • Central OP] ';
export const allowedHttps=s=>{try{return new URL(s).protocol==='https:'}catch{return false}};
export const releasedMessages=messages=>messages.filter(m=>String(m.body||'').startsWith(MESSAGE_PREFIX));
