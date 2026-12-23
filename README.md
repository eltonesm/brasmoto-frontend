# Brasmoto Frontend

Frontend oficial da plataforma corporativa Brasmoto, que reúne em um só lugar as operações e os setores da empresa.

> Projeto em fase de estruturação. A arquitetura definitiva será implantada por etapas.

## Tecnologias

- [React 19](https://react.dev) com [TypeScript 7](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) com componentes [shadcn/ui](https://ui.shadcn.com) (Radix UI)
- [React Router 8](https://reactrouter.com)
- [Axios](https://axios-http.com) para comunicação HTTP
- [TanStack Query](https://tanstack.com/query) para estado do servidor
- [Lucide](https://lucide.dev) para ícones
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) para análise estática

## Requisitos

- Node.js 20.19+ ou 22.12+ (exigência do Vite 8)
- npm 10+

## Como executar

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:5173` e não exige login.

## Ambiente

As variáveis ficam em arquivos `.env`, carregados pelo Vite conforme o modo:

| Arquivo            | Uso                                                      |
| ------------------ | -------------------------------------------------------- |
| `.env.development` | Padrões do `npm run dev`                                 |
| `.env.production`  | Padrões do `npm run build`                               |
| `.env.local`       | Ajustes pessoais, não versionado                         |
| `.env.example`     | Referência de todas as variáveis                         |

| Variável                | Obrigatória | Descrição                                                                 |
| ----------------------- | ----------- | ------------------------------------------------------------------------- |
| `VITE_API_BASE_URL`     | Sim         | Base da API: caminho relativo (`/api`) ou URL absoluta                    |
| `VITE_API_TIMEOUT_MS`   | Não         | Tempo limite das requisições em milissegundos (padrão `15000`)            |
| `VITE_API_PROXY_TARGET` | Não         | Destino do proxy `/api` no `dev` e no `preview` (padrão `http://localhost:8080`) |

O frontend sempre chama `/api`. O backend responde em `/brasmoto/api`, e a troca de caminho é feita pelo proxy: o Vite no `dev` e no `preview`, e o Nginx no Docker. Assim o caminho da API é o mesmo em todos os ambientes, sem necessidade de CORS. Para uma API em outro domínio, informe a URL absoluta em `VITE_API_BASE_URL`.

Todas as variáveis `VITE_` são incorporadas ao código enviado ao navegador: nunca coloque senhas, tokens ou chaves nelas.

## Docker

O `Dockerfile` usa build multi-stage: o Node gera os arquivos de produção e a imagem final contém apenas o Nginx (`nginx-unprivileged`, usuário não-root) e o conteúdo de `dist`. A imagem não contém código-fonte, `node_modules` nem arquivos `.env`.

O Nginx (`nginx/default.conf.template`):

- serve a aplicação e devolve `index.html` para as rotas da SPA;
- encaminha `/api/*` para `${BACKEND_UPSTREAM}${BACKEND_CONTEXT_PATH}/*` (padrão `backend:8080/brasmoto/api`), resolvendo o nome do serviço pelo DNS do Docker;
- bloqueia `/api/actuator` para acesso externo;
- aplica cache longo em `/assets` e `no-cache` em `index.html`.

O frontend tem o seu próprio `compose.yml` e alcança o backend (`backend:8080`) pela rede Docker externa `brasmoto-network`, compartilhada com o `brasmoto-backend` e o `brasmoto-bots`. Os três repositórios ficam lado a lado em `C:\Projetos de Sistemas`.

### Comandos prontos (PowerShell)

Subir o ambiente completo:

```powershell
# 1. Rede compartilhada (uma vez por máquina; "already exists" pode ser ignorado)
docker network create brasmoto-network

# 2. Backend + PostgreSQL
cd "C:\Projetos de Sistemas\brasmoto-backend"
docker compose up -d --build

# 3. Bot com navegador visível
cd "C:\Projetos de Sistemas\brasmoto-bots"
docker compose -f compose.yml -f compose.dev.yml up -d --build

# 4. Frontend
cd "C:\Projetos de Sistemas\brasmoto-frontend"
docker compose up -d --build
```

Para subir só o frontend (com o backend já em execução), execute os passos 1 e 4.

Acompanhar e parar o frontend:

```powershell
cd "C:\Projetos de Sistemas\brasmoto-frontend"
docker compose ps
docker compose logs -f frontend
docker compose down
```

Somente na primeira vez depois da separação dos composes: os containers antigos `brasmoto-bots` e
`brasmoto-frontend` foram criados pelo compose do backend e impedem os novos de subir (mesmo nome). Remova-os uma vez,
sem tocar em volumes:
```powershell
docker network create brasmoto-network
cd "C:\Projetos de Sistemas\brasmoto-backend"
docker compose up -d --build --remove-orphans
```

A aplicação fica em `http://localhost:3000` (porta alterável por `FRONTEND_PORT`).

## Scripts

| Comando           | Descrição                                       |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento            |
| `npm run build`   | Verifica os tipos e gera o build de produção    |
| `npm run preview` | Serve localmente o build de produção            |
| `npm run lint`    | Executa o Oxlint                                |

## Estrutura

```
src/
├── app/        # Providers, layouts e rotas da aplicação
├── assets/     # Identidade visual (brand)
├── modules/    # Módulos de negócio, carregados sob demanda
└── shared/     # Componentes, configuração, cliente HTTP, tipos e utilitários
```

O alias `@/` aponta para `src/`.

Para incluir um módulo na navegação, adicione-o em `src/app/routes/modules.ts`.

## Módulos

- **Momento Mágico** (`/momento-magico`, `src/modules/momento-magico`): acompanhamento do bot Momento Mágico (em preparação).
