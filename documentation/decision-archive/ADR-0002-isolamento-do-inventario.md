# ADR-0002 — Isolamento do inventário bibliográfico

- **Data:** 2026-12-05 (registro retrospectivo das decisões já implementadas)
- **Status:** aprovado
- **Responsável pela decisão:** Responsável pelo projeto; Builder executou
- **Decisão relacionada:** ADR-0001
- **Confiança:** alta quanto à implementação; escopo da aprovação limitado ao briefing e às solicitações registradas.
- **Origem da aprovação:** Solicitação explícita de 04/12/2026, documentada em InventoryRetirement.md.

## Problema e contexto
A aplicação estática é pública; o inventário individual e o acervo de planilhas não devem ser redistribuídos.

## Critérios e restrições
Não expor artigos, planilhas, credenciais nem integração OAuth; preservar originais e rotas públicas restantes.

## Alternativas consideradas
| Alternativa viável | Benefícios | Custos, riscos e desvantagens |
|---|---|---|
| Manter inventário na SPA pública | Acesso imediato | Publicação de informações e funcionalidades que não foram autorizadas |
| Retirar do build público e manter acervo privado | Minimiza exposição; sem novo backend | Sem consulta individual no site; recuperação depende do acervo privado |

## Decisão e justificativa
Retirar a funcionalidade do build público, incluindo rota, menu, importação e OAuth. Preservar apenas agregados autorizados; não reescrever histórico nem republicar builds anteriores.

## Consequências e trade-offs
- Ganhos: separação entre pesquisa privada e divulgação pública.
- Riscos: histórico Git antigo não equivale a armazenamento privado; não republicar versões antigas.
- Reversibilidade: eventual retorno exige autorização e arquitetura de acesso adequada.

## Implementação e acompanhamento
O gate verifica código e build; rever antes de qualquer nova integração de dados. O arquivo de acervo privado não é identificado aqui.

## Evidências e referências
- [InventoryRetirement.md](../InventoryRetirement.md)
- [ADR-0001](ADR-0001-arquitetura-estatica.md)
- `code/tests/Structure.test.mjs`; `LCR_QUALITY_GATE.yml`.
