# Inventário bibliográfico
- ArticleInventoryPage.tsx — interface, abas, paginação e detalhes.
- WorkbookImport.ts — leitura local OOXML (ZIP/XML), limites de tamanho, nenhum envio ou avaliação de fórmulas.
- InventoryModel.ts — esquema, aliases, rastreabilidade, filtros e ordenação.
- DatabaseCatalog.ts — provedores e modalidades; classificação do briefing de 04/12/2026, conferida com documentation/integrations/PROVIDER-CATALOG.md do ResearchHub.
- DatabaseFilter.tsx — seleção hierárquica; mudanças provisórias até confirmar.
- InventoryLabels.json — tradução.
- Inventory.css — estilos isolados.

Planilha original privada. O campo Source é preservado; source_database é normalizado em memória, não inferido por nome de arquivo. O cabeçalho A1 inválido em Todos os artigos é normalizado apenas na visualização. Duplicatas de consultas são ocorrências; contagem consolidada não soma abas. Histórico PRISMA permanece tabela metodológica. A modalidade Web of Science Expanded está prevista no catálogo sem duplicar a base. A interface não persiste ou publica metadados.

## Conexão à planilha mestre
- DriveMaster.ts: Google Identity Services e Drive REST, leitura somente do ID mestre, verificação de formato, tamanho e versão.
- DriveConnection.tsx: autorização, atualização, erros e identificação da versão. Token apenas em memória da rota. Somente o ID público do cliente OAuth é salvo localmente. Não há chave secreta, proxy, alteração de compartilhamento nem dados científicos no GitHub. Ver documentation/DriveMasterConnection.md.
