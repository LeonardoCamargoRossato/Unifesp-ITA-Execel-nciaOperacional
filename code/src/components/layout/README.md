# layout

Responsabilidade: Componentes reutilizáveis; evitar dados editoriais embutidos.

| Arquivo ou pasta | Descrição sucinta | Descrição detalhada |
| --- | --- | --- |
| AcademicLayout.tsx | Arquivo da camada | Manter contrato e referências; verificar alterações com npm run validate. |

AcademicLayout.tsx distingue POP/PUSH, recupera posição de histórico e âncoras, mantém foco e menu responsivo. Estado é efêmero; não inclui dados privados.
