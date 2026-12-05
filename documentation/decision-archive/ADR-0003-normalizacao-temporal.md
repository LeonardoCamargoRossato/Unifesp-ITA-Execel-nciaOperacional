# ADR-0003 — Separação entre ano bibliográfico e ano analítico

- **Data:** 2026-12-05 (registro retrospectivo das decisões já implementadas)
- **Status:** aprovado
- **Responsável pela decisão:** Responsável pela pesquisa; Builder implementou
- **Decisão relacionada:** ADR-0001
- **Confiança:** alta quanto à implementação; escopo da aprovação limitado ao briefing e às solicitações registradas.
- **Origem da aprovação:** Decisão expressa em 05/12/2026 de atribuir os três registros 2027 a 2026 para análise, sem exclusão.

## Problema e contexto
O ano 2027 constava antes da triagem nas abas de aquisição. Não há evidência de que a Scopus tenha cometido erro; a contagem deve permanecer auditável.

## Critérios e restrições
Preservar ano original e originais; reconciliar contagens; não confundir prioridade com inclusão final.

## Alternativas consideradas
| Alternativa viável | Benefícios | Custos, riscos e desvantagens |
|---|---|---|
| Excluir três registros | Recorte cronológico simples | Altera corpus e comparabilidade sem critério de exclusão aprovado |
| Manter 2027 no histograma | Reproduz metadado bibliográfico literalmente | Não segue decisão analítica de fechamento em 2026 |
| Manter duas interpretações do ano | Rastreabilidade e comparabilidade | Exige nota e testes de normalização |

## Decisão e justificativa
Mapear somente 2027→2026 nas séries analíticas, mantendo o valor original para citação. Três registros brutos e únicos, um candidato B, nenhum direto/prioritário. Nenhuma exclusão.

## Consequências e trade-offs
- Ganhos: recorte temporal consistente e reversível.
- Riscos: interpretação errada se a nota for omitida.
- Reversibilidade: recalcular a série original a partir das fontes preservadas.

## Implementação e acompanhamento
Manter política em ReviewYearNormalization.json e testes; revisar se houver evidência bibliográfica nova. A origem nos CSV brutos não foi comprovada.

## Evidências e referências
- [ScientificSourceAudit.md](../ScientificSourceAudit.md)
- `code/src/content/ReviewYearNormalization.json`; `code/tests/Review.test.mjs`.
