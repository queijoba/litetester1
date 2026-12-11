// Parâmetros e resumos de mecânicas de consulta, revisados nos PDFs AS01, AS02, AS04, AS06 e AS07.
const mechanics={
  "passagem de conhecimento": {
    "circulo": 2,
    "pagina": "48–49",
    "execucao": "Completa",
    "alcance": "Toque",
    "area": "1 pessoa",
    "duracao": "Cena",
    "resistencia": "Vontade evita",
    "custo": "3 PE",
    "efeitoNormal": "Escolha entre ocupar o corpo, deixando o seu inconsciente, ou trocar as duas consciências. Cada mente usa sua ficha com AGI, FOR e VIG do corpo ocupado. Na ocupação, o alvo pode recuperar controle com Vontade por turno; na troca completa, não há novo teste. Morte de corpo pode matar a mente ocupante ou prender a outra consciência. Regra multielemental: cumpra requisitos de ambas as entidades e afinidade com ao menos uma.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Curto, 1 dia; na ocupação, teste de retorno uma vez por dia ou cena, o que for maior."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Médio, permanente; ocupação permite teste de retorno uma vez por ano. 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true,
    "requisito": "Requisitos de Sangue e Conhecimento; afinidade com ao menos um"
  },
  "passagem de conhecimento expandido": {
    "circulo": 4,
    "pagina": "50–51",
    "execucao": "1 dia",
    "alcance": "Curto",
    "area": "2–10 pessoas, número par",
    "duracao": "Permanente",
    "resistencia": "Sem teste indicado no cabeçalho",
    "custo": "10 PE",
    "efeitoNormal": "Dois grupos trocam consciências conforme intenções; cada pessoa assume atributos e habilidades do corpo novo. Caixões opcionais ficam inacessíveis por 1d6+1 dias; abertura prematura gera Anulado. Memórias retornam gradualmente; enlouquecendo, insano ou perturbado: 1d4, resultado 1 perde controle por 1d4 rodadas. Retorno exige repetir presencialmente; morte da consciência é definitiva.",
    "formas": [],
    "mecanicaRevisada": true,
    "requisito": "Conhecer Passagem de Conhecimento; requisitos multielementais e afinidade com ao menos um"
  },
  "mapa sanguineo": {
    "circulo": 2,
    "pagina": "65",
    "execucao": "Padrão",
    "alcance": "Toque",
    "area": "1 superfície",
    "duracao": "Cena",
    "resistencia": "Vontade evita",
    "custo": "3 PE",
    "efeitoNormal": "Mapa mostra em tempo real seres num raio de 1 km da superfície. Cada ser pode resistir.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Também revela estado de PV: ileso 100%, ferido 51–99%, machucado 1–50%, morrendo 0 PV/condição."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Inclui estado de PV, sentimentos e intenções a critério do mestre; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  "capturar momento": {
    "circulo": 2,
    "pagina": "66",
    "execucao": "Padrão",
    "alcance": "Médio",
    "area": "Esfera de raio 18m",
    "duracao": "Permanente até dissipar",
    "resistencia": "Sem teste indicado no cabeçalho",
    "custo": "3 PE",
    "efeitoNormal": "Marca invisível registra áudio e imagem da área. Percepção da marca: Intuição ou Ocultismo contra DT. Ação padrão para acompanhar à distância, máximo 3 marcas, quarta substitui uma; dissipar ação livre.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Ação padrão detona marca; 4d8 Morte a seres captados, Fortitude metade."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Detonação 8d8 Morte; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  "labirinto mental": {
    "circulo": 2,
    "pagina": "66",
    "execucao": "Padrão",
    "alcance": "Médio",
    "area": "1 pessoa",
    "duracao": "1d4 rodadas",
    "resistencia": "Vontade evita",
    "custo": "3 PE",
    "efeitoNormal": "Alvo gasta ações deslocando-se aleatoriamente. Repete Vontade no começo de cada turno para encerrar.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Alcance longo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Alcance longo, duração cena, mantém novos testes por turno; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  "rajada caotica": {
    "circulo": 2,
    "pagina": "67",
    "execucao": "Padrão",
    "alcance": "Médio",
    "area": "1 ser",
    "duracao": "Instantânea",
    "resistencia": "Reflexos reduz à metade",
    "custo": "3 PE",
    "efeitoNormal": "8d6 Energia.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "8d8 Energia."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "8d10 Energia, duração cena; ação padrão nos turnos seguintes gera nova rajada; 3º círculo."
      }
    ],
    "mecanicaRevisada": true
  },
  "backup": {
    "circulo": 2,
    "pagina": "68",
    "execucao": "Completa",
    "alcance": "Curto",
    "area": "Chamariz em espaço vazio",
    "duracao": "1 dia",
    "resistencia": "Sem teste indicado no cabeçalho",
    "custo": "3 PE",
    "efeitoNormal": "Cria cópia de Energia com movimento simples e uma frase. Até 5 km, reação permite trocar de posição ao perder 2d4 SAN. Qualquer dano à cópia ou sair do raio dissipa.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 3,
        "total": 6,
        "efeito": "Permanente. Ação padrão cobrindo olhos/ouvidos alterna sentidos; conjurador fica cego, surdo e pasmo durante uso; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 7,
        "total": 10,
        "efeito": "Como Discente, fala pela cópia e escolhe aparência conhecida; ao trocar, pode dissipar e causar 6d6 Energia em alcance curto de ambos os pontos (Reflexos metade); 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  "hesitacao forcada": {
    "circulo": 1,
    "pagina": "72",
    "execucao": "Padrão",
    "alcance": "Curto",
    "area": "1 pessoa",
    "duracao": "Sustentada",
    "resistencia": "Vontade parcial",
    "custo": "1 PE",
    "efeitoNormal": "No início do turno, falha em Vontade obriga rerrolar maior dado de cada teste até fim do turno; dois sucessos consecutivos encerram.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 2,
        "total": 3,
        "efeito": "1 ser; quem não resistiu não pode agir hostilmente contra conjurador; 2º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 5,
        "total": 6,
        "efeito": "Vontade anula; alvo rerrola menor dado e mantém novo resultado; deve usar reação para interceptar ataque contra aliado adjacente. Involuntário pode resistir no início do turno; 3º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  },
  "vampirismo": {
    "circulo": 2,
    "pagina": "76–77",
    "execucao": "Completa",
    "alcance": "Toque",
    "area": "1 pessoa viva ou morta",
    "duracao": "Cena",
    "resistencia": "Sem teste indicado no cabeçalho",
    "custo": "3 PE",
    "efeitoNormal": "Corpo pode ser usado uma única vez como refeição paranormal. Uma pessoa gasta 1 minuto para consumir vasos, cada tipo apenas uma vez. Até fim da cena: visão +5 ataque; audição escolhe ritual de 1º círculo conhecido pelo alvo; paladar cura 2d8+2 PV; olfato +5 rastrear ser ligado ao alvo; tato recebe treinamento em uma perícia do alvo, ou +2 se já treinado.",
    "formas": [
      {
        "nome": "Discente",
        "adicional": 5,
        "total": 8,
        "efeito": "Visão/olfato +10; audição ritual de 2º círculo; paladar 3d8+3 PV; tato veterano em perícia que alvo seja veterano, ou +2 se já veterano; 3º círculo."
      },
      {
        "nome": "Verdadeiro",
        "adicional": 10,
        "total": 13,
        "efeito": "Visão/olfato +15; audição ritual de 3º círculo; paladar 4d8+4 PV; tato expert em perícia que alvo seja expert, ou +2 se já expert; 4º círculo e afinidade."
      }
    ],
    "mecanicaRevisada": true
  }
};
export function enrichArchiveRitual(entry){if(entry.tipo!=='ritual'||!entry.fonte?.startsWith('Arquivos Secretos'))return entry;const key=entry.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const d=mechanics[key];return d?{...entry,...d,desc:[d.efeitoNormal,...d.formas.map(v=>v.nome+' (+'+v.adicional+' PE): '+v.efeito)].join('\n')}:entry;}
