import type {ReactNode} from 'react';
const paths={
  "menu": "M4 6h16M4 12h16M4 18h16",
  "close": "M6 6l12 12M18 6 6 18",
  "plus": "M12 5v14M5 12h14",
  "minus": "M5 12h14",
  "previous": "m15 5-7 7 7 7",
  "next": "m9 5 7 7-7 7",
  "down": "m6 9 6 6 6-6",
  "up": "m6 15 6-6 6 6",
  "download": "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  "external": "M13 4h7v7M20 4l-9 9M10 4H4v16h16v-6",
  "expand": "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  "restore": "M9 4v5H4m11-5v5h5M4 15h5v5m11-5h-5v5",
  "info": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 11v6M12 7v.1",
  "check": "m5 12 4 4L19 6",
  "fit": "M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M8 12h8",
  "sort": "m8 9 4-4 4 4m-8 6 4 4 4-4",
  "copy": "M8 8h12v12H8zM4 16V4h12",
  "search": "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6",
  "minimize": "M5 18h14",
  "maximize": "M5 5h14v14H5z",
  "restoreWindow": "M8 8h12v12H8zM4 16V4h12"
} as const;
export type IconName=keyof typeof paths;
export const iconCatalog=[
  {
    "id": "menu",
    "pt": "Abrir menu",
    "en": "Open menu",
    "description": "Abre a navegação lateral."
  },
  {
    "id": "close",
    "pt": "Fechar",
    "en": "Close",
    "description": "Fecha painel ou visualizador."
  },
  {
    "id": "plus",
    "pt": "Aumentar zoom",
    "en": "Zoom in",
    "description": "Aumenta escala ou expande grupo."
  },
  {
    "id": "minus",
    "pt": "Diminuir zoom",
    "en": "Zoom out",
    "description": "Reduz escala ou recolhe grupo."
  },
  {
    "id": "previous",
    "pt": "Anterior",
    "en": "Previous",
    "description": "Página ou figura anterior."
  },
  {
    "id": "next",
    "pt": "Próxima",
    "en": "Next",
    "description": "Página ou figura seguinte."
  },
  {
    "id": "down",
    "pt": "Expandir opções",
    "en": "Expand options",
    "description": "Abre opções ou ordena descendente."
  },
  {
    "id": "up",
    "pt": "Recolher opções",
    "en": "Collapse options",
    "description": "Recolhe opções ou ordena ascendente."
  },
  {
    "id": "download",
    "pt": "Baixar arquivo original",
    "en": "Download original file",
    "description": "Baixa arquivo autorizado; seta sobre bandeja."
  },
  {
    "id": "external",
    "pt": "Abrir em nova aba",
    "en": "Open in new tab",
    "description": "Abre destino em outra aba."
  },
  {
    "id": "expand",
    "pt": "Tela cheia",
    "en": "Full screen",
    "description": "Amplia ou entra em tela cheia."
  },
  {
    "id": "restore",
    "pt": "Sair da tela cheia",
    "en": "Exit full screen",
    "description": "Restaura exibição interna."
  },
  {
    "id": "info",
    "pt": "Informações",
    "en": "Information",
    "description": "Fonte, legenda e metodologia."
  },
  {
    "id": "check",
    "pt": "Selecionado",
    "en": "Selected",
    "description": "Indica opção ativa."
  },
  {
    "id": "fit",
    "pt": "Ajustar à tela",
    "en": "Fit to screen",
    "description": "Restaura escala de referência."
  },
  {
    "id": "sort",
    "pt": "Ordenar",
    "en": "Sort",
    "description": "Ordena coluna."
  },
  {
    "id": "copy",
    "pt": "Copiar",
    "en": "Copy",
    "description": "Copia conteúdo."
  },
  {
    "id": "search",
    "pt": "Buscar",
    "en": "Search",
    "description": "Localiza conteúdo."
  },
  {
    "id": "minimize",
    "pt": "Minimizar",
    "en": "Minimize",
    "description": "Reservado para janelas gerenciadas."
  },
  {
    "id": "maximize",
    "pt": "Maximizar",
    "en": "Maximize",
    "description": "Reservado para janelas gerenciadas."
  },
  {
    "id": "restoreWindow",
    "pt": "Restaurar janela",
    "en": "Restore window",
    "description": "Reservado para janelas gerenciadas."
  }
] as const;
const legacy:Record<string,IconName>={'×':'close','−':'minus','+':'plus','‹':'previous','›':'next','⛶':'expand','ⓘ':'info','↓':'download','↗':'external','⌄':'down','✓':'check','↑':'up','↕':'sort'};
export function LcrIcon({name}:{name:IconName}){return <svg className="lcr-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name]}/></svg>}
export function iconSymbol(symbol:string):ReactNode{const name=legacy[symbol];return name?<LcrIcon name={name}/>:symbol}
