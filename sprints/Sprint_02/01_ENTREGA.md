# Entrega Sprint 02 — Infraestrutura da Plataforma

**Projeto:** KIFRA — Inteligência Financeira
**Sprint:** 02 — Infraestrutura da Plataforma
**Baseline de origem:** Sprint 01 (homologada)
**Data da entrega:** 2026-08-07
**Pacote oficial:** `KIFRA-Sprint_02.zip`
**SHA-256 do pacote:** calculado sobre o pacote final e registrado na mensagem oficial de entrega que acompanha este pacote
**Versão de preview:** registrada na mensagem oficial de entrega que acompanha este pacote
**Base arquitetural:** ADR-001 — Arquitetura da Plataforma (`docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md`, aprovado)

---

## 1. Resumo

Implementação integral da infraestrutura da plataforma KIFRA, **sem nenhuma regra de negócio**, conforme escopo aprovado da Sprint 02 e a arquitetura oficial definida no ADR-001 (React 19, TypeScript, Vite, Hono, PostgreSQL, Drizzle ORM, TanStack Query, Docker).

Entregues:

- Monorepo com npm workspaces: `apps/web`, `apps/api`, `database`, `shared`.
- API dedicada em Hono (`@kifra/api`), núcleo oficial da plataforma, expondo **Server Functions** sob o prefixo versionado `/v1`.
- PostgreSQL via Docker Compose (mecanismo oficial) com Drizzle ORM (`@kifra/database`): schema inicial, migração gerada, mecanismo de seeds.
- Pacote de contratos `@kifra/shared`: tipos, schemas Zod, DTOs e catálogo oficial de eventos (Documento 15).
- Aplicação Web consumindo exclusivamente a API através de cliente tipado e validado por Zod.
- Preparação de autenticação apenas no nível de configuração (variáveis JWT reservadas e vazias), **sem login**, conforme escopo.
- Scripts oficiais npm na raiz: `dev`, `dev:api`, `dev:web`, `build`, `lint`, `db:up`, `db:down`, `db:generate`, `db:migrate`, `db:seed`, `db:studio`.
- Atualização documental: `docs/06_STACK_TECNOLOGICA.md` (v1.1.0) e `docs/07_ARQUITETURA.md` (v1.1.0), conforme consequências documentais previstas no ADR-001.

### 1.1 Server Functions entregues

| Server Function | Endpoint | Resposta |
|---|---|---|
| `health.check` | `GET /v1/health` | `{ status, service, timestamp }` |
| `system.status` | `GET /v1/system/status` | `{ status, service, version, timestamp, database: { connected, latencyMs } }` |

Ambas com contrato tipado em `@kifra/shared` (`healthCheckResponseSchema`, `systemStatusResponseSchema`) e resposta validada por Zod também no cliente Web.

### 1.2 Arquitetura de camadas da API (por módulo)

Routes (Controller) → Server Functions → Service → Repository → Drizzle → PostgreSQL, materializada no módulo `system`.

### 1.3 Schema inicial do banco

- `users` (uuid PK `gen_random_uuid()`, `email` único, `status` com CHECK `users_status_check` em `'pending' | 'active' | 'blocked'`, `timestamptz` UTC).
- `audit_logs` (imutável: sem `updated_at`; FK nullable para `users`; índice por `user_id`).
- `system_events` (imutável: sem `updated_at`; índice por `name`; FK nullable para `users`).
- Extensão `pgcrypto` habilitada pela migração inicial.

### 1.4 Fora de escopo (não implementado)

Autenticação e login, regras de negócio de qualquer módulo, endpoints além das Server Functions de infraestrutura, seeds com dados, testes automatizados, CI/CD, deploy.

---

## 2. Arquivos Criados

### Raiz

```
package.json
package-lock.json
tsconfig.base.json
.env.example
docker-compose.yml
```

### API (`apps/api`)

```
apps/api/package.json
apps/api/tsconfig.json
apps/api/eslint.config.js
apps/api/src/index.ts
apps/api/src/app.ts
apps/api/src/config/env.ts
apps/api/src/middlewares/cors.ts
apps/api/src/middlewares/error-handler.ts
apps/api/src/middlewares/request-logger.ts
apps/api/src/modules/system/system.functions.ts
apps/api/src/modules/system/system.repository.ts
apps/api/src/modules/system/system.routes.ts
apps/api/src/modules/system/system.service.ts
```

### Banco de dados (`database`)

```
database/package.json
database/tsconfig.json
database/eslint.config.js
database/drizzle.config.ts
database/src/index.ts
database/src/client.ts
database/src/schema/index.ts
database/src/schema/users.ts
database/src/schema/audit-logs.ts
database/src/schema/system-events.ts
database/seeds/run.ts
database/migrations/0000_loose_blue_shield.sql
database/migrations/meta/0000_snapshot.json
database/migrations/meta/_journal.json
```

### Contratos compartilhados (`shared`)

