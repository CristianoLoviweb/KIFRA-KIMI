# ADR-001 — Arquitetura da Plataforma

**Documento:** docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md
**Status:** Aprovado
**Data:** 2026-08-07
**Decisor:** Product Owner — KIFRA
**Elaboração:** Engenharia de Software (IA)
**Documentos relacionados:** docs/06_STACK_TECNOLOGICA.md, docs/07_ARQUITETURA.md, docs/10_SEGURANCA_DA_INFORMACAO.md, docs/11_MASTER_CONTEXT.md, docs/16_ROADMAP_GERAL.md, Sprint 02 — Infraestrutura da Plataforma

---

## 1. Contexto

O KIFRA é uma plataforma SaaS de Inteligência Financeira projetada para evoluir durante muitos anos, composta por múltiplas aplicações que compartilham uma única regra de negócio:

- **Mobile (Flutter)** — canal principal do usuário final (docs/06, §4);
- **Web (React)** — baseline homologada nas Sprints 00 e 01 (React 19, TypeScript, Vite, React Router, Tailwind CSS, shadcn/ui, TanStack Query);
- **Painel Administrativo (React)** — aplicação independente, sem compartilhamento de componentes com a Web (docs/07, §8 e §34);
- **Integrações futuras** — Open Finance, OCR, APIs públicas, webhooks e parceiros (docs/06, §17; docs/07, §26).

A documentação oficial estabelece que nenhuma aplicação implementa regra de negócio e que todas se comunicam exclusivamente através de uma API central, única responsável por autenticação, autorização, validações, regras de negócio, persistência, auditoria e integração com a Inteligência KIFRA (docs/07, §8 e §11; docs/11_MASTER_CONTEXT).

O Documento 06 — Stack Tecnológica (§7 e §9) previa originalmente o backend em **NestJS** com **Prisma ORM**. Durante o planejamento da Sprint 02 — Infraestrutura da Plataforma, a diretiva do Product Owner introduziu os conceitos de **Server Functions** e **Drizzle ORM**, exigindo uma decisão arquitetural formal antes de qualquer implementação.

---

## 2. Problema

Qual arquitetura de backend e qual modelo de comunicação entre aplicações e regras de negócio devem ser adotados oficialmente pelo KIFRA, de forma a:

1. atender igualmente Web, Mobile (Flutter), Painel Administrativo e futuras integrações, sem duplicar regras de negócio;
2. preservar a baseline homologada das Sprints 00 e 01;
3. suportar as evoluções previstas (planos de assinatura, múltiplos tipos de usuários, Inteligência KIFRA, Open Finance, OCR, sincronização, notificações, APIs públicas, internacionalização) sem reestruturação;
4. manter desempenho, segurança, simplicidade operacional e custo compatíveis com uma plataforma de longo prazo;
5. respeitar o princípio de que a documentação é a fonte oficial da verdade, registrando formalmente qualquer divergência em relação à stack originalmente documentada.

---

## 3. Alternativas analisadas

### 3.1 Alternativa A — NestJS + Prisma ORM (arquitetura original documentada)

Backend modular em NestJS consumido por todas as aplicações, com Prisma como ORM.

**Pontos favoráveis:**

- Arquitetura de camadas imposta pelo framework (módulos, injeção de dependência, decorators);
- Ecossistema maduro e amplamente adotado;
- Documentação de API automatizada (Swagger);
- Já registrada na documentação oficial.

**Pontos desfavoráveis:**

- Peso estrutural e de runtime superior ao necessário para o estágio atual da plataforma (inicialização, consumo de memória, metaprogramação);
- Prisma exige etapa de codegen e engine binária, com custo de desempenho e de pipeline;
- Maior distância entre o SQL executado e o código escrito;
- Diretiva do Product Owner para a Sprint 02 indicou stack mais enxuta (Server Functions + Drizzle).

### 3.2 Alternativa B — TanStack Start + Server Functions + Nitro + Drizzle

Framework full-stack React (TanStack Router + Vite + Nitro), com regras de negócio implementadas como server functions (`createServerFn`) dentro da própria aplicação Web.

**Pontos favoráveis:**

- Excelente experiência de desenvolvimento full-stack em um único artefato;
- Tipagem end-to-end sem pacote intermediário;
- SSR/streaming e bundle de servidor portável via Nitro;
- Ecossistema TanStack coeso (o KIFRA já utiliza TanStack Query).

**Pontos desfavoráveis:**

