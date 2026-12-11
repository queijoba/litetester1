// Resumos de consulta do Livro Básico v1.3; consulte as páginas citadas para exceções.
const origins={
  "Acadêmico": {
    "pagina": "16",
    "custo": "2 PE",
    "desc": "Em teste que use INT, receba +5.",
    "mecanicaRevisada": true
  },
  "Agente de Saúde": {
    "pagina": "16",
    "custo": "",
    "desc": "Some INT aos PV que restaurar com cura.",
    "mecanicaRevisada": true
  },
  "Amnésico": {
    "pagina": "16",
    "custo": "",
    "desc": "Uma vez por sessão, INT DT 10 ao encontrar pessoa ou lugar familiar: sucesso concede 1d4 PE temporários e informação definida pelo mestre.",
    "mecanicaRevisada": true
  },
  "Artista": {
    "pagina": "17",
    "custo": "",
    "desc": "Uma vez por missão, escolha alguém que reconheça seu trabalho. +5 em PRE e perícias de PRE contra essa pessoa; outras situações dependem do mestre.",
    "mecanicaRevisada": true
  },
  "Atleta": {
    "pagina": "17",
    "custo": "2 PE",
    "desc": "+5 em teste de perícia de FOR ou AGI, exceto Luta e Pontaria.",
    "mecanicaRevisada": true
  },
  "Chef": {
    "pagina": "17",
    "custo": "",
    "desc": "Na ação alimentar-se de interlúdio, prepare refeição especial: quem comer recebe os benefícios de dois pratos, inclusive repetidos.",
    "mecanicaRevisada": true
  },
  "Criminoso": {
    "pagina": "18",
    "custo": "",
    "desc": "Ao fim da missão, escolha um item encontrado; na missão seguinte ele não ocupa o limite de itens por patente.",
    "mecanicaRevisada": true
  },
  "Cultista Arrependido": {
    "pagina": "18",
    "custo": "",
    "desc": "Escolha um poder paranormal na criação; começa com metade da SAN normal.",
    "mecanicaRevisada": true
  },
  "Desgarrado": {
    "pagina": "18",
    "custo": "",
    "desc": "+1 PV por 5% de NEX.",
    "mecanicaRevisada": true
  },
  "Engenheiro": {
    "pagina": "18",
    "custo": "",
    "desc": "Escolha um item que não seja arma; reduza sua categoria em I.",
    "mecanicaRevisada": true
  },
  "Executivo": {
    "pagina": "18",
    "custo": "2 PE",
    "desc": "+5 em teste estendido ou para examinar documentos.",
    "mecanicaRevisada": true
  },
  "Investigador": {
    "pagina": "19",
    "custo": "1 PE",
    "desc": "Uma vez por cena, +5 em teste para procurar pistas.",
    "mecanicaRevisada": true
  },
  "Lutador": {
    "pagina": "19",
    "custo": "",
    "desc": "+2 no dano corpo a corpo.",
    "mecanicaRevisada": true
  },
  "Magnata": {
    "pagina": "20",
    "custo": "",
    "desc": "Aumenta seu limite de crédito em um patamar.",
    "mecanicaRevisada": true
  },
  "Mercenário": {
    "pagina": "20",
    "custo": "2 PE",
    "desc": "No primeiro turno de uma cena de ação, ganhe uma ação de movimento adicional.",
    "mecanicaRevisada": true
  },
  "Militar": {
    "pagina": "20",
    "custo": "",
    "desc": "+2 no dano com armas de fogo.",
    "mecanicaRevisada": true
  },
  "Operário": {
    "pagina": "20",
    "custo": "",
    "desc": "Escolha arma simples ou tática que sirva de ferramenta de trabalho. Receba proficiência, +1 em ataque, dano e margem de ameaça com ela.",
    "mecanicaRevisada": true
  },
  "Policial": {
    "pagina": "20",
    "custo": "",
    "desc": "+2 na Defesa.",
    "mecanicaRevisada": true
  },
  "Religioso": {
    "pagina": "20",
    "custo": "",
    "desc": "+5 em Religião para acalmar; ao fazê-lo, restaure 1d6 + PRE SAN.",
    "mecanicaRevisada": true
  },
  "Servidor Público": {
    "pagina": "20",
    "custo": "1 PE",
    "desc": "Ao ajudar, aumente o bônus de ajuda em +2.",
    "mecanicaRevisada": true
  },
  "Teórico da Conspiração": {
    "pagina": "21",
    "custo": "",
    "desc": "RD mental igual ao INT.",
    "mecanicaRevisada": true
  },
  "T.I.": {
    "pagina": "21",
    "custo": "2 PE",
    "desc": "Com internet, substitua uma perícia por Tecnologia quando o mestre considerar possível.",
    "mecanicaRevisada": true
  },
  "Trabalhador Rural": {
    "pagina": "21",
    "custo": "2 PE",
    "desc": "+5 em Adestramento ou Sobrevivência; ignora terreno difícil ao se deslocar.",
    "mecanicaRevisada": true
  },
  "Trambiqueiro": {
    "pagina": "21",
    "custo": "2 PE",
    "desc": "Uma vez por cena, use Enganação no lugar de outra perícia.",
    "mecanicaRevisada": true
  },
  "Universitário": {
    "pagina": "21",
    "custo": "",
    "desc": "+1 PE inicial e +1 adicional nos NEX 15%, 25%, 35% etc.; limite de PE +1, sem aumentar DT.",
    "mecanicaRevisada": true
  },
  "Vítima": {
    "pagina": "21",
    "custo": "",
    "desc": "+1 SAN por 5% de NEX.",
    "mecanicaRevisada": true
  }
};
const trails={
  "Aniquilador": {
    "pagina": "26",
    "mecanicaRevisada": true,
    "desc": "10% — A Favorita: Escolha uma arma: categoria –I.\n40% — Técnica Secreta: Categoria da favorita –II. Por 2 PE: Amplo (alvo adjacente extra, mesmo teste) ou Destruidor (multiplicador de crítico +1).\n65% — Técnica Sublime: Novas técnicas: Letal (+2 margem, pode repetir para +5) e Perfurante (ignora 5 RD).\n99% — Máquina de Matar: Categoria da favorita –III, margem +2 e +1 dado de dano.",
    "progressao": [
      {
        "nex": 10,
        "nome": "A Favorita",
        "desc": "Escolha uma arma: categoria –I.",
        "pagina": "26"
      },
      {
        "nex": 40,
        "nome": "Técnica Secreta",
        "desc": "Categoria da favorita –II. Por 2 PE: Amplo (alvo adjacente extra, mesmo teste) ou Destruidor (multiplicador de crítico +1).",
        "pagina": "26"
      },
      {
        "nex": 65,
        "nome": "Técnica Sublime",
        "desc": "Novas técnicas: Letal (+2 margem, pode repetir para +5) e Perfurante (ignora 5 RD).",
        "pagina": "26"
      },
      {
        "nex": 99,
        "nome": "Máquina de Matar",
        "desc": "Categoria da favorita –III, margem +2 e +1 dado de dano.",
        "pagina": "26"
      }
    ]
  },
  "Comandante de Campo": {
    "pagina": "27",
    "mecanicaRevisada": true,
    "desc": "10% — Inspirar Confiança: Reação, 2 PE: aliado em alcance curto repete teste.\n40% — Estrategista: Ação padrão, 1 PE por aliado, até INT aliados em alcance curto: ação de movimento extra no próximo turno.\n65% — Brecha na Guarda: Uma vez por rodada, reação de 2 PE quando aliado causa dano: você ou aliado em alcance curto faz ataque extra. Alcances das habilidades anteriores passam a médio.\n99% — Oficial Comandante: Ação padrão, 5 PE: aliados visíveis em alcance médio recebem ação padrão extra no próximo turno.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Inspirar Confiança",
        "desc": "Reação, 2 PE: aliado em alcance curto repete teste.",
        "pagina": "27"
      },
      {
        "nex": 40,
        "nome": "Estrategista",
        "desc": "Ação padrão, 1 PE por aliado, até INT aliados em alcance curto: ação de movimento extra no próximo turno.",
        "pagina": "27"
      },
      {
        "nex": 65,
        "nome": "Brecha na Guarda",
        "desc": "Uma vez por rodada, reação de 2 PE quando aliado causa dano: você ou aliado em alcance curto faz ataque extra. Alcances das habilidades anteriores passam a médio.",
        "pagina": "27"
      },
      {
        "nex": 99,
        "nome": "Oficial Comandante",
        "desc": "Ação padrão, 5 PE: aliados visíveis em alcance médio recebem ação padrão extra no próximo turno.",
        "pagina": "27"
      }
    ]
  },
  "Guerreiro": {
    "pagina": "27",
    "mecanicaRevisada": true,
    "desc": "10% — Técnica Letal: +2 margem de ameaça em ataques corpo a corpo.\n40% — Revidar: Após bloquear ataque, reação de 2 PE para contra-atacar corpo a corpo.\n65% — Força Opressora: Ao acertar, 1 PE para empurrar ou derrubar gratuitamente. Empurrar: +5 por 10 de dano; derrubar: sucesso permite ataque extra por 1 PE.\n99% — Potência Máxima: Dobre os bônus de Ataque Especial em ataques corpo a corpo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Técnica Letal",
        "desc": "+2 margem de ameaça em ataques corpo a corpo.",
        "pagina": "27"
      },
      {
        "nex": 40,
        "nome": "Revidar",
        "desc": "Após bloquear ataque, reação de 2 PE para contra-atacar corpo a corpo.",
        "pagina": "27"
      },
      {
        "nex": 65,
        "nome": "Força Opressora",
        "desc": "Ao acertar, 1 PE para empurrar ou derrubar gratuitamente. Empurrar: +5 por 10 de dano; derrubar: sucesso permite ataque extra por 1 PE.",
        "pagina": "27"
      },
      {
        "nex": 99,
        "nome": "Potência Máxima",
        "desc": "Dobre os bônus de Ataque Especial em ataques corpo a corpo.",
        "pagina": "27"
      }
    ]
  },
  "Operações Especiais": {
    "pagina": "27",
    "mecanicaRevisada": true,
    "desc": "10% — Iniciativa Aprimorada: +5 Iniciativa e uma ação de movimento extra na primeira rodada.\n40% — Ataque Extra: Uma vez por rodada, 2 PE para atacar novamente ao agredir.\n65% — Surto de Adrenalina: Uma vez por rodada, 5 PE para ação padrão ou movimento extra.\n99% — Sempre Alerta: Ação padrão extra no início do combate.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Iniciativa Aprimorada",
        "desc": "+5 Iniciativa e uma ação de movimento extra na primeira rodada.",
        "pagina": "27"
      },
      {
        "nex": 40,
        "nome": "Ataque Extra",
        "desc": "Uma vez por rodada, 2 PE para atacar novamente ao agredir.",
        "pagina": "27"
      },
      {
        "nex": 65,
        "nome": "Surto de Adrenalina",
        "desc": "Uma vez por rodada, 5 PE para ação padrão ou movimento extra.",
        "pagina": "27"
      },
      {
        "nex": 99,
        "nome": "Sempre Alerta",
        "desc": "Ação padrão extra no início do combate.",
        "pagina": "27"
      }
    ]
  },
  "Tropa de Choque": {
    "pagina": "27",
    "mecanicaRevisada": true,
    "desc": "10% — Casca Grossa: +1 PV por 5% NEX; acrescente VIG à RD do bloqueio.\n40% — Cai Dentro: Reação, 1 PE, inimigo em alcance curto ataca aliado: Vontade contra DT de VIG ou ataque é redirecionado a você se possível; sucesso torna o inimigo imune na cena.\n65% — Duro de Matar: Reação, 2 PE, reduz dano mundano à metade; a partir de NEX 85%, também paranormal.\n99% — Inquebrável: Machucado: +5 Defesa e RD 5. Morrendo: não fica indefeso e pode agir, mantendo as regras de morte.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Casca Grossa",
        "desc": "+1 PV por 5% NEX; acrescente VIG à RD do bloqueio.",
        "pagina": "27"
      },
      {
        "nex": 40,
        "nome": "Cai Dentro",
        "desc": "Reação, 1 PE, inimigo em alcance curto ataca aliado: Vontade contra DT de VIG ou ataque é redirecionado a você se possível; sucesso torna o inimigo imune na cena.",
        "pagina": "27"
      },
      {
        "nex": 65,
        "nome": "Duro de Matar",
        "desc": "Reação, 2 PE, reduz dano mundano à metade; a partir de NEX 85%, também paranormal.",
        "pagina": "27"
      },
      {
        "nex": 99,
        "nome": "Inquebrável",
        "desc": "Machucado: +5 Defesa e RD 5. Morrendo: não fica indefeso e pode agir, mantendo as regras de morte.",
        "pagina": "27"
      }
    ]
  },
  "Atirador de Elite": {
    "pagina": "30",
    "mecanicaRevisada": true,
    "desc": "10% — Mira de Elite: Proficiência em armas de fogo que usam balas longas; some INT ao dano.\n40% — Disparo Letal: Ao mirar, 1 PE: margem de ameaça +2 no próximo ataque até o turno seguinte.\n65% — Disparo Impactante: 2 PE no ataque com arma de fogo: substitua o dano por manobra de derrubar, desarmar, empurrar ou quebrar.\n99% — Atirar para Matar: Crítico com arma de fogo causa dano máximo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Mira de Elite",
        "desc": "Proficiência em armas de fogo que usam balas longas; some INT ao dano.",
        "pagina": "30"
      },
      {
        "nex": 40,
        "nome": "Disparo Letal",
        "desc": "Ao mirar, 1 PE: margem de ameaça +2 no próximo ataque até o turno seguinte.",
        "pagina": "30"
      },
      {
        "nex": 65,
        "nome": "Disparo Impactante",
        "desc": "2 PE no ataque com arma de fogo: substitua o dano por manobra de derrubar, desarmar, empurrar ou quebrar.",
        "pagina": "30"
      },
      {
        "nex": 99,
        "nome": "Atirar para Matar",
        "desc": "Crítico com arma de fogo causa dano máximo.",
        "pagina": "30"
      }
    ]
  },
  "Infiltrador": {
    "pagina": "30",
    "mecanicaRevisada": true,
    "desc": "10% — Ataque Furtivo: Uma vez por rodada, 1 PE: dano extra contra alvo desprevenido ou flanqueado, corpo a corpo ou alcance curto. +1d6, aumentando para 2/3/4d6 nos NEX 40/65/99.\n40% — Gatuno: +5 Atletismo e Crime; pode deslocar-se integralmente ao se esconder.\n65% — Assassinar: Movimento, 3 PE: analise alvo em alcance curto. Até o fim do próximo turno, primeiro ataque furtivo que cause dano dobra dados extras e pode deixar inconsciente ou morrendo (Fortitude DT AGI evita).\n99% — Sombra Fugaz: 3 PE para evitar penalidade de –3d20 ao esconder-se após ação chamativa.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Ataque Furtivo",
        "desc": "Uma vez por rodada, 1 PE: dano extra contra alvo desprevenido ou flanqueado, corpo a corpo ou alcance curto. +1d6, aumentando para 2/3/4d6 nos NEX 40/65/99.",
        "pagina": "30"
      },
      {
        "nex": 40,
        "nome": "Gatuno",
        "desc": "+5 Atletismo e Crime; pode deslocar-se integralmente ao se esconder.",
        "pagina": "30"
      },
      {
        "nex": 65,
        "nome": "Assassinar",
        "desc": "Movimento, 3 PE: analise alvo em alcance curto. Até o fim do próximo turno, primeiro ataque furtivo que cause dano dobra dados extras e pode deixar inconsciente ou morrendo (Fortitude DT AGI evita).",
        "pagina": "30"
      },
      {
        "nex": 99,
        "nome": "Sombra Fugaz",
        "desc": "3 PE para evitar penalidade de –3d20 ao esconder-se após ação chamativa.",
        "pagina": "30"
      }
    ]
  },
  "Médico de Campo": {
    "pagina": "31",
    "mecanicaRevisada": true,
    "desc": "10% — Paramédico: Treinado em Medicina. Com kit, padrão e 2 PE: cure 2d10 PV em você ou adjacente. Nos NEX 40/65/99, +1d10 por +1 PE.\n40% — Equipe de Trauma: Padrão, 2 PE: remova condição adversa de aliado adjacente, exceto morrendo.\n65% — Resgate: Uma vez por rodada, aproxime-se gratuitamente de aliado machucado/morrendo em alcance curto e dentro do deslocamento. Ao curá-lo ou remover condição, ambos ganham +5 Defesa até seu próximo turno; carregar pessoa usa metade dos espaços.\n99% — Reanimação: Uma vez por cena, ação completa e 10 PE: reanime quem morreu na cena, exceto por dano massivo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Paramédico",
        "desc": "Treinado em Medicina. Com kit, padrão e 2 PE: cure 2d10 PV em você ou adjacente. Nos NEX 40/65/99, +1d10 por +1 PE.",
        "pagina": "31"
      },
      {
        "nex": 40,
        "nome": "Equipe de Trauma",
        "desc": "Padrão, 2 PE: remova condição adversa de aliado adjacente, exceto morrendo.",
        "pagina": "31"
      },
      {
        "nex": 65,
        "nome": "Resgate",
        "desc": "Uma vez por rodada, aproxime-se gratuitamente de aliado machucado/morrendo em alcance curto e dentro do deslocamento. Ao curá-lo ou remover condição, ambos ganham +5 Defesa até seu próximo turno; carregar pessoa usa metade dos espaços.",
        "pagina": "31"
      },
      {
        "nex": 99,
        "nome": "Reanimação",
        "desc": "Uma vez por cena, ação completa e 10 PE: reanime quem morreu na cena, exceto por dano massivo.",
        "pagina": "31"
      }
    ]
  },
  "Negociador": {
    "pagina": "31",
    "mecanicaRevisada": true,
    "desc": "10% — Eloquência: Ação completa, 1 PE por alvo em alcance curto: Diplomacia, Enganação ou Intimidação contra Vontade para fascinar, sustentando com ação padrão. Hostis ou em combate têm +5 e repetem teste por rodada; sucesso imuniza por um dia.\n40% — Discurso Motivador: Padrão, 4 PE: você e aliados em alcance curto ganham +1d20 em perícias na cena. NEX 65%: 8 PE para +2d20.\n65% — Eu Conheço um Cara: Uma vez por missão, obtenha favor de contato, a critério do mestre.\n99% — Truque de Mestre: 5 PE: simule habilidade de aliado observada na cena, ignore pré-requisitos mas pague custo dela e use seus próprios valores.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Eloquência",
        "desc": "Ação completa, 1 PE por alvo em alcance curto: Diplomacia, Enganação ou Intimidação contra Vontade para fascinar, sustentando com ação padrão. Hostis ou em combate têm +5 e repetem teste por rodada; sucesso imuniza por um dia.",
        "pagina": "31"
      },
      {
        "nex": 40,
        "nome": "Discurso Motivador",
        "desc": "Padrão, 4 PE: você e aliados em alcance curto ganham +1d20 em perícias na cena. NEX 65%: 8 PE para +2d20.",
        "pagina": "31"
      },
      {
        "nex": 65,
        "nome": "Eu Conheço um Cara",
        "desc": "Uma vez por missão, obtenha favor de contato, a critério do mestre.",
        "pagina": "31"
      },
      {
        "nex": 99,
        "nome": "Truque de Mestre",
        "desc": "5 PE: simule habilidade de aliado observada na cena, ignore pré-requisitos mas pague custo dela e use seus próprios valores.",
        "pagina": "31"
      }
    ]
  },
  "Técnico": {
    "pagina": "31",
    "mecanicaRevisada": true,
    "desc": "10% — Inventário Otimizado: Some INT e FOR para calcular capacidade de carga.\n40% — Remendão: Ação completa, 1 PE: conserte item quebrado até fim da cena. Equipamento geral tem categoria –I.\n65% — Improvisar: Ação completa, 2 PE + 2 PE por categoria: improvise equipamento geral até fim da cena.\n99% — Preparado para Tudo: Movimento, 3 PE por categoria: revele que trouxe um item que não seja arma, respeitando limites de inventário.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Inventário Otimizado",
        "desc": "Some INT e FOR para calcular capacidade de carga.",
        "pagina": "31"
      },
      {
        "nex": 40,
        "nome": "Remendão",
        "desc": "Ação completa, 1 PE: conserte item quebrado até fim da cena. Equipamento geral tem categoria –I.",
        "pagina": "31"
      },
      {
        "nex": 65,
        "nome": "Improvisar",
        "desc": "Ação completa, 2 PE + 2 PE por categoria: improvise equipamento geral até fim da cena.",
        "pagina": "31"
      },
      {
        "nex": 99,
        "nome": "Preparado para Tudo",
        "desc": "Movimento, 3 PE por categoria: revele que trouxe um item que não seja arma, respeitando limites de inventário.",
        "pagina": "31"
      }
    ]
  },
  "Conduíte": {
    "pagina": "34",
    "mecanicaRevisada": true,
    "desc": "10% — Ampliar Ritual: +2 PE para elevar o alcance em uma categoria ou dobrar área.\n40% — Acelerar Ritual: +4 PE, uma vez por rodada: conjure como ação livre.\n65% — Anular Ritual: Gaste PE iguais ao custo do ritual a anular; teste oposto de Ocultismo.\n99% — Canalizar o Medo: Aprenda o ritual Canalizar o Medo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Ampliar Ritual",
        "desc": "+2 PE para elevar o alcance em uma categoria ou dobrar área.",
        "pagina": "34"
      },
      {
        "nex": 40,
        "nome": "Acelerar Ritual",
        "desc": "+4 PE, uma vez por rodada: conjure como ação livre.",
        "pagina": "34"
      },
      {
        "nex": 65,
        "nome": "Anular Ritual",
        "desc": "Gaste PE iguais ao custo do ritual a anular; teste oposto de Ocultismo.",
        "pagina": "34"
      },
      {
        "nex": 99,
        "nome": "Canalizar o Medo",
        "desc": "Aprenda o ritual Canalizar o Medo.",
        "pagina": "34"
      }
    ]
  },
  "Flagelador": {
    "pagina": "34–35",
    "mecanicaRevisada": true,
    "desc": "10% — Poder do Flagelo: Substitua PE por 2 PV por ponto. Os PV gastos assim só retornam por descanso.\n40% — Abraçar a Dor: Reação, 2 PE: reduza dano mundano à metade.\n65% — Absorver Agonia: Ao reduzir inimigo a 0 PV com ritual, receba PE temporários iguais ao círculo.\n99% — Medo Tangível: Aprenda o ritual Medo Tangível.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Poder do Flagelo",
        "desc": "Substitua PE por 2 PV por ponto. Os PV gastos assim só retornam por descanso.",
        "pagina": "34–35"
      },
      {
        "nex": 40,
        "nome": "Abraçar a Dor",
        "desc": "Reação, 2 PE: reduza dano mundano à metade.",
        "pagina": "34–35"
      },
      {
        "nex": 65,
        "nome": "Absorver Agonia",
        "desc": "Ao reduzir inimigo a 0 PV com ritual, receba PE temporários iguais ao círculo.",
        "pagina": "34–35"
      },
      {
        "nex": 99,
        "nome": "Medo Tangível",
        "desc": "Aprenda o ritual Medo Tangível.",
        "pagina": "34–35"
      }
    ]
  },
  "Graduado": {
    "pagina": "35",
    "mecanicaRevisada": true,
    "desc": "10% — Saber Ampliado: Aprenda um ritual adicional de cada novo círculo, fora do limite normal.\n40% — Grimório Ritualístico: Grimório com INT rituais de 1º/2º círculo e mais um a cada novo círculo, fora do limite. Segure o livro e revise com ação completa antes de conjurar. Ocupa 1 espaço; refazer requer dois interlúdios.\n65% — Rituais Eficientes: +5 DT dos rituais.\n99% — Conhecendo o Medo: Aprenda o ritual Conhecendo o Medo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Saber Ampliado",
        "desc": "Aprenda um ritual adicional de cada novo círculo, fora do limite normal.",
        "pagina": "35"
      },
      {
        "nex": 40,
        "nome": "Grimório Ritualístico",
        "desc": "Grimório com INT rituais de 1º/2º círculo e mais um a cada novo círculo, fora do limite. Segure o livro e revise com ação completa antes de conjurar. Ocupa 1 espaço; refazer requer dois interlúdios.",
        "pagina": "35"
      },
      {
        "nex": 65,
        "nome": "Rituais Eficientes",
        "desc": "+5 DT dos rituais.",
        "pagina": "35"
      },
      {
        "nex": 99,
        "nome": "Conhecendo o Medo",
        "desc": "Aprenda o ritual Conhecendo o Medo.",
        "pagina": "35"
      }
    ]
  },
  "Intuitivo": {
    "pagina": "35",
    "mecanicaRevisada": true,
    "desc": "10% — Mente Sã: +5 em testes de resistência contra efeitos paranormais.\n40% — Presença Poderosa: Some PRE ao limite de PE por turno para conjuração, sem elevar DT.\n65% — Inabalável: RD 10 mental e paranormal; quando Vontade reduz dano à metade, sucesso evita todo o dano.\n99% — Presença do Medo: Aprenda o ritual Presença do Medo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Mente Sã",
        "desc": "+5 em testes de resistência contra efeitos paranormais.",
        "pagina": "35"
      },
      {
        "nex": 40,
        "nome": "Presença Poderosa",
        "desc": "Some PRE ao limite de PE por turno para conjuração, sem elevar DT.",
        "pagina": "35"
      },
      {
        "nex": 65,
        "nome": "Inabalável",
        "desc": "RD 10 mental e paranormal; quando Vontade reduz dano à metade, sucesso evita todo o dano.",
        "pagina": "35"
      },
      {
        "nex": 99,
        "nome": "Presença do Medo",
        "desc": "Aprenda o ritual Presença do Medo.",
        "pagina": "35"
      }
    ]
  },
  "Lâmina Paranormal": {
    "pagina": "35",
    "mecanicaRevisada": true,
    "desc": "10% — Lâmina Maldita: Aprenda Amaldiçoar Arma. Se já conhecer, por +1 PE conjure com movimento. Pode usar Ocultismo para atacar com a arma amaldiçoada.\n40% — Gladiador Paranormal: +2 PE temporários por acerto corpo a corpo, limitado na cena ao limite de PE; expiram no fim da cena.\n65% — Conjuração Marcial: Uma vez por rodada, após conjurar ritual com ação padrão, 2 PE para ataque corpo a corpo livre.\n99% — Lâmina do Medo: Aprenda o ritual Lâmina do Medo.",
    "progressao": [
      {
        "nex": 10,
        "nome": "Lâmina Maldita",
        "desc": "Aprenda Amaldiçoar Arma. Se já conhecer, por +1 PE conjure com movimento. Pode usar Ocultismo para atacar com a arma amaldiçoada.",
        "pagina": "35"
      },
      {
        "nex": 40,
        "nome": "Gladiador Paranormal",
        "desc": "+2 PE temporários por acerto corpo a corpo, limitado na cena ao limite de PE; expiram no fim da cena.",
        "pagina": "35"
      },
      {
        "nex": 65,
        "nome": "Conjuração Marcial",
        "desc": "Uma vez por rodada, após conjurar ritual com ação padrão, 2 PE para ataque corpo a corpo livre.",
        "pagina": "35"
      },
      {
        "nex": 99,
        "nome": "Lâmina do Medo",
        "desc": "Aprenda o ritual Lâmina do Medo.",
        "pagina": "35"
      }
    ]
  }
};
export const CORE_FEATURES=[
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-0",
    "nome": "Ataque Especial",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "2 PE ou mais",
    "requisito": "NEX 5%",
    "desc": "+5 no ataque e/ou dano. NEX 25/55/85: 3/4/5 PE para +10/+15/+20, dividindo em parcelas de +5.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-1",
    "nome": "Armamento Pesado",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "FOR 2",
    "desc": "Proficiência com armas pesadas.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-2",
    "nome": "Artista Marcial",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "",
    "desc": "Desarmado: 1d6, letal e ágil; NEX 35%: 1d8, 70%: 1d10.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-3",
    "nome": "Ataque de Oportunidade",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "1 PE",
    "requisito": "",
    "desc": "Reação: ataque corpo a corpo contra inimigo que sai voluntariamente de alcance adjacente.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-4",
    "nome": "Combater com Duas Armas",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "AGI 3; treinado em Luta ou Pontaria",
    "desc": "Ao agredir com duas armas, uma leve, faça dois ataques; –1d20 nos ataques até o próximo turno.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-5",
    "nome": "Combate Defensivo",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "INT 2",
    "desc": "Ao agredir, –1d20 no ataque em troca de +5 Defesa até próximo turno.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-6",
    "nome": "Golpe Demolidor",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "1 PE",
    "requisito": "FOR 2; treinado em Luta",
    "desc": "+2 dados de dano ao quebrar ou atacar objeto.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-7",
    "nome": "Golpe Pesado",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "",
    "desc": "+1 dado de dano corpo a corpo.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-8",
    "nome": "Incansável",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "2 PE",
    "requisito": "",
    "desc": "Uma vez por cena, ação investigativa adicional usando FOR ou AGI.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-9",
    "nome": "Presteza Atlética",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "1 PE",
    "requisito": "",
    "desc": "Ao facilitar investigação com FOR/AGI, sucesso concede +1d20 ao próximo aliado.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-10",
    "nome": "Proteção Pesada",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "NEX 30%",
    "desc": "Proficiência com proteção pesada.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-11",
    "nome": "Reflexos Defensivos",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "AGI 2",
    "desc": "+2 Defesa e testes de resistência.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-12",
    "nome": "Saque Rápido",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "Treinado em Iniciativa",
    "desc": "Sacar/guardar itens como ação livre; com contagem de munição, recarga livre uma vez por rodada.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-13",
    "nome": "Segurar o Gatilho",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "2 PE por ataque já feito",
    "requisito": "NEX 60%",
    "desc": "Após acertar com arma de fogo, ataque novamente o mesmo alvo, pagando custo crescente até errar ou alcançar limite.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-14",
    "nome": "Sentido Tático",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "2 PE",
    "requisito": "INT 2; treinado em Percepção e Tática",
    "desc": "Movimento: acrescente INT à Defesa e resistências na cena.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-15",
    "nome": "Tanque de Guerra",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "Proteção Pesada",
    "desc": "Com proteção pesada, +2 Defesa e RD.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-16",
    "nome": "Tiro Certeiro",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "",
    "requisito": "Treinado em Pontaria",
    "desc": "Some AGI ao dano com arma de fogo ou disparo e ignore penalidade por alvo em combate corpo a corpo.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-17",
    "nome": "Tiro de Cobertura",
    "tipo": "habilidade",
    "classe": "Combatente",
    "custo": "1 PE",
    "requisito": "",
    "desc": "Padrão: Pontaria contra Vontade; falha impede deslocamento e impõe –5 ataque até início do próximo turno. Em área perigosa, alvo pode ganhar +5; efeito de medo.",
    "pagina": "24–26"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-18",
    "nome": "Eclético",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "2 PE",
    "requisito": "NEX 5%",
    "desc": "Considere-se treinado na perícia usada no teste.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-19",
    "nome": "Perito",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "2–5 PE",
    "requisito": "NEX 5%",
    "desc": "Escolha duas perícias treinadas exceto Luta/Pontaria: +1d6 por 2 PE; em NEX 25/55/85, 3/4/5 PE para d8/d10/d12.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-20",
    "nome": "Engenhosidade",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "Eclético +2/+4 PE",
    "requisito": "NEX 40%",
    "desc": "Aumente o custo de Eclético em 2 PE para veterano; NEX 75%: +4 PE para expert.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-21",
    "nome": "Artista Marcial",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "Desarmado: 1d6, letal e ágil; NEX 35%: 1d8, 70%: 1d10.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-22",
    "nome": "Balística Avançada",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "Proficiência em armas de fogo táticas; +2 no dano com armas de fogo.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-23",
    "nome": "Conhecimento Aplicado",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "2 PE",
    "requisito": "INT 2",
    "desc": "Use INT no teste de perícia, exceto Luta/Pontaria.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-24",
    "nome": "Hacker",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "Treinado em Tecnologia",
    "desc": "+5 para invadir sistemas; pode realizar a invasão como ação completa.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-25",
    "nome": "Mãos Rápidas",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "1 PE",
    "requisito": "AGI 3; treinado em Crime",
    "desc": "Teste de Crime como ação livre.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-26",
    "nome": "Mochila de Utilidades",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "Escolha item que não seja arma; categoria –I e espaço –1.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-27",
    "nome": "Movimento Tático",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "1 PE",
    "requisito": "Treinado em Atletismo",
    "desc": "Ignore penalidades de escalada e terreno difícil no turno.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-28",
    "nome": "Na Trilha Certa",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "1 PE ou mais",
    "requisito": "",
    "desc": "Após encontrar pista com sucesso, pague 1 PE para +1d20 no próximo teste de pista; bônus acumulável com custo crescente.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-29",
    "nome": "Nerd",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "2 PE",
    "requisito": "",
    "desc": "Uma vez por cena, Atualidades DT 20 para obter informação útil.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-30",
    "nome": "Ninja Urbano",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "Proficiência em armas táticas corpo a corpo e de disparo; +2 dano com elas.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-31",
    "nome": "Pensamento Ágil",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "2 PE",
    "requisito": "",
    "desc": "Uma vez por rodada de investigação, ação extra para procurar pistas.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-32",
    "nome": "Perito em Explosivos",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "Some INT à DT de resistência de seus explosivos; exclua até INT alvos.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-33",
    "nome": "Primeira Impressão",
    "tipo": "habilidade",
    "classe": "Especialista",
    "custo": "",
    "requisito": "",
    "desc": "+2d20 no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição da cena.",
    "pagina": "28–30"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-34",
    "nome": "Escolhido pelo Outro Lado",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "NEX 5%",
    "desc": "Aprenda 3 rituais de 1º círculo e mais um por avanço de NEX. Novos círculos nos NEX 25/55/85; fora do limite normal de rituais.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-35",
    "nome": "Camuflar Ocultismo",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "+2 PE",
    "requisito": "",
    "desc": "Oculte símbolos como ação livre; com +2 PE conjure sem gestos/componentes. Detectar: Ocultismo DT 25.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-36",
    "nome": "Criar Selo Paranormal",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "Custo do ritual",
    "requisito": "",
    "desc": "Ação de interlúdio e PE do ritual para criar selo; máximo PRE selos.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-37",
    "nome": "Envolto em Mistério",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "+5 Enganação e Intimidação contra quem não é treinado em Ocultismo.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-38",
    "nome": "Especialista em Elemento",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Escolha elemento: +2 DT de seus rituais.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-39",
    "nome": "Ferramentas Paranormais",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Um item paranormal tem categoria –I e pode ser ativado sem gastar PE.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-40",
    "nome": "Fluxo de Poder",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "NEX 60%",
    "desc": "Sustente dois rituais com uma ação livre, pagando ambos os custos.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-41",
    "nome": "Guiado pelo Paranormal",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "2 PE",
    "requisito": "",
    "desc": "Uma vez por cena, ação investigativa extra.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-42",
    "nome": "Identificação Paranormal",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "+10 em Ocultismo para identificar criaturas, objetos e rituais.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-43",
    "nome": "Improvisar Componentes",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Uma vez por cena, ação completa e Investigação DT 15 para achar componentes de um elemento, se houver a critério do mestre.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-44",
    "nome": "Intuição Paranormal",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Ao facilitar investigação, use INT ou PRE conforme a habilidade.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-45",
    "nome": "Mestre em Elemento",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "NEX 45%; Especialista no mesmo elemento",
    "desc": "Rituais do elemento escolhido custam –1 PE.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-46",
    "nome": "Ritual Potente",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "INT 2",
    "desc": "Some INT ao dano ou cura dos rituais.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-47",
    "nome": "Ritual Predileto",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Escolha ritual conhecido; –1 PE no custo, cumulativo com outras reduções.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-48",
    "nome": "Tatuagem Ritualística",
    "tipo": "habilidade",
    "classe": "Ocultista",
    "custo": "",
    "requisito": "",
    "desc": "Rituais pessoais que têm você como alvo custam –1 PE.",
    "pagina": "32–34"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-49",
    "nome": "Transcender",
    "tipo": "habilidade",
    "classe": "",
    "custo": "",
    "requisito": "",
    "desc": "Adquira poder paranormal, sem receber o aumento de SAN daquele avanço. Pode repetir.",
    "pagina": "24–35"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-50",
    "nome": "Treinamento em Perícia",
    "tipo": "habilidade",
    "classe": "",
    "custo": "",
    "requisito": "",
    "desc": "Escolha duas perícias para treinar; NEX 35% permite veterano, 70% expert. Pode repetir.",
    "pagina": "24–35"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-51",
    "nome": "Aumento de Atributo",
    "tipo": "habilidade",
    "classe": "",
    "custo": "",
    "requisito": "NEX 20%, 50%, 80% ou 95%",
    "desc": "+1 em atributo escolhido, máximo 5.",
    "pagina": "24–35"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-52",
    "nome": "Grau de Treinamento",
    "tipo": "habilidade",
    "classe": "",
    "custo": "",
    "requisito": "NEX 35% ou 70%",
    "desc": "Eleve perícias treinadas para veterano (35%) ou expert (70%); quantidade: Combatente 2+INT, Especialista 5+INT, Ocultista 3+INT.",
    "pagina": "24–35"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-53",
    "nome": "Versatilidade",
    "tipo": "habilidade",
    "classe": "",
    "custo": "",
    "requisito": "NEX 50%",
    "desc": "Escolha um poder de classe ou primeira habilidade de outra trilha da mesma classe.",
    "pagina": "24–35"
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-54",
    "tipo": "poderParanormal",
    "elemento": "Variável",
    "nome": "Aprender Ritual",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Aprenda ritual de 1º círculo; NEX 45% permite 2º, 75% permite 3º. Pode trocar um conhecido ou repetir o poder, respeitando limite de INT."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-55",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Resistir a Conhecimento",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "RD 10 contra dano de Conhecimento.\nAfinidade: RD 20 contra o elemento."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-56",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Resistir a Energia",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "RD 10 contra dano de Energia.\nAfinidade: RD 20 contra o elemento."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-57",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Resistir a Morte",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "RD 10 contra dano de Morte.\nAfinidade: RD 20 contra o elemento."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-58",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Resistir a Sangue",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "RD 10 contra dano de Sangue.\nAfinidade: RD 20 contra o elemento."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-59",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Expansão de Conhecimento",
    "requisito": "Conhecimento 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "Escolha poder de outra classe, respeitando pré-requisitos.\nAfinidade: Escolha mais um poder de outra classe."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-60",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Percepção Paranormal",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Ao buscar pistas, repita um dado inferior a 10 e aceite o novo resultado.\nAfinidade: Repita até dois dados."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-61",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Precognição",
    "requisito": "Conhecimento 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "+2 Defesa e testes de resistência.\nAfinidade: Imune a desprevenido."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-62",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Sensitivo",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "+5 Diplomacia, Intimidação e Intuição.\nAfinidade: Oponente sofre –1d20 em testes opostos dessas perícias."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-63",
    "tipo": "poderParanormal",
    "elemento": "Conhecimento",
    "nome": "Visão do Oculto",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "+5 Percepção e visão no escuro.\nAfinidade: Ignore camuflagem."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-64",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Afortunado",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Uma vez por rolagem, repita resultado 1 em dado que não seja d20.\nAfinidade: Também pode repetir um resultado 1 em d20 por teste."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-65",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Campo Protetor",
    "requisito": "Energia 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "Ao esquivar, 1 PE para +5 Defesa.\nAfinidade: Também +5 Reflexos; sucesso que reduziria dano à metade evita todo o dano até próximo turno."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-66",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Causalidade Fortuita",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Reduza DT de busca de pistas em 5 até encontrar a pista.\nAfinidade: Redução passa a valer sempre."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-67",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Golpe de Sorte",
    "requisito": "Energia 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "+1 margem de ameaça.\nAfinidade: +1 multiplicador de crítico."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-68",
    "tipo": "poderParanormal",
    "elemento": "Energia",
    "nome": "Manipular Entropia",
    "requisito": "Energia 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "2 PE: outro ser em alcance curto repete um dado.\nAfinidade: Escolha quais dados serão repetidos."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-69",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Encarar a Morte",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "+1 limite de PE em cena de ação, sem elevar DT.\nAfinidade: Bônus total +3."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-70",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Escapar da Morte",
    "requisito": "Morte 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "Uma vez por cena, dano que o deixaria com 0 PV deixa com 1, exceto dano massivo.\nAfinidade: Evite todo o dano; contra dano massivo, permaneça com 1 PV."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-71",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Potencial Aprimorado",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "+1 PE por 5% NEX.\nAfinidade: Bônus total +2 PE por 5% NEX."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-72",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Potencial Reaproveitado",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Uma vez por rodada, sucesso em resistência concede 2 PE temporários cumulativos, até fim da cena.\nAfinidade: Receba 3 PE."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-73",
    "tipo": "poderParanormal",
    "elemento": "Morte",
    "nome": "Surto Temporal",
    "requisito": "Morte 2",
    "custo": "",
    "pagina": "114–116",
    "desc": "Uma vez por cena, 3 PE para ação padrão extra no turno.\nAfinidade: Uma vez por turno."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-74",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Anatomia Insana",
    "requisito": "Sangue 2",
    "custo": "",
    "pagina": "114–116",
    "desc": "50% de chance de ignorar dano extra de crítico ou ataque furtivo.\nAfinidade: Imune ao dano extra."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-75",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Arma de Sangue",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "Movimento e 2 PE: crie arma simples leve corpo a corpo, 1d6 Sangue, sem ocupar mãos; uma vez por turno, 1 PE para ataque adicional ao agredir. Dura a cena.\nAfinidade: Arma permanente; dano 1d10."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-76",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Sangue de Ferro",
    "requisito": "",
    "custo": "",
    "pagina": "114–116",
    "desc": "+2 PV por 5% NEX.\nAfinidade: +5 Fortitude e imunidade a veneno/doença."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-77",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Sangue Fervente",
    "requisito": "Sangue 2",
    "custo": "",
    "pagina": "114–116",
    "desc": "Ao ficar machucado, +1 AGI e FOR.\nAfinidade: Bônus +2."
  },
  {
    "fonte": "Livro Básico v1.3",
    "bibliotecaOrigem": "pj-op-official-index",
    "mecanicaRevisada": true,
    "id": "op-core-power-78",
    "tipo": "poderParanormal",
    "elemento": "Sangue",
    "nome": "Sangue Vivo",
    "requisito": "Sangue 1",
    "custo": "",
    "pagina": "114–116",
    "desc": "Ao ficar machucado pela primeira vez na cena, cura acelerada 2 até sair da condição ou terminar cena.\nAfinidade: Cura acelerada 5."
  }
];
export function enrichCoreFeature(e){if(e.fonte!=='Livro Básico v1.3')return e;const extra=e.tipo==='origem'?origins[e.nome]:e.tipo==='trilha'?trails[e.nome]:null;return extra?{...e,...extra}:e;}
