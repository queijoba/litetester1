// Aparência por personagem; não interfere nos dados de regras ou no tema global.
export const DND_SHEET_THEMES = [
  {
    "id": "classic",
    "name": "Forgotten Realms",
    "subtitle": "Faerûn · pergaminho e verde arcano",
    "symbol": "✦",
    "swatches": ["#e4e4cf", "#fcf8ea", "#285747"]
  },
  {
    "id": "underdark",
    "name": "Umbraterra",
    "subtitle": "Cavernas · bioluminescência",
    "symbol": "◇",
    "swatches": ["#0e1520", "#1a2532", "#79dddb"]
  },
  {
    "id": "strahd",
    "name": "Maldição de Strahd",
    "subtitle": "Gótico de Baróvia",
    "symbol": "♜",
    "swatches": ["#171317", "#271e25", "#f2a6ac"]
  },
  {
    "id": "eberron",
    "name": "Eberron",
    "subtitle": "Oficina arcana · latão e vapor",
    "symbol": "ϟ",
    "swatches": ["#1c2526", "#283331", "#f2cc91"]
  },
  {
    "id": "baldurs-gate",
    "name": "Baldur’s Gate",
    "subtitle": "Costa da Espada · azul e âmbar",
    "symbol": "♜",
    "swatches": ["#111c2a", "#203043", "#f3cc84"]
  }
];
export const normalizeDndTheme=value=>DND_SHEET_THEMES.some(t=>t.id===value)?value:'classic';

// Os cinco modelos têm geometria e composição próprias, além da paleta.
export const DND_SHEET_LAYOUTS = {
  "classic": {
    "layout": "Brasões de Faerûn",
    "shape": "M8 7H112V64Q112 91 60 109Q8 91 8 64Z",
    "inner": "M14 13H106V64Q106 87 60 102Q14 87 14 64Z"
  },
  "underdark": {
    "layout": "Constelação ao redor do retrato",
    "shape": "M60 3L112 29V81L60 107L8 81V29Z",
    "inner": "M60 12L104 34V76L60 98L16 76V34Z"
  },
  "strahd": {
    "layout": "Medalhões góticos",
    "shape": "M60 3Q109 31 109 68A49 42 0 0 1 11 68Q11 31 60 3Z",
    "inner": "M60 12Q101 35 101 68A41 34 0 0 1 19 68Q19 35 60 12Z"
  },
  "eberron": {
    "layout": "Painel modular de artífice",
    "shape": "M12 6H101L114 19V88L103 103H6V20Z",
    "inner": "M17 12H97L108 24V86L100 97H12V24Z"
  },
  "baldurs-gate": {
    "layout": "Escudos e HUD de aventureiro",
    "shape": "M60 4L108 15V59Q108 91 60 108Q12 91 12 59V15Z",
    "inner": "M60 12L100 22V59Q100 85 60 99Q20 85 20 59V22Z"
  }
};

