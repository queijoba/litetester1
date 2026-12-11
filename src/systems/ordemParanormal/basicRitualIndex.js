// Dados mecânicos e resumos de consulta próprios do PJLite; fonte e página conferidas no PDF.
export default [
  {
    "id": "op-basic-ritual-0",
    "nome": "Amaldiçoar Arma",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Variável",
    "elementosPossiveis": [
      "Conhecimento",
      "Energia",
      "Morte",
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "124",
    "desc": "Escolha um dos quatro elementos ao aprender. Arma ou munição recebe +1d6 de dano do elemento.\nDiscente (+2 PE): +2d6; requer 2º círculo.\nVerdadeiro (+5 PE): +4d6; requer 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 arma corpo a corpo ou pacote de munição",
    "efeitoNormal": "Escolha um dos quatro elementos ao aprender. Arma ou munição recebe +1d6 de dano do elemento.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "+2d6; requer 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "+4d6; requer 3º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-1",
    "nome": "Compreensão Paranormal",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "126",
    "desc": "Entende idiomas humanos em objetos e registros, comunica-se com pessoa ou identifica emoções básicas de animais. Não decifra sigilos. Alvo involuntário pode resistir.\nDiscente (+2 PE): Alcance curto, alvos escolhidos; 2º círculo.\nVerdadeiro (+5 PE): Pessoal; fala, entende e escreve idiomas humanos; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Vontade anula (veja texto)",
    "mecanicaRevisada": true,
    "area": "1 ser ou objeto",
    "efeitoNormal": "Entende idiomas humanos em objetos e registros, comunica-se com pessoa ou identifica emoções básicas de animais. Não decifra sigilos. Alvo involuntário pode resistir.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Alcance curto, alvos escolhidos; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Pessoal; fala, entende e escreve idiomas humanos; 3º círculo."
      }
    ]
  },
  {
    "id": "op-basic-ritual-2",
    "nome": "Enfeitiçar",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "131",
    "desc": "Torna prestativo, +10 Diplomacia com alvo; não controla mente. Hostis/em combate +5 resistência; hostilidade do grupo dissipa.\nDiscente (+2 PE): Sugestão aceitável ao alvo, termina ao concluir; 2º círculo.\nVerdadeiro (+5 PE): Todos alvos no alcance; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Torna prestativo, +10 Diplomacia com alvo; não controla mente. Hostis/em combate +5 resistência; hostilidade do grupo dissipa.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Sugestão aceitável ao alvo, termina ao concluir; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Todos alvos no alcance; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-3",
    "nome": "Perturbação",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "137",
    "desc": "Ordem audível: fugir, largar objetos, ficar pasmo, sentar ou aproximar-se; cumpre no turno do alvo se falhar Vontade.\nDiscente (+2 PE): 1 ser; adiciona Sofra (3d8 Conhecimento e abalado 1 rodada).\nVerdadeiro (+5 PE): Até 5 seres ou ordem de atacar alvo escolhido no alcance médio; 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "1 rodada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Ordem audível: fugir, largar objetos, ficar pasmo, sentar ou aproximar-se; cumpre no turno do alvo se falhar Vontade.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "1 ser; adiciona Sofra (3d8 Conhecimento e abalado 1 rodada)."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Até 5 seres ou ordem de atacar alvo escolhido no alcance médio; 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-4",
    "nome": "Ouvir os Sussurros",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "137",
    "desc": "Pergunta sim/não sobre evento na cena; mestre rola 1d6 secreto, 1 dá não falso/indistinguível, 2–6 resposta. Repetição mantém resposta.\nDiscente (+2 PE): Execução 1 min, evento até 1 dia; resposta/pista, 1 no d6 sem resposta; 2º círculo.\nVerdadeiro (+5 PE): 10 min, 5 rodadas, pergunta sim/não/ninguém sabe por rodada; 1 no d6 = ninguém sabe; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "completa",
    "alcance": "pessoal",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Pergunta sim/não sobre evento na cena; mestre rola 1d6 secreto, 1 dá não falso/indistinguível, 2–6 resposta. Repetição mantém resposta.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Execução 1 min, evento até 1 dia; resposta/pista, 1 no d6 sem resposta; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "10 min, 5 rodadas, pergunta sim/não/ninguém sabe por rodada; 1 no d6 = ninguém sabe; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-5",
    "nome": "Tecer Ilusão",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "140",
    "desc": "Imagem ou som simples, até 4 cubos de 1,5m, intangível; desaparece fora do alcance.\nDiscente (+2 PE): 8 cubos, sustentada, combina sentidos e sons complexos; Vontade para atravessar ilusão tátil, ação livre altera efeito, persiste 1 rodada após parar. 2º círculo.\nVerdadeiro (+5 PE): Perigo ilusório causa 6d6 Conhecimento em falha Vontade na conjuração e início de turnos do conjurador; dois sucessos seguidos encerram; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "ilusão que se estende a até 4 cubos de 1,5m",
    "resistencia": "Vontade desacredita",
    "efeitoNormal": "Imagem ou som simples, até 4 cubos de 1,5m, intangível; desaparece fora do alcance.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "8 cubos, sustentada, combina sentidos e sons complexos; Vontade para atravessar ilusão tátil, ação livre altera efeito, persiste 1 rodada após parar. 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Perigo ilusório causa 6d6 Conhecimento em falha Vontade na conjuração e início de turnos do conjurador; dois sucessos seguidos encerram; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-6",
    "nome": "Terceiro Olho",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "141",
    "desc": "Vê auras paranormais em longo; elemento e força aproximada: círculos 1/VD≤80 fraca, 2–3/VD81–280 moderada, 4/VD≥281 forte. Movimento revela poderes/rituais e elementos de ser visível em médio.\nDiscente (+2 PE): 1 dia.\nVerdadeiro (+5 PE): Também vê invisíveis como formas translúcidas.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Vê auras paranormais em longo; elemento e força aproximada: círculos 1/VD≤80 fraca, 2–3/VD81–280 moderada, 4/VD≥281 forte. Movimento revela poderes/rituais e elementos de ser visível em médio.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "1 dia."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Também vê invisíveis como formas translúcidas."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-7",
    "nome": "Amaldiçoar Tecnologia",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "124",
    "desc": "Aplica uma modificação escolhida ao acessório ou arma de fogo.\nDiscente (+2 PE): Duas modificações; 2º círculo.\nVerdadeiro (+5 PE): Três modificações; 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 acessório ou arma de fogo",
    "efeitoNormal": "Aplica uma modificação escolhida ao acessório ou arma de fogo.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Duas modificações; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Três modificações; 3º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-8",
    "nome": "Coincidência Forçada",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "126",
    "desc": "+2 em testes de perícia.\nDiscente (+2 PE): Aliados escolhidos; 2º círculo.\nVerdadeiro (+5 PE): Aliados escolhidos, +5; 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 ser",
    "efeitoNormal": "+2 em testes de perícia.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Aliados escolhidos; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Aliados escolhidos, +5; 3º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-9",
    "nome": "Eletrocussão",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "131",
    "desc": "3d6 eletricidade e vulnerável por 1 rodada; sucesso metade e sem condição. Eletrônicos: dano dobrado e ignora resistência.\nDiscente (+2 PE): Linha 30m, 6d6 Energia em seres e objetos livres; 2º círculo.\nVerdadeiro (+5 PE): Alvos escolhidos, 8d6 Energia; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser ou objeto",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "3d6 eletricidade e vulnerável por 1 rodada; sucesso metade e sem condição. Eletrônicos: dano dobrado e ignora resistência.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Linha 30m, 6d6 Energia em seres e objetos livres; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Alvos escolhidos, 8d6 Energia; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-10",
    "nome": "Embaralhar",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "131",
    "desc": "3 duplicatas, +6 Defesa; cada ataque que erra remove cópia e -2 do bônus. Só funciona se atacante enxergar.\nDiscente (+2 PE): 5 cópias, +10 Defesa; 2º círculo.\nVerdadeiro (+5 PE): 8 cópias, +16 Defesa, quem destrói cópia fica ofuscado 1 rodada; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "3 duplicatas, +6 Defesa; cada ataque que erra remove cópia e -2 do bônus. Só funciona se atacante enxergar.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "5 cópias, +10 Defesa; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "8 cópias, +16 Defesa, quem destrói cópia fica ofuscado 1 rodada; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-11",
    "nome": "Luz",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "135",
    "desc": "Objeto ilumina raio 9m sem calor; guardar oculta luz; portador involuntário resiste.\nDiscente (+2 PE): 4 esferas, alcance longo, raio 6m cada; mover com ação livre/rodada; ofuscam seres em seu espaço e revelam silhueta. 2º círculo.\nVerdadeiro (+5 PE): Aliados +1d20 Vontade na área, inimigos ofuscados; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 objeto",
    "resistencia": "Vontade anula (veja texto)",
    "efeitoNormal": "Objeto ilumina raio 9m sem calor; guardar oculta luz; portador involuntário resiste.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "4 esferas, alcance longo, raio 6m cada; mover com ação livre/rodada; ofuscam seres em seu espaço e revelam silhueta. 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Aliados +1d20 Vontade na área, inimigos ofuscados; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-12",
    "nome": "Polarização Caótica",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "138",
    "desc": "Atrair objeto metálico até 2 espaços com movimento ou repelir, RD 5 contra balístico/corte/impacto/perfuração.\nDiscente (+2 PE): Instantâneo: até 10 objetos/10 espaços a até 3m entre si; impacto 1 ou 1d6 por espaço conforme dureza, Reflexos metade; seres podem resistir Vontade, colisão 1d6 por 3m.\nVerdadeiro (+5 PE): Alcance médio, instantâneo: move ser/objeto até 10 espaços em até 9m com movimento; Vontade anula.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Atrair objeto metálico até 2 espaços com movimento ou repelir, RD 5 contra balístico/corte/impacto/perfuração.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Instantâneo: até 10 objetos/10 espaços a até 3m entre si; impacto 1 ou 1d6 por espaço conforme dureza, Reflexos metade; seres podem resistir Vontade, colisão 1d6 por 3m."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Alcance médio, instantâneo: move ser/objeto até 10 espaços em até 9m com movimento; Vontade anula."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-13",
    "nome": "Cicatrização",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "126",
    "desc": "Cura 3d8+3 PV e envelhece o alvo em um ano.\nDiscente (+2 PE): 5d8+5 PV; 2º círculo.\nVerdadeiro (+9 PE): 7d8+7 PV a seres escolhidos em alcance curto; 4º círculo e afinidade com Morte.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 ser",
    "efeitoNormal": "Cura 3d8+3 PV e envelhece o alvo em um ano.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "5d8+5 PV; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 10,
        "efeito": "7d8+7 PV a seres escolhidos em alcance curto; 4º círculo e afinidade com Morte."
      }
    ]
  },
  {
    "id": "op-basic-ritual-14",
    "nome": "Consumir Manancial",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "127",
    "desc": "3d6 PV temporários até fim da cena.\nDiscente (+2 PE): 6d6 PV temporários; 2º círculo.\nVerdadeiro (+5 PE): Raio 6m centrado em você; 3d6 Morte aos seres vivos, Fortitude metade; PV temporários iguais ao dano total. 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "3d6 PV temporários até fim da cena.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "6d6 PV temporários; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Raio 6m centrado em você; 3d6 Morte aos seres vivos, Fortitude metade; PV temporários iguais ao dano total. 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-15",
    "nome": "Decadência",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "129",
    "desc": "2d8+2 Morte; Fortitude reduz à metade.\nDiscente (+2 PE): Ataque corpo a corpo como parte da conjuração, soma 3d8+3 Morte ao dano da arma se acertar, sem resistência do ritual.\nVerdadeiro (+5 PE): Explosão pessoal raio 6m, 8d8+8 Morte; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude reduz à metade",
    "efeitoNormal": "2d8+2 Morte; Fortitude reduz à metade.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Ataque corpo a corpo como parte da conjuração, soma 3d8+3 Morte ao dano da arma se acertar, sem resistência do ritual."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Explosão pessoal raio 6m, 8d8+8 Morte; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-16",
    "nome": "Definhar",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "129",
    "desc": "Fatigado; sucesso Fortitude deixa vulnerável.\nDiscente (+2 PE): Exausto; sucesso fatigado; 2º círculo.\nVerdadeiro (+5 PE): Como Discente, até 5 seres; 3º círculo e afinidade Morte.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Fatigado; sucesso Fortitude deixa vulnerável.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Exausto; sucesso fatigado; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Como Discente, até 5 seres; 3º círculo e afinidade Morte."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-17",
    "nome": "Espirais da Perdição",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "132",
    "desc": "Alvo perde 1d20 em ataques.\nDiscente (+2 PE): Perde 2d20; 2º círculo.\nVerdadeiro (+8 PE): Perde 2d20, seres escolhidos; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Alvo perde 1d20 em ataques.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Perde 2d20; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 8,
        "total": 9,
        "efeito": "Perde 2d20, seres escolhidos; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-18",
    "nome": "Nuvem de Cinzas",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "136",
    "desc": "Camuflagem leve até 1,5m, total a partir de 3m; vento forte dispersa em 4 rodadas, vendaval em 1; não funciona sob água.\nDiscente (+2 PE): Seres escolhidos enxergam através; 2º círculo.\nVerdadeiro (+5 PE): Deslocamento na nuvem 3m e -2 ataque; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "nuvem com 6m de raio e 6m de altura",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Camuflagem leve até 1,5m, total a partir de 3m; vento forte dispersa em 4 rodadas, vendaval em 1; não funciona sob água.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Seres escolhidos enxergam através; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Deslocamento na nuvem 3m e -2 ataque; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-19",
    "nome": "Arma Atroz",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "+2 em ataques com a arma e +1 na margem de ameaça.\nDiscente (+2 PE): Bônus de ataque +5; 2º círculo.\nVerdadeiro (+5 PE): +5 ataque, +2 margem de ameaça e multiplicador crítico; 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 arma corpo a corpo",
    "efeitoNormal": "+2 em ataques com a arma e +1 na margem de ameaça.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Bônus de ataque +5; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "+5 ataque, +2 margem de ameaça e multiplicador crítico; 3º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-20",
    "nome": "Armadura de Sangue",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "+5 Defesa; acumula com outros rituais, não com equipamento.\nDiscente (+5 PE): +10 Defesa e RD 5 contra balístico, corte, impacto e perfuração; 3º círculo.\nVerdadeiro (+9 PE): +15 Defesa e RD 10 contra esses danos; 4º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "você",
    "efeitoNormal": "+5 Defesa; acumula com outros rituais, não com equipamento.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 5,
        "total": 6,
        "efeito": "+10 Defesa e RD 5 contra balístico, corte, impacto e perfuração; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 10,
        "efeito": "+15 Defesa e RD 10 contra esses danos; 4º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-21",
    "nome": "Corpo Adaptado",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "128",
    "desc": "Protege de frio/calor extremos, permite respirar na água ou ar e evita sufocamento por fumaça.\nDiscente (+2 PE): Duração 1 dia.\nVerdadeiro (+5 PE): Alcance curto, pessoas ou animais escolhidos.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa ou animal",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Protege de frio/calor extremos, permite respirar na água ou ar e evita sufocamento por fumaça.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Duração 1 dia."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Alcance curto, pessoas ou animais escolhidos."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-22",
    "nome": "Distorcer Aparência",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "130",
    "desc": "Muda aparência, voz e características biométricas; +10 Enganação para disfarce, sem mudar estatísticas/habilidades.\nDiscente (+2 PE): Alcance curto, 1 ser; involuntário resiste Vontade.\nVerdadeiro (+5 PE): Como Discente, seres escolhidos; 3º círculo.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Vontade desacredita",
    "efeitoNormal": "Muda aparência, voz e características biométricas; +10 Enganação para disfarce, sem mudar estatísticas/habilidades.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Alcance curto, 1 ser; involuntário resiste Vontade."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Como Discente, seres escolhidos; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-23",
    "nome": "Fortalecimento Sensorial",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "133",
    "desc": "+1d20 em Investigação, Luta, Percepção e Pontaria.\nDiscente (+2 PE): Inimigos -1d20 em ataques contra você; 2º círculo.\nVerdadeiro (+5 PE): Imune a surpreendido/desprevenido, +10 Defesa e Reflexos; 4º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "+1d20 em Investigação, Luta, Percepção e Pontaria.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Inimigos -1d20 em ataques contra você; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Imune a surpreendido/desprevenido, +10 Defesa e Reflexos; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-24",
    "nome": "Ódio Incontrolável",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "136",
    "desc": "+2 ataque/dano corpo a corpo, RD 5 balístico/corte/impacto/perfuração. Sem ações de concentração; deve atacar a cada rodada inclusive aliado se único no alcance.\nDiscente (+2 PE): Ataque corpo a corpo extra contra mesmo alvo ao agredir.\nVerdadeiro (+5 PE): +5 ataque/dano e metade do dano físico indicado; 3º círculo e afinidade.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "+2 ataque/dano corpo a corpo, RD 5 balístico/corte/impacto/perfuração. Sem ações de concentração; deve atacar a cada rodada inclusive aliado se único no alcance.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Ataque corpo a corpo extra contra mesmo alvo ao agredir."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "+5 ataque/dano e metade do dano físico indicado; 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-25",
    "nome": "Cinerária",
    "tipo": "ritual",
    "circulo": 1,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "126",
    "desc": "Rituais conjurados na névoa recebem +5 DT.\nDiscente (+2 PE): Também reduz o custo em 2 PE.\nVerdadeiro (+5 PE): Também maximiza dano dos rituais na névoa.",
    "custo": "1 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "nuvem de 6m de raio",
    "efeitoNormal": "Rituais conjurados na névoa recebem +5 DT.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "Também reduz o custo em 2 PE."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Também maximiza dano dos rituais na névoa."
      }
    ]
  },
  {
    "id": "op-basic-ritual-26",
    "nome": "Aprimorar Mente",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "+1 em INT ou PRE, à escolha do alvo.\nDiscente (+3 PE): +2; 3º círculo.\nVerdadeiro (+7 PE): +3; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 ser",
    "efeitoNormal": "+1 em INT ou PRE, à escolha do alvo.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "+2; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "+3; 4º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-27",
    "nome": "Detecção de Ameaças",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "130",
    "desc": "Sente ameaças/armadilhas; ação de movimento e Percepção DT20 informa direção e distância.\nDiscente (+3 PE): Não fica desprevenido contra perigos detectados e +5 resistência contra armadilhas; 3º círculo.\nVerdadeiro (+5 PE): Duração 1 dia com Discente; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "esfera de 18m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Sente ameaças/armadilhas; ação de movimento e Percepção DT20 informa direção e distância.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Não fica desprevenido contra perigos detectados e +5 resistência contra armadilhas; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 8,
        "efeito": "Duração 1 dia com Discente; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-28",
    "nome": "Esconder dos Olhos",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "132",
    "desc": "Invisível com equipamento, camuflagem total e +15 Furtividade; ataques/ações hostis encerram. Luz carregada continua visível.\nDiscente (+3 PE): Sustentado, esfera móvel raio 3m invisibiliza aliados; hostilidade revela; 3º círculo.\nVerdadeiro (+7 PE): Ação padrão, toque, 1 ser, sustentado sem terminar por hostilidade; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "livre",
    "alcance": "pessoal",
    "duracao": "1 rodada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Invisível com equipamento, camuflagem total e +15 Furtividade; ataques/ações hostis encerram. Luz carregada continua visível.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Sustentado, esfera móvel raio 3m invisibiliza aliados; hostilidade revela; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Ação padrão, toque, 1 ser, sustentado sem terminar por hostilidade; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-29",
    "nome": "Invadir Mente",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "134",
    "desc": "Rajada: 6d6 Conhecimento e atordoado 1 rodada (uma vez/cena por alvo), Vontade metade/evita. Elo: comunicação mental entre 2 voluntários a qualquer distância por 1 dia.\nDiscente (+3 PE): Rajada 10d6; elo permite ação de movimento para ver/ouvir pelos sentidos do alvo, involuntário pode suprimir 1h com Vontade; 3º círculo.\nVerdadeiro (+7 PE): Rajada 10d6 a seres escolhidos ou elo de até 5 pessoas; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio ou toque",
    "duracao": "instantânea ou 1 dia",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser ou 2 pessoas voluntárias",
    "resistencia": "Vontade parcial ou nenhuma",
    "efeitoNormal": "Rajada: 6d6 Conhecimento e atordoado 1 rodada (uma vez/cena por alvo), Vontade metade/evita. Elo: comunicação mental entre 2 voluntários a qualquer distância por 1 dia.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Rajada 10d6; elo permite ação de movimento para ver/ouvir pelos sentidos do alvo, involuntário pode suprimir 1h com Vontade; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Rajada 10d6 a seres escolhidos ou elo de até 5 pessoas; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-30",
    "nome": "Localização",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "135",
    "desc": "Direção e distância da pessoa/objeto mais próximo de tipo escolhido. Imagem mental precisa para alvo específico; chumbo bloqueia.\nDiscente (+3 PE): Toque, 1 pessoa, 1h: indica caminho direto a lugar/saída, não pessoa/objeto.\nVerdadeiro (+7 PE): Raio 1km; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "círculo com 90m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Direção e distância da pessoa/objeto mais próximo de tipo escolhido. Imagem mental precisa para alvo específico; chumbo bloqueia.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Toque, 1 pessoa, 1h: indica caminho direto a lugar/saída, não pessoa/objeto."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Raio 1km; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-31",
    "nome": "Chamas do Caos",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "126",
    "desc": "Escolha: arma +1d6 fogo; objeto aquecido 1d6 fogo/rodada (inclusive portador); extinguir chama Grande ou menor e gerar fumaça de raio 3m; ou deslocar chama 9m/rodada, causando 3d6 fogo a quem atravessar, uma vez/rodada. Resfriar objeto exige ação completa.\nDiscente (+3 PE): Sustentado; ação de movimento 1/rodada para labareda em alvo curto, 4d6 Energia, Reflexos metade.\nVerdadeiro (+7 PE): Labareda 8d6; 3º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "veja texto",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Escolha: arma +1d6 fogo; objeto aquecido 1d6 fogo/rodada (inclusive portador); extinguir chama Grande ou menor e gerar fumaça de raio 3m; ou deslocar chama 9m/rodada, causando 3d6 fogo a quem atravessar, uma vez/rodada. Resfriar objeto exige ação completa.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Sustentado; ação de movimento 1/rodada para labareda em alvo curto, 4d6 Energia, Reflexos metade."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Labareda 8d6; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-32",
    "nome": "Contenção Fantasmagórica",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "127",
    "desc": "Três laços deixam agarrado. Ação padrão e Atletismo contra DT quebra um laço, mais um por 5 de excesso. Cada laço tem Defesa 10, PV 10, RD 5, imunidade a Energia; atinge incorpóreos.\nDiscente (+3 PE): Seis laços, mínimo dois por alvo; 3º círculo.\nVerdadeiro (+5 PE): Como Discente, laço destruído causa 2d6+2 Energia ao alvo; 3º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Reflexos anula",
    "efeitoNormal": "Três laços deixam agarrado. Ação padrão e Atletismo contra DT quebra um laço, mais um por 5 de excesso. Cada laço tem Defesa 10, PV 10, RD 5, imunidade a Energia; atinge incorpóreos.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Seis laços, mínimo dois por alvo; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 8,
        "efeito": "Como Discente, laço destruído causa 2d6+2 Energia ao alvo; 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-33",
    "nome": "Dissonância Acústica",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "130",
    "desc": "Área deixa surdo e impede conjuração.\nDiscente (+1 PE): Objeto emana silêncio de raio 3m; portador involuntário resiste Vontade.\nVerdadeiro (+3 PE): Cena, bloqueia som que sai da área, sem impedir audição/fala/conjuração internas; 3º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "esfera com 6m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Área deixa surdo e impede conjuração.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 1,
        "total": 4,
        "efeito": "Objeto emana silêncio de raio 3m; portador involuntário resiste Vontade."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 3,
        "total": 6,
        "efeito": "Cena, bloqueia som que sai da área, sem impedir audição/fala/conjuração internas; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-34",
    "nome": "Sopro do Caos",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "140",
    "desc": "Ascender: alvo Médio, move vertical 6m/rodada até 30m (Fortitude involuntário), vulnerável; derrubar voador com Ocultismo. Sopro: cone 4,5m empurra com Ocultismo, mantém com padrão. Vento: aumenta/reduz intensidade, mantém com movimento.\nDiscente (+3 PE): Afeta Grandes.\nVerdadeiro (+9 PE): Afeta Enormes.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "varia",
    "resistencia": "veja texto",
    "efeitoNormal": "Ascender: alvo Médio, move vertical 6m/rodada até 30m (Fortitude involuntário), vulnerável; derrubar voador com Ocultismo. Sopro: cone 4,5m empurra com Ocultismo, mantém com padrão. Vento: aumenta/reduz intensidade, mantém com movimento.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Afeta Grandes."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 12,
        "efeito": "Afeta Enormes."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-35",
    "nome": "Tela de Ruído",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "141",
    "desc": "30 PV temporários só contra balístico/corte/impacto/perfuração; alternativa reação concede RD 15 contra dano recebido.\nDiscente (+3 PE): 60 PV temporários ou RD 30.\nVerdadeiro (+7 PE): Curto, esfera imóvel envolvendo ser/objeto até Enorme, bloqueia passagem e dano, Reflexos evita prisão; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "30 PV temporários só contra balístico/corte/impacto/perfuração; alternativa reação concede RD 15 contra dano recebido.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "60 PV temporários ou RD 30."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Curto, esfera imóvel envolvendo ser/objeto até Enorme, bloqueia passagem e dano, Reflexos evita prisão; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-36",
    "nome": "Desacelerar Impacto",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "129",
    "desc": "Queda a 18m/rodada sem dano; projéteis causam metade do dano. Não freia golpes nem mergulhos rasantes.\nVerdadeiro (+3 PE): Até 100 espaços de seres/objetos.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "reação",
    "alcance": "curto",
    "duracao": "até chegar ao solo ou cena, o que vier primeiro",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser ou objetos somando até 10 espaços",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Queda a 18m/rodada sem dano; projéteis causam metade do dano. Não freia golpes nem mergulhos rasantes.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 3,
        "total": 6,
        "efeito": "Até 100 espaços de seres/objetos."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-37",
    "nome": "Eco Espiral",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "131",
    "desc": "Concentre-se com ação padrão no turno seguinte; descarregue com ação padrão no segundo. Repete como dano de Morte o dano sofrido pelo alvo na rodada de concentração, Fortitude metade. Sem ações, dissipa.\nDiscente (+3 PE): Até 5 seres.\nVerdadeiro (+7 PE): Concentra duas rodadas e descarrega na terceira; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "2 rodadas",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude reduz à metade",
    "efeitoNormal": "Concentre-se com ação padrão no turno seguinte; descarregue com ação padrão no segundo. Repete como dano de Morte o dano sofrido pelo alvo na rodada de concentração, Fortitude metade. Sem ações, dissipa.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Até 5 seres."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Concentra duas rodadas e descarrega na terceira; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-38",
    "nome": "Paradoxo",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "137",
    "desc": "6d6 Morte na área, Fortitude metade.\nDiscente (+3 PE): Esfera 1,5m, cena, 4d6 Morte por contato 1/rodada; movimento desloca 9m.\nVerdadeiro (+7 PE): 13d6; alvo a 0 PV faz Fortitude ou morre em cinzas; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "esfera com 6m de raio",
    "resistencia": "Fortitude reduz à metade",
    "efeitoNormal": "6d6 Morte na área, Fortitude metade.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Esfera 1,5m, cena, 4d6 Morte por contato 1/rodada; movimento desloca 9m."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "13d6; alvo a 0 PV faz Fortitude ou morre em cinzas; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-39",
    "nome": "Miasma Entrópico",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "136",
    "desc": "4d8 químico e enjoado 1 rodada; Fortitude metade e evita condição.\nDiscente (+3 PE): 6d8 Morte.\nVerdadeiro (+7 PE): Como Discente, 3 rodadas, repete dano ao iniciar turno na área; 3º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "nuvem com 6m de raio",
    "resistencia": "Fortitude parcial (veja texto)",
    "efeitoNormal": "4d8 químico e enjoado 1 rodada; Fortitude metade e evita condição.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "6d8 Morte."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Como Discente, 3 rodadas, repete dano ao iniciar turno na área; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-40",
    "nome": "Velocidade Mortal",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "142",
    "desc": "Uma ação de movimento extra por turno, não para conjurar rituais.\nDiscente (+3 PE): Ação padrão extra em vez de movimento.\nVerdadeiro (+7 PE): Alvos escolhidos; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Uma ação de movimento extra por turno, não para conjurar rituais.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Ação padrão extra em vez de movimento."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Alvos escolhidos; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-41",
    "nome": "Aprimorar Físico",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "+1 em AGI ou FOR, à escolha do alvo.\nDiscente (+3 PE): +2; 3º círculo.\nVerdadeiro (+7 PE): +3; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "resistencia": "Sem teste indicado no cabeçalho",
    "mecanicaRevisada": true,
    "area": "1 ser",
    "efeitoNormal": "+1 em AGI ou FOR, à escolha do alvo.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "+2; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "+3; 4º círculo e afinidade."
      }
    ]
  },
  {
    "id": "op-basic-ritual-42",
    "nome": "Descarnar",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "129",
    "desc": "6d8 metade corte/metade Sangue, hemorragia 2d8 Sangue por turno em falha Fortitude; dois sucessos seguidos estancam. Sucesso inicial metade e sem hemorragia.\nDiscente (+3 PE): 10d8 direto e 4d8 hemorragia; 3º círculo.\nVerdadeiro (+7 PE): Pessoal, sustentado: ataques corpo a corpo +4d8 Sangue e hemorragia do efeito normal; 3º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "6d8 metade corte/metade Sangue, hemorragia 2d8 Sangue por turno em falha Fortitude; dois sucessos seguidos estancam. Sucesso inicial metade e sem hemorragia.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "10d8 direto e 4d8 hemorragia; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Pessoal, sustentado: ataques corpo a corpo +4d8 Sangue e hemorragia do efeito normal; 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-43",
    "nome": "Flagelo de Sangue",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "133",
    "desc": "Marca uma ordem; desobedecer na rodada causa 10d6 Sangue e enjoado (Fortitude metade e evita condição). Dois sucessos seguidos removem marca.\nDiscente (+3 PE): 1 ser exceto criatura de Sangue; 3º círculo.\nVerdadeiro (+7 PE): Como Discente, 1 dia; 4º círculo e afinidade.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Marca uma ordem; desobedecer na rodada causa 10d6 Sangue e enjoado (Fortitude metade e evita condição). Dois sucessos seguidos removem marca.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "1 ser exceto criatura de Sangue; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Como Discente, 1 dia; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-44",
    "nome": "Hemofagia",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "133",
    "desc": "6d6 Sangue, recupera metade do dano causado; Fortitude metade.\nDiscente (+3 PE): Ataque corpo a corpo, soma dano ritual ao da arma, cura metade total, sem resistência.\nVerdadeiro (+7 PE): Pessoal, cena; ação padrão a cada rodada causa 4d6 Sangue por toque, cura metade; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude reduz à metade",
    "efeitoNormal": "6d6 Sangue, recupera metade do dano causado; Fortitude metade.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Ataque corpo a corpo, soma dano ritual ao da arma, cura metade total, sem resistência."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Pessoal, cena; ação padrão a cada rodada causa 4d6 Sangue por toque, cura metade; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-45",
    "nome": "Transfusão Vital",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "142",
    "desc": "Transfere até 30 PV próprios para outro ser, mínimo 1 PV restante.\nDiscente (+3 PE): Até 50 PV; 3º círculo.\nVerdadeiro (+7 PE): Até 100 PV; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Transfere até 30 PV próprios para outro ser, mínimo 1 PV restante.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Até 50 PV; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Até 100 PV; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-46",
    "nome": "Proteção contra Rituais",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "139",
    "desc": "RD paranormal 5 e +5 em resistência a rituais/habilidades de criaturas.\nDiscente (+3 PE): Até 5 seres tocados; 3º círculo.\nVerdadeiro (+6 PE): Até 5 tocados, RD 10 e +10 resistência; 4º círculo.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "RD paranormal 5 e +5 em resistência a rituais/habilidades de criaturas.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Até 5 seres tocados; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 6,
        "total": 9,
        "efeito": "Até 5 tocados, RD 10 e +10 resistência; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-47",
    "nome": "Rejeitar Névoa",
    "tipo": "ritual",
    "circulo": 2,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "139",
    "desc": "Rituais na área +2 PE por círculo e execução um passo mais lenta. Anula Cinerária; ação completa por rodada do conjurador dela neutraliza ambos.\nDiscente (+2 PE): DT de rituais na área -5.\nVerdadeiro (+5 PE): Como Discente e dano de rituais na névoa minimizado.",
    "custo": "3 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "nuvem de 6m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Rituais na área +2 PE por círculo e execução um passo mais lenta. Anula Cinerária; ação completa por rodada do conjurador dela neutraliza ambos.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 5,
        "efeito": "DT de rituais na área -5."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 8,
        "efeito": "Como Discente e dano de rituais na névoa minimizado."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-48",
    "nome": "Alterar Memória",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "124",
    "desc": "Apaga ou modifica detalhes de memórias da última hora; não reescreve completamente eventos. Recuperação em 1d4 dias.\nVerdadeiro (+4 PE): Até 24 horas de memória; requer 4º círculo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Apaga ou modifica detalhes de memórias da última hora; não reescreve completamente eventos. Recuperação em 1d4 dias.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "Até 24 horas de memória; requer 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-49",
    "nome": "Contato Paranormal",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "127",
    "desc": "Reserva de seis d6 para acrescentar a testes de perícia. Cada 6 custa 2 SAN; acaba ao esgotar dados ou chegar a SAN 0.\nDiscente (+4 PE): d8, resultado 8 custa 3 SAN; 4º círculo.\nVerdadeiro (+9 PE): d12, resultado 12 custa 5 SAN; 4º círculo e afinidade.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "completa",
    "alcance": "pessoal",
    "duracao": "1 dia",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Reserva de seis d6 para acrescentar a testes de perícia. Cada 6 custa 2 SAN; acaba ao esgotar dados ou chegar a SAN 0.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 4,
        "total": 10,
        "efeito": "d8, resultado 8 custa 3 SAN; 4º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 15,
        "efeito": "d12, resultado 12 custa 5 SAN; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-50",
    "nome": "Mergulho Mental",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "136",
    "desc": "Conjurador desprevenido; sustentando toque, Vontade do alvo a cada turno do conjurador: falha obriga resposta verdadeira de sim/não.\nVerdadeiro (+4 PE): 1 dia, ilimitado; cuba de ouro com água, máscara categoria II, informação e objeto pessoal/foto do alvo. 4º círculo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade parcial (veja texto)",
    "efeitoNormal": "Conjurador desprevenido; sustentando toque, Vontade do alvo a cada turno do conjurador: falha obriga resposta verdadeira de sim/não.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "1 dia, ilimitado; cuba de ouro com água, máscara categoria II, informação e objeto pessoal/foto do alvo. 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-51",
    "nome": "Vidência",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "143",
    "desc": "Vê/ouve ser e arredores 6m por superfície reflexiva. Vontade a cada turno impede observação; dois sucessos encerram e dão imunidade 1 semana. Resistência +10 mínimo conhecimento, +5 algumas informações/viu, 0 conhece bem, -5 pertence, -10 parte do corpo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "completa",
    "alcance": "ilimitado",
    "duracao": "5 rodadas",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Vê/ouve ser e arredores 6m por superfície reflexiva. Vontade a cada turno impede observação; dois sucessos encerram e dão imunidade 1 semana. Resistência +10 mínimo conhecimento, +5 algumas informações/viu, 0 conhece bem, -5 pertence, -10 parte do corpo.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-52",
    "nome": "Convocação Instantânea",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "128",
    "desc": "Chama à mão objeto previamente marcado (até 2 espaços). Portador pode resistir; você descobre localização/portador. Até 1h, ação de movimento devolve.\nDiscente (+4 PE): Até 10 espaços.\nVerdadeiro (+9 PE): Recipiente Médio de até 10 espaços de conteúdo, armazenamento permanente no Outro Lado; ação padrão para invocar/guardar usando miniatura (categoria II); perde 1 PE máximo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "ilimitado",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 objeto de até 2 espaços",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Chama à mão objeto previamente marcado (até 2 espaços). Portador pode resistir; você descobre localização/portador. Até 1h, ação de movimento devolve.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 4,
        "total": 10,
        "efeito": "Até 10 espaços."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 15,
        "efeito": "Recipiente Médio de até 10 espaços de conteúdo, armazenamento permanente no Outro Lado; ação padrão para invocar/guardar usando miniatura (categoria II); perde 1 PE máximo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-53",
    "nome": "Salto Fantasma",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "139",
    "desc": "Teleporta a ponto já observado, sem linha de efeito; fim das ações do turno. Destino ocupado por sólido: espaço vazio mais próximo.\nDiscente (+2 PE): Reação: salto 1,5m e +10 Defesa/Reflexos contra efeito iminente.\nVerdadeiro (+4 PE): Alcance longo, você e até 2 voluntários tocados.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Teleporta a ponto já observado, sem linha de efeito; fim das ações do turno. Destino ocupado por sólido: espaço vazio mais próximo.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 8,
        "efeito": "Reação: salto 1,5m e +10 Defesa/Reflexos contra efeito iminente."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "Alcance longo, você e até 2 voluntários tocados."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-54",
    "nome": "Transfigurar Água",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "142",
    "desc": "Congela (Atletismo DT para sair), derrete, eleva água 4,5m ou barco +6m, evapora (5d8 Energia, Fortitude metade), ou baixa 4,5m e pode formar redemoinho (Pilotagem DT).\nVerdadeiro (+5 PE): Barco +12m e evaporação 10d8.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "longo",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "esfera com 30m de raio",
    "resistencia": "veja texto",
    "efeitoNormal": "Congela (Atletismo DT para sair), derrete, eleva água 4,5m ou barco +6m, evapora (5d8 Energia, Fortitude metade), ou baixa 4,5m e pode formar redemoinho (Pilotagem DT).",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 11,
        "efeito": "Barco +12m e evaporação 10d8."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-55",
    "nome": "Transfigurar Terra",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "142",
    "desc": "Amolece (desabamento 10d6 impacto, Reflexos metade, ou terreno difícil); modela objetos simples até Enorme/paredes RD8 PV50 por 3m; solidifica e agarra, Atletismo DT com padrão liberta.\nDiscente (+3 PE): 15 cubos de 1,5m.\nVerdadeiro (+7 PE): Afeta minerais/metais; 4º círculo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "longo",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "9 cubos com 1,5m de lado",
    "resistencia": "veja texto",
    "efeitoNormal": "Amolece (desabamento 10d6 impacto, Reflexos metade, ou terreno difícil); modela objetos simples até Enorme/paredes RD8 PV50 por 3m; solidifica e agarra, Atletismo DT com padrão liberta.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 9,
        "efeito": "15 cubos de 1,5m."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 13,
        "efeito": "Afeta minerais/metais; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-56",
    "nome": "Âncora Temporal",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "124",
    "desc": "No início de cada turno, Vontade: falha impede deslocamento, mas não outras ações. Dois sucessos consecutivos encerram.\nVerdadeiro (+4 PE): Seres escolhidos; 4º círculo.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "No início de cada turno, Vontade: falha impede deslocamento, mas não outras ações. Dois sucessos consecutivos encerram.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "Seres escolhidos; 4º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-57",
    "nome": "Poeira da Podridão",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "138",
    "desc": "4d8 Morte a seres/objetos na área na conjuração e início dos turnos do conjurador; Fortitude metade, falha também impede cura 1 rodada.\nVerdadeiro (+4 PE): 4d8+16 Morte.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "nuvem com 6m de raio",
    "resistencia": "Fortitude (veja texto)",
    "efeitoNormal": "4d8 Morte a seres/objetos na área na conjuração e início dos turnos do conjurador; Fortitude metade, falha também impede cura 1 rodada.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "4d8+16 Morte."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-58",
    "nome": "Tentáculos de Lodo",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "141",
    "desc": "Na conjuração e início de turnos do conjurador, agarrar com Ocultismo contra alvos; se já agarrado, 4d6 metade impacto/metade Morte. Terreno difícil, tentáculos imunes.\nVerdadeiro (+5 PE): Raio 9m e 6d6 dano.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "círculo com 6m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Na conjuração e início de turnos do conjurador, agarrar com Ocultismo contra alvos; se já agarrado, 4d6 metade impacto/metade Morte. Terreno difícil, tentáculos imunes.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 11,
        "efeito": "Raio 9m e 6d6 dano."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-59",
    "nome": "Zerar Entropia",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "143",
    "desc": "Paralisado, sucesso Vontade deixa lento. Ação completa no início de turno permite repetir Vontade para encerrar.\nDiscente (+4 PE): 1 ser; 4º círculo.\nVerdadeiro (+11 PE): Seres escolhidos; 4º círculo e afinidade.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "Paralisado, sucesso Vontade deixa lento. Ação completa no início de turno permite repetir Vontade para encerrar.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 4,
        "total": 10,
        "efeito": "1 ser; 4º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 11,
        "total": 17,
        "efeito": "Seres escolhidos; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-60",
    "nome": "Ferver Sangue",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "132",
    "desc": "Na conjuração e início de cada turno do alvo: Fortitude, falha 4d8 Sangue e fraco, sucesso metade e sem condição. Dois sucessos consecutivos encerram.\nVerdadeiro (+4 PE): Seres escolhidos; 4º círculo e afinidade.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Na conjuração e início de cada turno do alvo: Fortitude, falha 4d8 Sangue e fraco, sucesso metade e sem condição. Dois sucessos consecutivos encerram.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 4,
        "total": 10,
        "efeito": "Seres escolhidos; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-61",
    "nome": "Forma Monstruosa",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "133",
    "desc": "Grande, +5 ataque/dano corpo a corpo, 30 PV temporários. Equipamento fundido, bônus preservados; sem fala/rituais; ataca ser mais próximo ou avança, Vontade permite escolher se for aliado.\nDiscente (+3 PE): Imune a atordoamento, fadiga, sangramento, sono e veneno.\nVerdadeiro (+9 PE): +10 ataque/dano e 50 PV temporários; 4º círculo e afinidade.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Grande, +5 ataque/dano corpo a corpo, 30 PV temporários. Equipamento fundido, bônus preservados; sem fala/rituais; ataca ser mais próximo ou avança, Vontade permite escolher se for aliado.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 9,
        "efeito": "Imune a atordoamento, fadiga, sangramento, sono e veneno."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 9,
        "total": 15,
        "efeito": "+10 ataque/dano e 50 PV temporários; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-62",
    "nome": "Purgatório",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "139",
    "desc": "Inimigos na área vulneráveis a dano físico indicado. Tentar sair causa 6d6 Sangue; falha Fortitude impede movimento e perde ação de movimento.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "área de 6m de raio",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Inimigos na área vulneráveis a dano físico indicado. Tentar sair causa 6d6 Sangue; falha Fortitude impede movimento e perde ação de movimento.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-63",
    "nome": "Vomitar Pestes",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "143",
    "desc": "Enxame Grande 3m surge adjacente; ao fim do turno do conjurador causa 5d12 Sangue a seres no espaço, Reflexos metade. Movimento para deslocar 12m.\nDiscente (+2 PE): Falha Reflexos agarra; ação padrão Acrobacia/Atletismo liberta; mover enxame libera.\nVerdadeiro (+5 PE): Enorme 6m, voo 18m.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 enxame Grande (quadrado de 3m)",
    "resistencia": "Reflexos reduz à metade",
    "efeitoNormal": "Enxame Grande 3m surge adjacente; ao fim do turno do conjurador causa 5d12 Sangue a seres no espaço, Reflexos metade. Movimento para deslocar 12m.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 8,
        "efeito": "Falha Reflexos agarra; ação padrão Acrobacia/Atletismo liberta; mover enxame libera."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 11,
        "efeito": "Enorme 6m, voo 18m."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-64",
    "nome": "Dissipar Ritual",
    "tipo": "ritual",
    "circulo": 3,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "130",
    "desc": "Ocultismo encerra rituais ativos com DT até resultado do teste; não reverte efeitos instantâneos. Suprime item amaldiçoado por 1 dia; portador pode resistir com Vontade.",
    "custo": "6 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser ou objeto, ou esfera com 3m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Ocultismo encerra rituais ativos com DT até resultado do teste; não reverte efeitos instantâneos. Suprime item amaldiçoado por 1 dia; portador pode resistir com Vontade.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-65",
    "nome": "Controle Mental",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "128",
    "desc": "Domina pessoa ou animal, exceto comandos suicidas. Vontade no fim de cada turno encerra; sucesso deixa pasmo por 1 rodada, uma vez por cena.\nDiscente (+5 PE): Até 5 pessoas ou animais.\nVerdadeiro (+10 PE): Até 10; afinidade Conhecimento.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "médio",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa ou animal",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "Domina pessoa ou animal, exceto comandos suicidas. Vontade no fim de cada turno encerra; sucesso deixa pasmo por 1 rodada, uma vez por cena.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 5,
        "total": 15,
        "efeito": "Até 5 pessoas ou animais."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 10,
        "total": 20,
        "efeito": "Até 10; afinidade Conhecimento."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-66",
    "nome": "Inexistir",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "134",
    "desc": "10d12+10 Conhecimento; sucesso 2d12 e debilitado 1 rodada. PV a 0 ou menos apaga alvo por completo.\nDiscente (+5 PE): 15d12+15; resistido 3d12.\nVerdadeiro (+10 PE): 20d12+20; resistido 4d12; afinidade.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "10d12+10 Conhecimento; sucesso 2d12 e debilitado 1 rodada. PV a 0 ou menos apaga alvo por completo.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 5,
        "total": 15,
        "efeito": "15d12+15; resistido 3d12."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 10,
        "total": 20,
        "efeito": "20d12+20; resistido 4d12; afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-67",
    "nome": "Possessão",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Conhecimento",
    "elementosPossiveis": [
      "Conhecimento"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "138",
    "desc": "Controla corpo vivo/morto, troca consciências se vivo; usa sua ficha com AGI/FOR/VIG/deslocamento do alvo. Sucesso de resistência dá imunidade 1 dia; morte de um corpo prende mente sobrevivente; retorno voluntário ação livre.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "longo",
    "duracao": "1 dia",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa viva ou morta",
    "resistencia": "Vontade anula",
    "efeitoNormal": "Controla corpo vivo/morto, troca consciências se vivo; usa sua ficha com AGI/FOR/VIG/deslocamento do alvo. Sucesso de resistência dá imunidade 1 dia; morte de um corpo prende mente sobrevivente; retorno voluntário ação livre.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-68",
    "nome": "Alterar Destino",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "124",
    "desc": "+15 na Defesa contra um ataque ou em um teste de resistência, como reação.\nVerdadeiro (+5 PE): Afeta um aliado em alcance curto.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "reação",
    "alcance": "pessoal",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "+15 na Defesa contra um ataque ou em um teste de resistência, como reação.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 15,
        "efeito": "Afeta um aliado em alcance curto."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-69",
    "nome": "Deflagração de Energia",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "129",
    "desc": "Explosão 3d10×10 Energia e quebra itens tecnológicos; conjurador imune. Sucesso Fortitude reduz dano à metade e restaura itens após 1d4 rodadas.\nVerdadeiro (+5 PE): Somente alvos escolhidos.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "completa",
    "alcance": "pessoal",
    "duracao": "Não indicada no cabeçalho",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "explosão de 15m de raio",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Explosão 3d10×10 Energia e quebra itens tecnológicos; conjurador imune. Sucesso Fortitude reduz dano à metade e restaura itens após 1d4 rodadas.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 15,
        "efeito": "Somente alvos escolhidos."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-70",
    "nome": "Teletransporte",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Energia",
    "elementosPossiveis": [
      "Energia"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "141",
    "desc": "Até 1000km; Ocultismo DT25 frequente, 30 visitado, 35 descrito por visitante. Falha leva a lugar errado/até 1d10×10km; falha por 5+ gasta PE, atordoado 1d4 rodadas e não viaja.\nVerdadeiro (+5 PE): Qualquer lugar na Terra.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "até 5 seres voluntários",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Até 1000km; Ocultismo DT25 frequente, 30 visitado, 35 descrito por visitante. Falha leva a lugar errado/até 1d10×10km; falha por 5+ gasta PE, atordoado 1d4 rodadas e não viaja.",
    "formas": [
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 15,
        "efeito": "Qualquer lugar na Terra."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-71",
    "nome": "Convocar o Algoz",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "128",
    "desc": "Vulto incorpóreo imune a dano avança 12m por turno do conjurador. Vontade em alcance curto ou abalado; adjacente, Fortitude ou PV 0, sucesso 6d6 Morte (mínimo 1 PV). Persiste até alvo morrendo ou dissipação.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "1,5m",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade parcial, Fortitude parcial",
    "efeitoNormal": "Vulto incorpóreo imune a dano avança 12m por turno do conjurador. Vontade em alcance curto ou abalado; adjacente, Fortitude ou PV 0, sucesso 6d6 Morte (mínimo 1 PV). Persiste até alvo morrendo ou dissipação.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-72",
    "nome": "Distorção Temporal",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "130",
    "desc": "Três rodadas para agir em bolsão temporal, sem deslocar ou interagir com seres/objetos. Efeitos contínuos não afetam você, seus efeitos externos aguardam o fim do bolsão.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "veja texto",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "veja texto",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Três rodadas para agir em bolsão temporal, sem deslocar ou interagir com seres/objetos. Efeitos contínuos não afetam você, seus efeitos externos aguardam o fim do bolsão.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-73",
    "nome": "Fim Inevitável",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Morte",
    "elementosPossiveis": [
      "Morte"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "132",
    "desc": "Vácuo: nos quatro turnos seguintes, seres até 90m resistem Fortitude ou caem e são puxados 30m; objetos soltos também. Segurar-se com movimento dá +5. Começar turno tocando vácuo causa 100 Morte.\nDiscente (+5 PE): 5 rodadas, conjurador imune; afinidade.\nVerdadeiro (+10 PE): 6 rodadas, seres escolhidos imunes; afinidade.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "completa",
    "alcance": "extremo",
    "duracao": "4 rodadas",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "buraco negro com 1,5m de diâmetro",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Vácuo: nos quatro turnos seguintes, seres até 90m resistem Fortitude ou caem e são puxados 30m; objetos soltos também. Segurar-se com movimento dá +5. Começar turno tocando vácuo causa 100 Morte.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 5,
        "total": 15,
        "efeito": "5 rodadas, conjurador imune; afinidade."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 10,
        "total": 20,
        "efeito": "6 rodadas, seres escolhidos imunes; afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-74",
    "nome": "Capturar o Coração",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "No início de cada turno, Vontade; em falha o alvo usa suas capacidades para ajudar o conjurador. Dois sucessos consecutivos encerram.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "No início de cada turno, Vontade; em falha o alvo usa suas capacidades para ajudar o conjurador. Dois sucessos consecutivos encerram.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-75",
    "nome": "Invólucro de Carne",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "134",
    "desc": "Clone com estatísticas e equipamento mundano, INT/PRE nulos; ordem com movimento e age no fim do turno, ou controle ativo em transe. Percepção DT identifica; acaba a 0 PV ou fora do alcance.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 clone seu",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Clone com estatísticas e equipamento mundano, INT/PRE nulos; ordem com movimento e age no fim do turno, ou controle ativo em transe. Percepção DT identifica; acaba a 0 PV ou fora do alcance.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-76",
    "nome": "Vínculo de Sangue",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Sangue",
    "elementosPossiveis": [
      "Sangue"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "143",
    "desc": "Quando sofre dano, alvo faz Fortitude; falha divide dano igualmente. Pode inverter o fluxo para assumir metade do dano do alvo. Voluntários dispensam teste.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "curto",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude anula",
    "efeitoNormal": "Quando sofre dano, alvo faz Fortitude; falha divide dano igualmente. Pode inverter o fluxo para assumir metade do dano do alvo. Voluntários dispensam teste.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-77",
    "nome": "Canalizar o Medo",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "125",
    "desc": "Transfere um ritual conhecido de até 3º círculo para outra pessoa usar uma vez sem custo básico; aprimoramentos usam PE do receptor. Seus PE máximos diminuem pelo custo do ritual transferido até o uso.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "permanente até ser descarregada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Transfere um ritual conhecido de até 3º círculo para outra pessoa usar uma vez sem custo básico; aprimoramentos usam PE do receptor. Seus PE máximos diminuem pelo custo do ritual transferido até o uso.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-78",
    "nome": "Conhecendo o Medo",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "127",
    "desc": "Falha de Vontade reduz SAN a zero; sucesso causa 10d6 mental e apavorado por 1 rodada. Insanidade pelo efeito pode transformar a pessoa em criatura, a critério do mestre.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 pessoa",
    "resistencia": "Vontade parcial",
    "efeitoNormal": "Falha de Vontade reduz SAN a zero; sucesso causa 10d6 mental e apavorado por 1 rodada. Insanidade pelo efeito pode transformar a pessoa em criatura, a critério do mestre.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-79",
    "nome": "Lâmina do Medo",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "135",
    "desc": "Fortitude falha: PV 0 e morrendo; sucesso 10d8 Medo ignorando RD e apavorado 1 rodada. Sobrevivente de morrendo fica com ferimento incurável. Requer poder de trilha.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "toque",
    "duracao": "instantânea",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "1 ser",
    "resistencia": "Fortitude parcial",
    "efeitoNormal": "Fortitude falha: PV 0 e morrendo; sucesso 10d8 Medo ignorando RD e apavorado 1 rodada. Sobrevivente de morrendo fica com ferimento incurável. Requer poder de trilha.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-80",
    "nome": "Medo Tangível",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "135",
    "desc": "Imunidade a atordoado, cego, debilitado, enjoado, envenenado, exausto, fatigado, fraco, lento, ofuscado, paralisado, doença e veneno; sem dano adicional de crítico/furtivo. Danos físicos mundanos não reduzem abaixo de 1 PV.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "cena",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "você",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Imunidade a atordoado, cego, debilitado, enjoado, envenenado, exausto, fatigado, fraco, lento, ofuscado, paralisado, doença e veneno; sem dano adicional de crítico/furtivo. Danos físicos mundanos não reduzem abaixo de 1 PV.",
    "formas": [],
    "mecanicaRevisada": true
  },
  {
    "id": "op-basic-ritual-81",
    "nome": "Presença do Medo",
    "tipo": "ritual",
    "circulo": 4,
    "elemento": "Medo",
    "elementosPossiveis": [
      "Medo"
    ],
    "fonte": "Livro Básico v1.3",
    "pagina": "139",
    "desc": "Na conjuração e início de cada turno do conjurador, seres na área sofrem 5d8 mental e 5d8 Medo, Vontade metade. Falha atordoa 1 rodada, uma vez por cena.",
    "custo": "10 PE",
    "requisito": "",
    "execucao": "padrão",
    "alcance": "pessoal",
    "duracao": "sustentada",
    "bibliotecaOrigem": "pj-op-official-index",
    "referenciaEscopo": "Lista de rituais, capítulo 5",
    "area": "emanação de 9m de raio",
    "resistencia": "Sem teste indicado no cabeçalho",
    "efeitoNormal": "Na conjuração e início de cada turno do conjurador, seres na área sofrem 5d8 mental e 5d8 Medo, Vontade metade. Falha atordoa 1 rodada, uma vez por cena.",
    "formas": [],
    "mecanicaRevisada": true
  }
];
