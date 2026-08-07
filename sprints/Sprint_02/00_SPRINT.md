# SPRINT 02 — INFRAESTRUTURA DA PLATAFORMA

**Projeto:** KIFRA
**Sprint:** 02
**Nome:** Infraestrutura da Plataforma
**Status:** Em implementação

---

# Contexto

A Sprint 01 foi homologada e consolidada como baseline oficial.

A arquitetura da plataforma foi oficialmente definida pelo Product Owner e registrada em:

- `docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md`

Stack oficial: React 19, TypeScript, Vite, Hono, PostgreSQL, Drizzle ORM, TanStack Query, Docker.

A API é oficialmente o núcleo da plataforma. Web, Mobile, Painel Administrativo e futuras integrações consumirão exclusivamente a API.

---

# Objetivo

Construir toda a infraestrutura que servirá de base para o restante do projeto, sem implementar nenhuma regra de negócio do sistema financeiro.

---

# Escopo

1. Monorepo em workspaces (`apps/web`, `apps/api`, `database`, `shared`);
2. API dedicada em Hono expondo Server Functions de infraestrutura sob `/v1`;
3. PostgreSQL provisionável via Docker, com Drizzle ORM, migrations versionadas e estrutura inicial mínima (`users`, `audit_logs`, `system_events`);
4. Pacote `@kifra/shared` com tipos, DTOs, schemas de validação e catálogo oficial de eventos;
5. Preparação de autenticação (sem login): tabela, variáveis de ambiente, ponto de middleware;
6. Scripts npm oficiais (dev, build, lint, db:up, db:down, db:generate, db:migrate, db:seed, db:studio);
7. Atualização documental: `docs/06_STACK_TECNOLOGICA.md` e `docs/07_ARQUITETURA.md`.

---

# Fora do Escopo

- Autenticação e cadastro de usuários
- Regras de negócio financeiras
- OCR, Inteligência KIFRA, Open Finance
- Notificações e sincronização
- Persistência de dados de negócio
- Painel administrativo
- Alterações visuais na baseline Web homologada

---

# Referências

- Plano de Implementação da Sprint 02 (aprovado pelo Product Owner)
- ADR-001 — Arquitetura da Plataforma (aprovado)
- AGENTS.md
- Documentos oficiais 06, 07, 10, 12, 13, 15 e 16