- Acopla as regras de negócio ao framework React da aplicação Web, violando docs/07 (§3, §8, §11) e o Master Context, que determinam uma API única e independente de qualquer interface;
- Server functions são RPC interno do framework, não projetadas como API pública: Flutter e Painel Administrativo não as consumiriam sem uma API paralela — dois backends para governar;
- O Mobile é documentado como canal principal do produto (docs/06, §4) e ficaria marginalizado pela arquitetura;
- Exigiria migrar o Web para TanStack Router, refazendo as Sprints 00 e 01 homologadas — proibido pelo AGENTS.md (§6) fora correção crítica;
- Framework jovem, com superfície de API em evolução — risco de longevidade para uma fundação que deve permanecer estável (docs/06, §2);
- SSR permanentemente provisionado aumenta custo operacional sem benefício relevante para um SaaS autenticado.

### 3.3 Alternativa C — React + API dedicada em Hono + Drizzle + PostgreSQL (arquitetura aprovada)

Frontend Web preservado como aplicação independente; backend como serviço dedicado em `apps/api`, construído com Hono, expondo **Server Functions tipadas** (contrato público de cada módulo) via HTTP/JSON sob prefixo versionado `/v1`; persistência com Drizzle ORM sobre PostgreSQL; contratos compartilhados (tipos, DTOs, schemas de validação, catálogo de eventos) em pacote único (`@kifra/shared`); PostgreSQL local provisionado via Docker.

**Pontos favoráveis:**

- Única alternativa integralmente compatível com a arquitetura documentada: API central, independente de interface, consumida exclusivamente por todas as aplicações;
- Flutter, Admin e integrações futuras consomem HTTP/JSON tipado nativamente, desde o primeiro dia;
- Preserva integralmente a baseline homologada das Sprints 00 e 01;
- Hono: estável, TypeScript-first, leve (~14KB), alto desempenho, middlewares oficiais (JWT, CORS, validação), portável entre runtimes (Node, Bun, edge) sem reescrita;
- Drizzle ORM: schema em TypeScript puro, SQL explícito e tipado, migrations versionadas via drizzle-kit, sem codegen nem engine binária;
- Escala horizontal da API de forma independente do frontend estático (docs/07, §29);
- Menor custo operacional: SPA servida de CDN + instância de API sob demanda;
- Deploys e rollbacks independentes entre Web e API.

**Pontos desfavoráveis (custos aceitos):**

- A disciplina de camadas deixa de ser imposta pelo framework e passa a depender de convenção estrutural obrigatória, revisão e lint de fronteiras;
- O compartilhamento de tipos entre Web e API exige o pacote `@kifra/shared`, com governança explícita;
- Contrato para o Flutter dependerá de disciplina documental até a adoção futura de geração de OpenAPI;
- Exige atualização formal dos documentos 06 e 07, que ainda referenciam NestJS + Prisma.

---

## 4. Decisão tomada

**Fica aprovada oficialmente a Alternativa C**, com a seguinte stack oficial da plataforma:

- React 19
- TypeScript
- Vite
- Hono
- PostgreSQL
- Drizzle ORM
- TanStack Query
- Docker

**A API passa a ser oficialmente o núcleo da plataforma**, com os seguintes compromissos arquiteturais:

1. A aplicação Web consumirá exclusivamente a API;
2. O aplicativo Mobile consumirá exclusivamente a API;
3. O Painel Administrativo consumirá exclusivamente a API;
4. Futuras integrações (Open Finance, OCR, APIs públicas, webhooks e parceiros) utilizarão esta mesma arquitetura;
5. Nenhuma aplicação implementará regras de negócio próprias;
6. Nenhuma aplicação acessará diretamente o banco de dados.

O termo **Server Functions** fica oficialmente definido no KIFRA como: *as funções públicas tipadas expostas pela API — o contrato de cada módulo —, único ponto de entrada que qualquer aplicação ou integração pode invocar*.

**Esta decisão substitui definitivamente a arquitetura originalmente prevista com NestJS + Prisma**, registrada no Documento 06 (§7 e §9), que passa a vigorar conforme esta ADR até a atualização formal dos documentos na entrega da Sprint 02.

---

## 5. Justificativa técnica

1. **Conformidade arquitetural.** É a única alternativa que satisfaz integralmente os princípios documentados de API central única, independência entre aplicações e inexistência de regras de negócio fora da API (docs/06 §3 e §13; docs/07 §3, §8, §11, §22; docs/11_MASTER_CONTEXT).

2. **O canal principal do produto dita a forma da arquitetura.** O Mobile (Flutter) é documentado como a principal aplicação do usuário final. Uma API HTTP/JSON independente trata Mobile, Web, Admin e parceiros como cidadãos de primeira classe desde o primeiro dia.

