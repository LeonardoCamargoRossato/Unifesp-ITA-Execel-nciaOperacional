# ADR-0004 — Catálogo SVG canônico e visualizadores compartilhados

- **Data:** 2026-12-05 (registro retrospectivo das decisões já implementadas)
- **Status:** aprovado
- **Responsável pela decisão:** Responsável pelo projeto aprovou padrão; Builder escolheu adaptação técnica
- **Decisão relacionada:** ADR-0001
- **Confiança:** alta quanto à implementação; escopo da aprovação limitado ao briefing e às solicitações registradas.
- **Origem da aprovação:** Briefing LCR UX Compliance de 05/12/2026, importação oficial e reutilização dos visualizadores (PR #20).

## Problema e contexto
Havia desenhos duplicados e controles inconsistentes, incluindo fullscreen, zoom e gestos.

## Critérios e restrições
Identidade preservada, sem dependência runtime nova, SVGs oficiais íntegros, interação por teclado e ponteiros, download autorizado.

## Alternativas consideradas
| Alternativa viável | Benefícios | Custos, riscos e desvantagens |
|---|---|---|
| Manter desenhos dentro de cada componente | Sem requisições de SVG | Divergência de catálogo e manutenção duplicada |
| Usar SVGs oficiais com adaptador local | Fonte única e validação por hash | Requisições adicionais e metadados derivados |
| Adotar biblioteca de ícones externa | Grande catálogo | Não atende identidade canônica; nova dependência |

## Decisão e justificativa
Adotar os 21 SVGs oficiais e IconCatalog.json como fonte canônica, metadados derivados validados; adaptar com CSS mask e currentColor. Reutilizar ViewerDialog e ViewerGestures. Fullscreen no elemento filho não-dialog, fallback informado; PDF nativo delega recursos ao navegador.

## Consequências e trade-offs
- Ganhos: consistência, menos desenho duplicado, manutenção central.
- Perdas: cinco requisições adicionais na medição inicial; suporte ao fullscreen depende do navegador.
- Reversibilidade: trocar adaptador sem alterar catálogo ou dados; preservar arquivos originais.

## Implementação e acompanhamento
PR #20, merge 2ba514a4501d4b91dc97e2dabbd7931f1096b96c. Validar catálogo, keyboard, zoom e fallback; dispositivo físico continua distinto da emulação.

## Evidências e referências
- [ViewerIconStandard.md](../ViewerIconStandard.md)
- [DesignSystem.md](../DesignSystem.md)
- [FrameworkSync.md](../FrameworkSync.md)
- [PR #20](https://github.com/LeonardoCamargoRossato/Unifesp-ITA-Execel-nciaOperacional/pull/20)