```
shared/package.json
shared/tsconfig.json
shared/eslint.config.js
shared/src/index.ts
shared/src/constants/platform.ts
shared/src/dto/system.ts
shared/src/events/catalog.ts
shared/src/schemas/system.ts
shared/src/types/common.ts
```

### Web (`apps/web`)

```
apps/web/.env.example
apps/web/src/services/api-client.ts
apps/web/src/services/system.ts
apps/web/src/services/index.ts
```

### Documentação e governança

```
docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md
sprints/Sprint_02/00_SPRINT.md
sprints/Sprint_02/01_ENTREGA.md
sprints/Sprint_02/02_HOMOLOGACAO.md
sprints/Sprint_02/03_REVISAO_01.md
```

---

## 3. Arquivos Alterados

| Arquivo | Alteração |
|---|---|
| `apps/web/package.json` | Adicionadas dependências `@kifra/shared` (`*`) e `zod` (`^4.1.8`), exigidas pelo consumo tipado da API. |
| `docs/06_STACK_TECNOLOGICA.md` | v1.1.0 — §7 Backend: NestJS → Hono; §9 ORM: Prisma → Drizzle ORM; nova §9.1 Containers (Docker); §15 inclui Docker; nota de revisão ADR-001. |
| `docs/07_ARQUITETURA.md` | v1.1.0 — nova §11.1 Server Functions (definição oficial); nova §12.1 Organização Física dos Pacotes; §13 inclui a camada Server Functions no fluxo obrigatório dos módulos; nota de revisão ADR-001. |

Nenhum outro arquivo da baseline Sprint 01 foi alterado.

---

## 4. Dependências

### Adicionadas nesta Sprint (justificativa técnica)

| Pacote | Dependência | Justificativa |
|---|---|---|
| raiz (dev) | `concurrently` | Orquestração oficial do `npm run dev` (API + Web). |
| `apps/api` | `hono` | Framework oficial da API (ADR-001). |
| `apps/api` | `@hono/node-server` | Servidor Node.js oficial da API (ADR-001). |
| `apps/api` | `@hono/zod-validator` | Validação tipada de entrada nas rotas. |
| `apps/api` | `@kifra/database` (`*`) | Acesso à persistência (workspace interno). |
| `apps/api` | `@kifra/shared` (`*`) | Contratos oficiais (workspace interno). |
| `apps/api` | `zod` | Fonte única de validação. |
| `database` | `drizzle-orm` | ORM oficial (ADR-001). |
| `database` | `pg` | Driver PostgreSQL (node-postgres). |
| `database` (dev) | `drizzle-kit` | Geração e aplicação de migrações. |
| `database` (dev) | `tsx`, `@types/pg`, `@types/node`, `typescript`, stack `eslint` | Execução TS e checagens do pacote. |
| `shared` | `zod` | Schemas oficiais de contrato. |
| `shared` (dev) | `typescript`, stack `eslint` | Checagens do pacote. |
| `apps/web` | `@kifra/shared` (`*`) | Contratos consumidos pelo cliente da API. |
| `apps/web` | `zod` | Validação das respostas da API no cliente. |

### Atualização de segurança aplicada durante a Sprint

| Dependência | De | Para | Motivo |
|---|---|---|---|
| `drizzle-orm` | `^0.44.5` | `^0.45.2` | Correção da vulnerabilidade **alta** GHSA-gpj5-g38j-94v9 (SQL injection via identificadores SQL). Atualização validada por migração, seeds, `db:generate` (sem diffs), dev, build e lint. |

---

## 5. Build

`npm run build` executado com **sucesso em todos os workspaces** (exit 0):

- `@kifra/api` — `tsc --noEmit` OK;
- `@kifra/database` — `tsc --noEmit` OK;
- `@kifra/shared` — `tsc --noEmit` OK;
- `kifra-app` (Web) — `tsc -b && vite build` OK (`dist/` gerado).

---

## 6. Validações executadas

Executadas no diretório-fonte e, novamente, no **pacote ZIP extraído em diretório limpo** (PostgreSQL 18.4 ativo, banco `kifra`):

| Comando / Verificação | Fonte | ZIP extraído |
|---|---|---|
| `npm install` | OK | OK |
| `npm run db:migrate` | OK (migração `0000` aplicada) | OK |
| `npm run db:seed` | OK (mecanismo pronto, sem seeds) | OK |
| Tabelas `users`, `audit_logs`, `system_events` + extensão `pgcrypto` + CHECK `users_status_check` | OK (verificado no banco) | OK (mesmo banco) |
| `npm run dev` — `GET /v1/health` | HTTP 200, payload válido | HTTP 200 |
| `npm run dev` — `GET /v1/system/status` | HTTP 200, `database.connected: true` | HTTP 200 |
| Rota inexistente — envelope de erro | HTTP 404 `{ error: { code: "NOT_FOUND" } }` | HTTP 404 |
| `npm run dev` — Web | HTTP 200 | HTTP 200 |
| `npm run build` | OK (exit 0, todos os workspaces) | OK |
| `npm run lint` | OK (0 erros, todos os workspaces) | OK |
| `npm run db:generate` após alterações | "No schema changes" (schema íntegro) | — |