3. **Preservação da baseline homologada.** Nenhuma linha das Sprints 00 e 01 é modificada; o Web passa apenas a consumir a API através de um client tipado, mantendo React Router, layout, Design System e Providers homologados.

4. **Desempenho e custo.** Hono elimina overhead de framework pesado; a SPA é servida como conteúdo estático; a API escala sob demanda. Não há computação de renderização no servidor para páginas autenticadas, onde SSR não agrega valor (docs/07, §30).

5. **Longevidade.** Hono e Drizzle são estáveis, com adoção crescente e portabilidade entre runtimes e provedores, reduzindo o risco de grandes reescritas (docs/06, §2 e §20). A portabilidade do Hono permite futura migração entre Node, serverless ou edge sem alterar regras de negócio.

6. **Simplicidade operacional.** Monólito modular com fronteiras rígidas por módulo: um deploy simples hoje, com possibilidade de extração de serviços no futuro sem reescrita de regras (docs/07, §26, §29 e §31).

7. **Aproveitamento do melhor de cada alternativa.** O KIFRA preserva o ecossistema TanStack onde ele é superior (TanStack Query, já homologado) e adota a semântica de Server Functions como contrato público tipado — transportada para a forma arquitetural correta. O NestJS permanece como referência conceitual de disciplina de camadas, formalizada por convenção obrigatória de estrutura de módulos.

---

## 6. Impactos futuros da decisão

### 6.1 Impactos positivos

- **Mobile, Admin e integrações** nascem sobre contrato real e único, sem API paralela;
- **APIs públicas e webhooks** são cidadãos de primeira classe, sob versionamento `/v1`;
- **Inteligência KIFRA** permanece desacoplada, consumindo eventos da plataforma (docs/15);
- **Open Finance e OCR** integram-se como módulos independentes, com motor de OCR substituível (docs/06, §12);
- **Infraestrutura de deploy flexível**: CDN para aplicações estáticas, API em qualquer runtime Node/edge, PostgreSQL em qualquer provedor, ambientes locais reproduzíveis via Docker;
- **Contratos compartilhados** (`@kifra/shared`) eliminam divergência de tipos entre clientes e API;
- **Custo operacional** com curva de crescimento inferior à de arquiteturas com SSR acoplado.

### 6.2 Impactos negativos e custos aceitos

- A disciplina de camadas (Controller → Service → Business Rules → Repository) depende de convenção estrutural obrigatória, revisão de código e lint de fronteiras — sem imposição de framework;
- O pacote `@kifra/shared` exige governança para não se tornar repositório genérico de código;
- O contrato para o Flutter dependerá de documentação disciplinada até a adoção de geração de OpenAPI (prevista: `@hono/zod-openapi`);
- Dois artefatos de deploy (Web e API) em vez de um, com orquestração de ambientes correspondente;
- Testes automatizados tornam-se obrigatórios a partir da primeira Sprint com regras de negócio (Sprint 03 em diante).

### 6.3 Consequências documentais (obrigatórias na entrega da Sprint 02)

- **docs/06_STACK_TECNOLOGICA.md** — atualização de §7 (Backend: Hono), §9 (ORM: Drizzle) e inclusão de Docker;
- **docs/07_ARQUITETURA.md** — registro oficial do conceito de Server Functions e da organização de pacotes (`apps/api`, `database`, `shared`);
- Esta ADR passa a integrar o acervo oficial em `docs/adr/`, iniciando o registro contínuo de decisões arquiteturais do projeto.

### 6.4 Reversibilidade

A decisão é parcialmente reversível: por preservar o fluxo de camadas documentado (Controller → Service → Business Rules → Repository), as camadas de regra de negócio e de dados poderiam ser portadas para outro framework HTTP ou outro ORM com esforço concentrado nas bordas (rotas e repositórios), sem reescrita de regras. As migrations do Drizzle são SQL versionado, preservando o banco independentemente do ORM.

---

## 7. Registro de aprovação

Análise comparativa apresentada pela Engenharia, aprovada pelo Product Owner em 2026-08-07, com a seguinte deliberação:

> "Fica oficialmente aprovada a seguinte arquitetura para o projeto: React 19, TypeScript, Vite, Hono, PostgreSQL, Drizzle ORM, TanStack Query, Docker. A API passa a ser oficialmente o núcleo da plataforma. Esta decisão substitui definitivamente a arquitetura originalmente prevista com NestJS + Prisma."
