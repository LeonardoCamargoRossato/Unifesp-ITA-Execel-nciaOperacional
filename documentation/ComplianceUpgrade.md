# LCR UX compliance upgrade

Baseline bcf8bd0aee8e424086fe32545e2e7c9055b7bb4b. Scope: synchronize norms, official catalog, UX, scientific metadata, inventory, tests. No central repository changes. QA tests are in FrameworkCompliance.test.mjs, Experience.spec.mjs and existing Navigation, Review, Structure, Prisma, Localization suites. The 78-entry inventory marks unknown fields explicitly. Chart totals and approved PDF hashes tested. No private workbook published. ESLint TS/TSX uses a processor emitting JS via installed TypeScript, with basic control-flow rules; tsc handles type checks. It is not full typescript-eslint/react-hooks coverage. Physical iOS/Android, independent accessibility audit, private-source row-level reconciliation and before/after performance baseline remain pending until evidence is collected. Native fullscreen may be refused by browser, in which case expanded view and warning remain. No WCAG certification claimed.

Performance.spec.mjs measures cold/warm on the same route and viewport. Existing Quality Gate builds the audited baseline in a detached worktree, then runs the identical fixture on candidate. Data are emitted to the job log and artifacts. Lab event duration is not field INP. No unverified values are reported.

Private source audit completed after locating the original T03/04 workbook and newer T05 extraction matrix; see ScientificSourceAudit.md. Re-run optional verify_scientific_sources.py with authorized local files. Geography by class and complete peer-review audit remain separate.

First full candidate run (47545132485): five added interaction tests and controlled metrics fixture passed; existing bilingual dropdown tests exposed text/check baseline regression, subsequently fixed. No critical regression allowed to merge. Cold baseline/candidate transfer 136338/140639 bytes and 13/18 requests; warm 3900/5400 bytes. Additional requests are used official icons, not high-resolution figures. Single lab run does not establish statistical improvement.

## Fechamento das pendências do PR #20

- Skills ADR e Planner sincronizadas (FrameworkSync.md).
- Classe B exclusiva, dois gráficos, fonte e contagens reconciliadas (ScientificSourceAudit.md).
- ADRs 0002–0005 registrados; índice atualizado. Não criar ADR para hotfix visual isolado.
- Quality Gate existente ampliado para Firefox e WebKit, além de Chromium. Pinça CDP permanece Chromium; não equivale a Safari/iOS físico.
- Info de gráfico de barras ampliado movido para toolbar; botões de etapas e controles do glossário recebem IDs estáveis para restauração de foco.
- Auditoria de acessibilidade automatizada é parcial, não certificação WCAG. Dispositivos físicos e validação humana de contraste e leitores de tela permanecem separados.

Inventário: 30/78 recursos receberam tamanho e blob Git verificados pela árvore versionada. O script audit_asset_metadata.py gera evidência SHA-256, tamanho e dimensões diretamente dos bytes públicos no gate; não inventa autoria, direitos ou localização Drive. Valores editoriais não comprovados continuam explicitamente não verificados.
