# ui

Responsabilidade: Componentes reutilizáveis; evitar dados editoriais embutidos.

| Arquivo ou pasta | Descrição sucinta | Descrição detalhada |
| --- | --- | --- |
| VisibleImage.tsx | Arquivo da camada | Manter contrato e referências; verificar alterações com npm run validate. |
| Section.tsx | Arquivo da camada | Manter contrato e referências; verificar alterações com npm run validate. |

| LcrIcon.tsx | Ícones LCR | Renderiza SVGs oficiais por máscara CSS, com cor contextual e rótulo no controle pai. |
| IconCatalogGenerated.ts | Adaptador derivado | Metadados validados contra IconCatalog.json; não contém desenhos. |
| EquationSyntax.tsx | Equações | Tokenização compartilhada sem alterar o texto original. |
