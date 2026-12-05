# ADR-0005 — Estado efêmero por entrada do histórico

- **Data:** 2026-12-05 (registro retrospectivo das decisões já implementadas)
- **Status:** aprovado
- **Responsável pela decisão:** Builder — escolha técnica dentro do requisito de navegação aprovado
- **Decisão relacionada:** ADR-0001
- **Confiança:** alta quanto à implementação; escopo da aprovação limitado ao briefing e às solicitações registradas.
- **Origem da aprovação:** Briefing LCR UX Compliance de 05/12/2026, seção de navegação e recuperação de estado; implementação PR #20.

## Problema e contexto
A SPA perdia seleção, filtros e posição de leitura após navegar e voltar.

## Critérios e restrições
Preservar rotas por hash, evitar dados privados persistentes, limitar memória, não confundir novo acesso com retorno POP.

## Alternativas consideradas
| Alternativa viável | Benefícios | Custos, riscos e desvantagens |
|---|---|---|
| Resetar sempre ao navegar | Simples | Perda de contexto e esforço repetido |
| Persistir preferências em localStorage | Sobrevive à recarga | Mistura visitas e histórico; persistência desnecessária |
| Estado efêmero por chave do histórico | Restaura contexto durante sessão | Perde estado em recarga; exige limite e testes |

## Decisão e justificativa
Manter snapshots em memória limitados a 80 entradas e chave do histórico, separando estado das páginas e rolagem. Não persistir pesquisa ou dados individuais em armazenamento local.

## Consequências e trade-offs
- Ganhos: continuidade de navegação e menor persistência.
- Riscos: recarga integral não recupera snapshots; foco depende de identificador estável.
- Reversibilidade: remover hook e voltar ao estado local por página.

## Implementação e acompanhamento
PR #20. Validar POP/PUSH, seleção e filtros; revisar se o produto exigir persistência entre sessões. A opção técnica não recebeu aprovação separada, foi uma implementação delegada pelo briefing.

## Evidências e referências
- `code/src/lib/HistoryState.ts`, `code/src/components/layout/AcademicLayout.tsx`
- [ComplianceUpgrade.md](../ComplianceUpgrade.md)
