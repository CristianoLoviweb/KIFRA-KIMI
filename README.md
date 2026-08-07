# 💚 KIFRA

> Plataforma inteligente de gestão financeira pessoal e empresarial (MEI), desenvolvida para transformar dados financeiros em decisões inteligentes.

---

# Nossa Missão

Construir a plataforma de inteligência financeira mais completa do Brasil, permitindo que qualquer pessoa ou pequeno empreendedor tome decisões financeiras melhores através da tecnologia, da automação e da Inteligência KIFRA.

# Visão Geral

O **KIFRA** é uma plataforma moderna de inteligência financeira que combina gestão financeira, planejamento, inteligência artificial e automação para ajudar pessoas físicas e MEIs a conquistarem maior controle sobre sua vida financeira.

Mais do que registrar receitas e despesas, o KIFRA foi concebido para atuar como um verdadeiro assistente financeiro pessoal.

A plataforma será composta por múltiplas aplicações que compartilham uma única arquitetura e uma única base de conhecimento.

---

# Ecossistema KIFRA

```
              KIFRA PLATFORM

        ┌────────────┼────────────┐
        │            │            │

    Mobile App     Web App     Admin

                │
                ▼

              API

                │
                ▼

        Banco de Dados

                │
                ▼

      Inteligência KIFRA
```

Todas as aplicações utilizam a mesma API, o mesmo banco de dados e os mesmos motores de inteligência.

---

# Aplicações

## 📱 Mobile

Aplicativo principal para Android e iOS.

Destinado ao usuário final.

---

## 💻 Web

Versão desktop da plataforma.

Voltada para usuários que preferem trabalhar em computadores.

Principalmente MEIs, profissionais liberais e usuários avançados.

---

## ⚙️ Admin

Painel administrativo da plataforma.

Responsável por:

- usuários
- planos
- assinaturas
- suporte
- auditoria
- IA
- monitoramento
- configurações gerais

---

## 🔌 API

Responsável por toda regra de negócio da plataforma.

Nenhuma aplicação acessará diretamente o banco de dados.

---

# Inteligência KIFRA

A Inteligência KIFRA será composta por diversos motores especializados.

Entre eles:

- Planejamento Financeiro
- Rateio Inteligente
- Metas Financeiras
- Inteligência Tributária
- OCR de Documentos
- Leitura de Notas Fiscais
- Recomendações Financeiras
- Insights Inteligentes
- Conversação Natural

Toda inteligência será baseada nos dados do próprio usuário, respeitando suas preferências e objetivos.

---

# Público

A plataforma atenderá dois grandes públicos.

## Pessoa Física

Organização financeira pessoal.

Controle de receitas.

Controle de despesas.

Metas.

Planejamento financeiro.

Educação financeira.

---

## MEI

Além dos recursos da pessoa física:

- Fluxo de Caixa
- Contas a Receber
- Contas a Pagar
- Clientes
- Fornecedores
- Documentos Fiscais
- Inteligência Tributária
- Relatórios Empresariais

---

# Estrutura do Projeto

```
KIFRA-KIMI

docs/
business/
intelligence/
modules/
apps/
database/
roadmap/
sprints/
assets/
scripts/
frontend/
backend/
shared/
```

A documentação oficial encontra-se na pasta **docs**.

---

# Pré-requisitos

Requisitos mínimos para executar o projeto localmente:

- **Node.js** 24 ou superior
- **npm** 11 ou superior
- **Docker Desktop**
- **Git**

Observações importantes:

- O Docker Desktop deve estar iniciado antes da execução da aplicação.
- O PostgreSQL será provisionado automaticamente pelo Docker Compose — não é necessário instalar o PostgreSQL manualmente.
- O arquivo `.env` deve ser criado a partir do `.env.example` antes da primeira execução.

---

# Primeira execução

## 1. Criar o arquivo de variáveis de ambiente

Linux/macOS:

```bash
cp .env.example .env
```

Windows (Prompt de Comando):

```cmd
copy .env.example .env
```

## 2. Iniciar o Docker Desktop

O Docker Desktop deve estar em execução antes dos próximos passos.

## 3. Executar os comandos

```bash
npm install

npm run db:up

npm run db:migrate

npm run db:seed

npm run dev
```

Finalidade de cada comando:

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências de todos os pacotes do monorepo (Web, API, database e shared). |
| `npm run db:up` | Inicia o container do PostgreSQL via Docker Compose. |
| `npm run db:migrate` | Aplica as migrações, criando a estrutura do banco de dados. |
| `npm run db:seed` | Executa o mecanismo de seeds do banco de dados. |
| `npm run dev` | Inicia simultaneamente a API (Server Functions em `/v1`) e a aplicação Web. |

Observações importantes:

- O Docker Desktop deve estar iniciado antes da execução.
- O PostgreSQL será criado automaticamente via Docker Compose.
- O arquivo `.env` deve existir antes da execução da API.

---

# Filosofia

O KIFRA foi desenvolvido seguindo alguns princípios fundamentais.

- Simplicidade acima da complexidade.
- Segurança acima da conveniência.
- Organização acima da improvisação.
- Inteligência acima de automação.
- Evolução baseada em documentação.

Nenhuma funcionalidade será implementada sem documentação prévia.

---

# Tecnologias

A stack tecnológica oficial encontra-se em:

```
docs/06_STACK_TECNOLOGICA.md
```

---

# Documentação

Toda documentação oficial do projeto está disponível na pasta:

```
docs/
```

Nenhuma decisão arquitetural deverá ser tomada fora da documentação oficial.

---

# Roadmap

O planejamento completo encontra-se em:

```
roadmap/
```

---

# Status

🟢 Em desenvolvimento.

Versão inicial da plataforma.

---

# Licença

Projeto proprietário.

Todos os direitos reservados.

© KIFRA