### Observação de segurança (não ocultada)

`npm audit` reporta **7 vulnerabilidades (5 moderadas, 2 altas)**:

| Severidade | Pacote | Advisory | Avaliação |
|---|---|---|---|
| Alta | `react-router` / `react-router-dom` | GHSA-qwww-vcr4-c8h2 (CSRF no modo RSC) | Mesma condição documentada nas Sprints 00 e 01. O modo RSC **não é utilizado** pela aplicação (SPA com `createHashRouter`). Não existe correção publicada na linha 7.x/8.2.0; correção forçada envolveria breaking changes fora de autorização. |
| Moderada | `esbuild` (via `drizzle-kit` → `@esbuild-kit/*`) | GHSA-67mh-4wv8-2f99 | Afeta apenas o servidor de desenvolvimento do esbuild; ferramenta de build/migração, sem exposição em produção. Sem correção disponível na cadeia atual. |
| Moderada | `@hono/node-server` 1.x | GHSA-frvp-7c67-39w9 (path traversal em `serve-static` no Windows) | A API **não utiliza** `serveStatic`; ambiente oficial é Linux/Docker. Correção exige major 2.x — fora do escopo desta Sprint. |

A vulnerabilidade alta de `drizzle-orm` (GHSA-gpj5-g38j-94v9) foi **eliminada** nesta Sprint (ver seção 4).

---

## 7. Conteúdo físico do pacote

O pacote `KIFRA-Sprint_02.zip` contém **todos os arquivos listados nas seções 2 e 3**, além da baseline homologada da Sprint 01 (aplicação Web, documentação, sprints anteriores e assets de identidade), **sem** `node_modules/`, `dist/`, caches, logs, temporários e **sem** o arquivo `.env` (credenciais jamais são empacotadas — o pacote inclui apenas `.env.example`).

### Arquivos removidos nesta Sprint

Nenhum arquivo da baseline foi removido.

---

## 8. Observações

- **Docker indisponível no ambiente de validação:** o ambiente de execução desta Sprint não possui Docker nem PostgreSQL instalável. A validação de banco foi realizada com PostgreSQL 18.4 real (mesma engine majoritária, porta `5433`), exercitando integralmente migração, seeds, pool de conexões e as Server Functions. O `docker-compose.yml` permanece o mecanismo oficial de infraestrutura local (porta padrão `5432`), inalterado.
- **`.env` local:** criado apenas no diretório de trabalho para validação, está coberto por `.gitignore` e **não** integra o pacote. Em ambiente com Docker, o fluxo oficial é `cp .env.example .env` → `npm run db:up` → `npm run db:migrate` → `npm run db:seed` → `npm run dev`.
- **Autenticação:** variáveis `JWT_SECRET` e `REFRESH_TOKEN_SECRET` existem apenas como preparação de configuração e permanecem **vazias** propositalmente; implementação de autenticação está reservada para Sprint futura (Sprint 03), conforme planejamento aprovado.
- **Seeds:** mecanismo entregue e validado, sem nenhum seed registrado, por decisão de escopo (nenhum dado fictício em banco).
- **TanStack Query:** consta da stack oficial (ADR-001) e o `QueryProvider` estrutural já existe desde a Sprint 01; seu uso efetivo será introduzido junto com as primeiras consultas de dados em Sprint futura.
- **Conformidade com ADR-001:** a API é o núcleo da plataforma; Web, Mobile, Admin e futuras integrações consumirão exclusivamente as Server Functions expostas sob `/v1`.

---

## 9. Pendências

Nenhuma pendência dentro do escopo aprovado da Sprint 02.

Fora de escopo, por definição do planejamento:

- Autenticação (Sprint 03).
- Seeds com dados (quando houver dados oficiais a registrar).
- Testes automatizados e CI/CD (Sprints futuras).

---

## 10. Recomendações

1. **Sprint 03 — Autenticação:** iniciar pela preparação já provisionada (tabela `users`, variáveis JWT reservadas, envelope de erro padronizado).
2. **Avaliar upgrade major `@hono/node-server` 2.x** em Sprint dedicada, com análise de breaking changes, para eliminar a vulnerabilidade moderada GHSA-frvp-7c67-39w9.
3. **Monitorar a cadeia `react-router`** para publicação de correção do advisory GHSA-qwww-vcr4-c8h2 na linha utilizada.
4. **Executar `npm audit` a cada Sprint** e registrar o relatório de vulnerabilidades no documento de entrega, como prática permanente.

---

## 11. Condição de homologação

A Sprint 02 está entregue para homologação. O pacote ZIP é a fonte oficial da entrega: todos os arquivos listados neste documento existem fisicamente no pacote, e o pacote extraído em diretório limpo instala dependências, aplica migrações, executa API e Web, compila e passa no lint sem erros.
