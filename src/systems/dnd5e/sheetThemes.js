// Aparência por personagem; não interfere nos dados de regras ou no tema global.
export const DND_SHEET_THEMES = [
  {
    "id": "classic",
    "name": "D&D Clássico",
    "subtitle": "Pergaminho e brasão",
    "symbol": "✦",
    "swatches": [
      "#f6ebd5",
      "#fff9ed",
      "#8e2f24"
    ]
  },
  {
    "id": "underdark",
    "name": "Umbreterra",
    "subtitle": "Obsidiana e cristais",
    "symbol": "◇",
    "swatches": [
      "#181724",
      "#242334",
      "#c8a4ff"
    ]
  },
  {
    "id": "strahd",
    "name": "Maldição de Strahd",
    "subtitle": "Gótico de Baróvia",
    "symbol": "♜",
    "swatches": [
      "#171318",
      "#251e25",
      "#f1a1a9"
    ]
  },
  {
    "id": "eberron",
    "name": "Eberron",
    "subtitle": "Arcano-industrial",
    "symbol": "ϟ",
    "swatches": [
      "#dfe8e5",
      "#f4f8f3",
      "#17616c"
    ]
  },
  {
    "id": "baldurs-gate",
    "name": "Baldur’s Gate",
    "subtitle": "Códice da Costa da Espada",
    "symbol": "♜",
    "swatches": [
      "#161d27",
      "#232b38",
      "#f1ce86"
    ]
  }
];
export const normalizeDndTheme=value=>DND_SHEET_THEMES.some(t=>t.id===value)?value:'classic';
