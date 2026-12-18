# Contador de Baús

Aplicação React e TypeScript para a comunidade Fortnite Brasil. Dashboard, rankings, estatísticas e perfis de jogadores exibem dados observados fornecidos pela API FNBR.

## Stack

- React 19, TypeScript 7 e Vite 8
- React Router para navegação
- TanStack Query para consultas e cache
- Tailwind CSS 4 e CSS do projeto

## Organização

- `src/app`: composição da aplicação, providers e rotas
- `src/features`: páginas e componentes específicos de cada funcionalidade
- `src/components`: componentes compartilhados de layout, interface e exibição de dados
- `src/services/api`: transporte HTTP e decodificadores por domínio
- `src/services/queries`: hooks de consulta e configuração de cache
- `src/constants`, `src/utils` e `src/styles`: recursos compartilhados, formatadores e estilos
- `public/assets`: imagens, fontes e catálogo de cosméticos carregados em tempo de execução

Mantenha regras específicas junto à funcionalidade correspondente. Componentes compartilhados não devem depender de uma feature.

## Desenvolvimento e validação

```sh
npm install
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

## API e publicação

Configure `VITE_API_BASE_URL` para substituir a URL padrão `https://api.fortcards.me/api/v1/`. Os endpoints públicos não enviam token de autenticação. Consulte o contrato OpenAPI vigente da FNBR API para schemas e disponibilidade; `reference/openapi.yaml`, se presente, pode não refletir as rotas mais recentes.

O Dashboard consulta `/analytics/screens/home`; as telas de ranking, jogadores e estatísticas usam `/analytics/screens/*`. Os perfis consultam `/analytics/players/{player_id}/summary`, `/history`, `/teammates` e `/treasures`. As três últimas seções são paginadas, e cada uma carrega e apresenta erros de forma independente. Métricas nulas permanecem indisponíveis; interações observadas não equivalem necessariamente a baús abertos.

O roteamento usa a History API. Configure o servidor de produção para encaminhar rotas desconhecidas a `index.html`, preservando o acesso direto aos arquivos existentes. Para publicar em um subdiretório, configure também `base` no Vite. O catálogo usado para resolver avatares é servido de `public/assets/data/cosmetics.json`.
