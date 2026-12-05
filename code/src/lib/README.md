# lib

Responsabilidade: Arquivos da camada indicada; preservar limites e validar alterações pelo Quality Gate.

| Arquivo ou pasta | Descrição sucinta | Descrição detalhada |
| --- | --- | --- |
| Assets.ts | Arquivo da camada | Manter contrato e referências; verificar alterações com npm run validate. |

| HistoryState.ts | Estado por histórico | Guarda seleção/filtros por chave do histórico, somente na sessão, com limite de 80 entradas. |
