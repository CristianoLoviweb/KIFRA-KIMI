# KIFRA
## Documento 06 — Stack Tecnológica

**Documento:** 06_STACK_TECNOLOGICA.md  
**Versão:** 1.1.0  
**Status:** Em Desenvolvimento  
**Última atualização:** 07/08/2026

> **Nota de revisão (1.1.0):** os capítulos 7 e 9 foram atualizados conforme o **ADR-001 — Arquitetura da Plataforma** (`docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md`), que substitui definitivamente a arquitetura originalmente prevista com NestJS + Prisma pela stack **Hono + Drizzle ORM**, e inclui **Docker** como mecanismo oficial de infraestrutura local.

---

# 1. Objetivo

Este documento define oficialmente a Stack Tecnológica utilizada pela plataforma KIFRA.

Todas as aplicações deverão seguir as tecnologias aqui definidas.

Nenhuma alteração de stack poderá ocorrer sem atualização deste documento.

---

# 2. Filosofia Tecnológica

A stack do KIFRA foi escolhida considerando os seguintes princípios:

- desempenho;
- escalabilidade;
- segurança;
- facilidade de manutenção;
- produtividade;
- documentação;
- comunidade ativa;
- longevidade.

A plataforma deverá permanecer moderna durante muitos anos, reduzindo a necessidade de grandes reescritas.

---

# 3. Arquitetura Geral

A plataforma será composta por aplicações independentes que compartilham a mesma API e a mesma base de dados.

```
                 KIFRA PLATFORM

        ┌────────────┼────────────┐
        │            │            │

     Mobile        Web         Admin

                │
                ▼

              API

                │
                ▼

          PostgreSQL

                │
                ▼

      Inteligência KIFRA
```

---

# 4. Aplicativo Mobile

## Tecnologia

Flutter

---

## Linguagem

Dart

---

## Motivos da escolha

Flutter foi escolhido por oferecer:

- desempenho próximo ao nativo;
- único código para Android e iOS;
- excelente experiência do usuário;
- alta produtividade;
- grande comunidade;
- manutenção simplificada.

---

# 5. Plataforma Web

## Tecnologia

React

---

## Linguagem

TypeScript

---

## Ferramentas

- React
- Vite
- React Router
- Tailwind CSS
- shadcn/ui

---

## Objetivo

Oferecer uma versão desktop completa da plataforma para usuários que preferem trabalhar em computadores.

---

# 6. Painel Administrativo

## Tecnologia

React

---

## Linguagem

TypeScript

---

## Objetivo

Administrar toda a plataforma KIFRA.

Inclui:

- usuários;
- planos;
- assinaturas;
- suporte;
- auditoria;
- configurações;
- monitoramento.

---

# 7. Backend

## Tecnologia

Hono

---

## Linguagem

TypeScript

---

## Motivos da escolha

Conforme decisão registrada no ADR-001, Hono oferece:

- arquitetura modular e leve;
- alto desempenho;
- excelente organização por módulos;
- validação tipada com Zod;
- aderência a padrões Web;
- suporte a APIs modernas.

A API é oficialmente o núcleo da plataforma e expõe suas capacidades através de **Server Functions** — as funções públicas tipadas que constituem o contrato de cada módulo e a única porta de entrada permitida para qualquer aplicação ou integração (ver `docs/07_ARQUITETURA.md`).

Toda regra de negócio deverá residir no backend.

---

# 8. Banco de Dados

## Tecnologia

PostgreSQL

---

## Motivos da escolha

- robustez;
- confiabilidade;
- integridade transacional;
- excelente desempenho;
- escalabilidade;
- recursos avançados.

Nenhuma aplicação acessará diretamente o banco.

Toda comunicação ocorrerá através da API.

---

# 9. ORM

Drizzle ORM.

Responsável pelo acesso ao banco de dados e pelo versionamento do schema através de migrações geradas pelo drizzle-kit, conforme decisão registrada no ADR-001.

---

# 9.1. Containers

Docker.

O PostgreSQL é disponibilizado localmente através de Docker Compose, garantindo ambiente reproduzível e idêntico para todos os desenvolvedores.

---

# 10. Autenticação

Autenticação baseada em:

- JWT
- Refresh Token
- Controle de Sessões
- Criptografia
- MFA (futuro)

---

# 11. Inteligência KIFRA

A camada de Inteligência KIFRA será composta por motores especializados.

Entre eles:

- Planner Engine
- Finance Engine
- Fiscal Engine
- Goals Engine
- Insights Engine
- Conversation Engine

Toda Inteligência utilizará dados autorizados pelo próprio usuário.

---

# 12. OCR

Leitura de:

- comprovantes;
- notas fiscais;
- documentos financeiros.

A arquitetura deverá permitir substituição futura do motor OCR sem alterações estruturais.

---

# 13. API

A API será o núcleo da plataforma.

Todas as aplicações deverão consumir exclusivamente a API oficial.

Nenhuma regra de negócio poderá existir no Frontend.

---

# 14. Versionamento

O projeto utilizará Git.

Toda evolução ocorrerá através de Sprints documentadas.

---

# 15. Ambiente de Desenvolvimento

Ferramentas principais:

- Visual Studio Code
- Git
- GitHub
- Node.js
- Flutter SDK
- Android Studio
- PostgreSQL
- Docker

---

# 16. Ambiente de Produção

A infraestrutura deverá permitir crescimento horizontal da plataforma.

Entre os componentes previstos:

- API
- Banco PostgreSQL
- Storage
- Cache
- Backup
- Monitoramento

A escolha definitiva dos serviços de hospedagem será documentada futuramente.

---

# 17. Tecnologias Futuras

A arquitetura deverá permitir futura integração com:

- Open Banking;
- APIs Bancárias;
- Pix;
- Inteligência Artificial;
- Serviços de OCR;
- Notificações Push;
- Webhooks;
- Integrações de terceiros.

---

# 18. Tecnologias Não Utilizadas

Para preservar simplicidade e manutenção do projeto, não serão utilizadas tecnologias que aumentem desnecessariamente a complexidade da plataforma.

Toda nova tecnologia deverá apresentar benefícios claros antes de ser adotada.

---

# 19. Princípios Arquiteturais

Toda tecnologia adotada deverá respeitar:

- baixo acoplamento;
- alta coesão;
- modularização;
- reutilização;
- escalabilidade;
- segurança;
- documentação.

---

# 20. Considerações Finais

A Stack Tecnológica do KIFRA foi definida para garantir que a plataforma possa evoluir continuamente durante muitos anos, preservando desempenho, qualidade, segurança e facilidade de manutenção.

Qualquer alteração deverá ser cuidadosamente avaliada e documentada antes de sua implementação.