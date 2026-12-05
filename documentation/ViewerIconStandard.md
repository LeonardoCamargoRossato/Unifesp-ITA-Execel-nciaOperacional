# LCR viewer and icon standard — implementation

2026-12-05. Original SVG outline paths inspired by familiar Chrome controls (not official Chrome assets). Catalog: LcrIcon.tsx. Native title and accessible aria-label for icon-only actions. Context-specific labels take precedence. Reserved minimize/maximize/restoreWindow are catalog entries only; no new window management introduced. Wheel zoom and pointer pinch/pan scoped to expanded figure, PDF preview, and bar chart viewer. PDF native iframe remains browser-managed. Gallery swipe at fit, double tap/click, zoom range 50–300%; physical device validation pending. Original assets unchanged.

| ID | Tooltip PT-BR | Tooltip EN-US | Function |
|---|---|---|---|
| menu | Abrir menu | Open menu | Abre a navegação lateral. |
| close | Fechar | Close | Fecha painel ou visualizador. |
| plus | Aumentar zoom | Zoom in | Aumenta escala ou expande grupo. |
| minus | Diminuir zoom | Zoom out | Reduz escala ou recolhe grupo. |
| previous | Anterior | Previous | Página ou figura anterior. |
| next | Próxima | Next | Página ou figura seguinte. |
| down | Expandir opções | Expand options | Abre opções ou ordena descendente. |
| up | Recolher opções | Collapse options | Recolhe opções ou ordena ascendente. |
| download | Baixar arquivo original | Download original file | Baixa arquivo autorizado; seta sobre bandeja. |
| external | Abrir em nova aba | Open in new tab | Abre destino em outra aba. |
| expand | Tela cheia | Full screen | Amplia ou entra em tela cheia. |
| restore | Sair da tela cheia | Exit full screen | Restaura exibição interna. |
| info | Informações | Information | Fonte, legenda e metodologia. |
| check | Selecionado | Selected | Indica opção ativa. |
| fit | Ajustar à tela | Fit to screen | Restaura escala de referência. |
| sort | Ordenar | Sort | Ordena coluna. |
| copy | Copiar | Copy | Copia conteúdo. |
| search | Buscar | Search | Localiza conteúdo. |
| minimize | Minimizar | Minimize | Reservado para janelas gerenciadas. |
| maximize | Maximizar | Maximize | Reservado para janelas gerenciadas. |
| restoreWindow | Restaurar janela | Restore window | Reservado para janelas gerenciadas. |
