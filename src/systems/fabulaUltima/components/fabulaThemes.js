// Visual themes only: original decorative artwork, no game mechanics or imported sprites.
export const FABULA_THEMES=[
  {
    "id": "classic",
    "name": "Clássico PDF",
    "group": "Atlas e clássico",
    "caption": "Ficha original • leitura limpa",
    "symbol": "diamond",
    "focus": "identity",
    "colors": [],
    "dice": []
  },
  {
    "id": "natural",
    "name": "Natural Abyss",
    "group": "Atlas e clássico",
    "caption": "Diário de expedição • laços e relíquias",
    "symbol": "compass",
    "focus": "bonds",
    "colors": [
      "#ddd1a8",
      "#f5ecd2",
      "#302d1f",
      "#414e31",
      "#595a43",
      "#897c50",
      "#fff8e6",
      "#e8dabb",
      "#8c632b",
      "#45563b",
      "#fff2cc"
    ],
    "dice": [
      "#9a7952",
      "#738b67",
      "#638a91",
      "#c59d4d"
    ]
  },
  {
    "id": "high",
    "name": "Alta Fantasia",
    "group": "Atlas e clássico",
    "caption": "Brasão heroico • classes e poderes",
    "symbol": "sword",
    "focus": "classes",
    "colors": [
      "#162b32",
      "#233b43",
      "#f8edce",
      "#ffe4a0",
      "#d9d2b6",
      "#af955a",
      "#182d35",
      "#304951",
      "#ecc76e",
      "#3b5146",
      "#fff3d4"
    ],
    "dice": [
      "#bda3db",
      "#5fafe0",
      "#64c6a1",
      "#ecc76e"
    ]
  },
  {
    "id": "techno",
    "name": "Tecnomagia",
    "group": "Atlas e clássico",
    "caption": "Magitek • recursos e magia",
    "symbol": "circuit",
    "focus": "resources",
    "colors": [
      "#111820",
      "#202a34",
      "#edf1f5",
      "#9be2eb",
      "#bdcbd4",
      "#57717a",
      "#111a23",
      "#293946",
      "#e2c18a",
      "#263944",
      "#f1f6f9"
    ],
    "dice": [
      "#c19cea",
      "#6ed3f2",
      "#7fd3bd",
      "#eac17b"
    ]
  },
  {
    "id": "delta1",
    "name": "Deltarune • Capítulo 1",
    "group": "Deltarune",
    "caption": "Dark World • naipes e fantasia",
    "symbol": "spade",
    "focus": "attributes",
    "colors": [
      "#100d1e",
      "#09080f",
      "#f8f5ff",
      "#c6b2ff",
      "#c9bfdb",
      "#b0a0d0",
      "#08070d",
      "#211933",
      "#ffe36b",
      "#2f2348",
      "#fff"
    ],
    "dice": [
      "#b877f7",
      "#5b95f4",
      "#78e28b",
      "#ffe16b"
    ]
  },
  {
    "id": "delta2",
    "name": "Deltarune • Capítulo 2",
    "group": "Deltarune",
    "caption": "Cyber World • grade e neon",
    "symbol": "chip",
    "focus": "magic",
    "colors": [
      "#0a1023",
      "#080b16",
      "#f5faff",
      "#55eafa",
      "#c2d1ec",
      "#6d56aa",
      "#060a15",
      "#192544",
      "#ffef48",
      "#151c37",
      "#fff"
    ],
    "dice": [
      "#ff67e8",
      "#3ae8ff",
      "#73f77e",
      "#ffed42"
    ]
  },
  {
    "id": "delta3",
    "name": "Deltarune • Capítulo 3",
    "group": "Deltarune",
    "caption": "TV World • placar e canais",
    "symbol": "tv",
    "focus": "equipment",
    "colors": [
      "#170e12",
      "#09090a",
      "#fff8e8",
      "#ffe45c",
      "#d6c8be",
      "#e2a54d",
      "#080809",
      "#312419",
      "#ffe45c",
      "#55352a",
      "#fff"
    ],
    "dice": [
      "#ff7b9f",
      "#6fcafa",
      "#78e39c",
      "#ffe04b"
    ]
  },
  {
    "id": "delta4",
    "name": "Deltarune • Capítulo 4",
    "group": "Deltarune",
    "caption": "Santuário • vitrais e profecia",
    "symbol": "window",
    "focus": "identity",
    "colors": [
      "#101b29",
      "#0b111b",
      "#f5f3ff",
      "#d9c7ff",
      "#b9c9dc",
      "#8b94bb",
      "#080e17",
      "#202d45",
      "#f1c984",
      "#28364c",
      "#fff"
    ],
    "dice": [
      "#d3a2ee",
      "#8eaeed",
      "#89d4cf",
      "#efcb7a"
    ]
  },
  {
    "id": "delta5",
    "name": "Deltarune • Capítulo 5",
    "group": "Deltarune",
    "caption": "Reino das Flores • jardim e laços",
    "symbol": "flower",
    "focus": "bonds",
    "colors": [
      "#1a241a",
      "#0b160f",
      "#fff8e8",
      "#ffe185",
      "#d3ddc1",
      "#a3b96a",
      "#07130c",
      "#253b22",
      "#ffb9cf",
      "#32492a",
      "#fff"
    ],
    "dice": [
      "#ff8fbd",
      "#7ac5f2",
      "#97e379",
      "#ffdd62"
    ]
  }
];
export const THEME_SYMBOLS={"diamond":"M12 2 22 12 12 22 2 12Z M12 2v20M2 12h20","compass":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M16 8l-2 6-6 2 2-6Z M12 2v3m0 14v3M2 12h3m14 0h3","sword":"M4 20l3-3 3 3-3 3Z M7 17 17 4l5-2-2 5-10 13M5 13l7 7","circuit":"M3 3h7v7H3z M14 14h7v7h-7z M7 10v7h7 M10 7h7v7","spade":"M12 2C8 7 2 10 2 15s6 6 10 1c4 5 10 4 10-1S16 7 12 2Z M12 15v6M8 22h8","chip":"M5 5h14v14H5z M9 9h6v6H9z M8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3m14-8h3m-3 8h3","tv":"M2 6h20v14H2z M5 9h14v8H5z M7 2l5 4 5-4M8 22h8","window":"M4 22V10a8 8 0 0 1 16 0v12Z M12 2v20M4 12h16M4 18l8-6 8 6","flower":"M12 8C4-1 0 10 7 12-2 17 7 24 12 17c5 7 14 0 5-5 7-2 3-13-5-4Z M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z"};
export const getFabulaTheme=id=>FABULA_THEMES.find(t=>t.id===id)||FABULA_THEMES[0];
const variables=['paper','panel','ink','heading','muted','line','field','soft','gold','bar','bar-ink'];
export function fabulaThemeVars(t){return Object.fromEntries([...t.colors.map((c,i)=>['--fu-'+variables[i],c]),...t.dice.map((c,i)=>['--fu-die-d'+(6+i*2),c])]);}
// Rasterize original polyhedral faces onto a 25 x 25 pixel grid; preserve original facet geometry.
function inside(x,y,pts){let hit=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
export function pixelFace(points){const pts=points.split(' ').map(p=>p.split(',').map(Number));let d='';for(let y=0;y<25;y++){let start=-1;for(let x=0;x<=25;x++){const yes=x<25&&inside(x*4+2,y*4+2,pts);if(yes&&start<0)start=x;if(!yes&&start>=0){d+='M'+(start*4)+' '+(y*4)+'h'+((x-start)*4)+'v4h-'+((x-start)*4)+'z';start=-1;}}}return d;}
