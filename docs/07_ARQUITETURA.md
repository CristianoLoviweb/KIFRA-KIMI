# KIFRA
## Documento 07 — Arquitetura

**Documento:** 07_ARQUITETURA.md  
**Versão:** 1.1.0  
**Status:** Em Desenvolvimento  
**Última atualização:** 07/08/2026

> **Nota de revisão (1.1.0):** atualizado conforme o **ADR-001 — Arquitetura da Plataforma** (`docs/adr/ADR-001_ARQUITETURA_DA_PLATAFORMA.md`). Incluída a definição oficial de **Server Functions** (seção 11.1), a organização física dos pacotes do monorepo (seção 12.1) e a camada de Server Functions na arquitetura dos módulos (seção 13).

---

# 1. Objetivo

Este documento define oficialmente a arquitetura da plataforma KIFRA.

Seu objetivo é estabelecer os princípios arquiteturais que deverão orientar todo o desenvolvimento do projeto, garantindo escalabilidade, segurança, padronização, reutilização de código e facilidade de manutenção.

A arquitetura descrita neste documento deverá ser considerada a única referência oficial para o desenvolvimento da plataforma.

Nenhuma decisão estrutural poderá ser tomada sem atualização desta documentação.

---

# 2. Filosofia da Arquitetura

A arquitetura do KIFRA foi concebida para acompanhar a evolução da plataforma durante muitos anos.

O projeto não foi pensado apenas para atender às necessidades atuais, mas para permitir crescimento contínuo sem necessidade de grandes reestruturações.

Toda decisão arquitetural deverá respeitar os seguintes princípios:

- modularização;
- baixo acoplamento;
- alta coesão;
- reutilização;
- escalabilidade;
- segurança;
- documentação;
- facilidade de manutenção.

Toda nova funcionalidade deverá integrar-se naturalmente à arquitetura existente.

A arquitetura nunca deverá ser moldada por uma funcionalidade específica.

As funcionalidades deverão adaptar-se à arquitetura definida.

---

# 3. Visão Geral da Plataforma

O KIFRA será composto por um conjunto de aplicações independentes que compartilharão a mesma infraestrutura, a mesma regra de negócio e a mesma base de dados.

Cada aplicação possuirá responsabilidades específicas, porém todas utilizarão exatamente a mesma API.

Nenhuma aplicação implementará regras de negócio próprias.

Toda inteligência estará centralizada na plataforma.

---

# 4. Arquitetura Geral

```
                           KIFRA PLATFORM

    ┌────────────────────────────────────────────────────────────┐
    │                                                            │
    │                      Aplicações                            │
    │                                                            │
    │   Mobile        Web         Admin         API Docs         │
    └───────────────┬───────────────┬────────────────────────────┘
                    │               │
                    └───────┬───────┘
                            │
                            ▼

                     KIFRA API

                            │

            ┌───────────────┼────────────────┐

            ▼               ▼                ▼

      Authentication    Business Layer    Intelligence

            │               │                │

            └───────────────┼────────────────┘

                            ▼

                     PostgreSQL Database

                            │

            ┌───────────────┼────────────────┐

            ▼               ▼                ▼

        File Storage     Notifications      Logs
```

---

# 5. Componentes da Plataforma

A plataforma será composta pelos seguintes componentes principais.

## Mobile

Aplicativo oficial destinado aos usuários finais.

Será responsável pela maior parte da interação diária com a plataforma.

Sua responsabilidade limita-se à apresentação das informações.

Nenhuma regra de negócio deverá existir no aplicativo.

---

## Plataforma Web

Aplicação destinada aos usuários que preferem utilizar computadores.

Compartilhará exatamente a mesma API utilizada pelo aplicativo móvel.

A experiência poderá ser diferente, porém as regras serão exatamente as mesmas.

---

## Painel Administrativo

Aplicação exclusiva da equipe KIFRA.

Responsável pela administração da plataforma.

Entre suas responsabilidades:

- usuários;
- planos;
- assinaturas;
- auditoria;
- monitoramento;
- suporte;
- configurações.

---

## API

A API constitui o núcleo da plataforma.

Toda regra de negócio estará concentrada nela.

Todas as aplicações deverão comunicar-se exclusivamente através da API oficial.

---

## Banco de Dados

Responsável pelo armazenamento permanente das informações.

Nenhuma aplicação acessará diretamente o banco de dados.

Todo acesso ocorrerá através da API.

---

## Inteligência KIFRA

Camada responsável por toda inteligência da plataforma.

A Inteligência KIFRA será independente da API, permitindo evolução contínua sem impacto na arquitetura principal.

---

# 6. Arquitetura em Camadas

Toda plataforma seguirá uma arquitetura baseada em camadas.

```
Usuário

↓

Aplicação

↓

API

↓

Serviços

↓

Regras de Negócio

↓

Repositórios

↓

Banco de Dados
```

Cada camada possuirá responsabilidades bem definidas.

Nenhuma camada poderá assumir responsabilidades pertencentes a outra.

---

# 7. Princípio da Fonte Única de Verdade

Uma das principais diretrizes da arquitetura do KIFRA é a existência de apenas uma fonte oficial para cada informação.

Por exemplo:

O saldo financeiro será calculado exclusivamente pela camada de negócio.

O aplicativo nunca realizará cálculos próprios.

Da mesma forma:

- metas;
- patrimônio;
- planejamento financeiro;
- indicadores;
- tributos;
- previsões;

sempre serão processados pela plataforma central.

Essa abordagem garante consistência entre Mobile, Web e Administração.

---

# 8. Arquitetura das Aplicações

Embora existam diferentes aplicações, todas compartilharão exatamente as mesmas regras de negócio.

Cada aplicação possuirá responsabilidades específicas.

## Mobile

Responsável pela utilização diária da plataforma.

Foco em:

- rapidez;
- simplicidade;
- notificações;
- consultas;
- lançamentos.

---

## Web

Responsável por proporcionar maior produtividade em computadores.

Ideal para:

- planejamento financeiro;
- relatórios;
- patrimônio;
- análises.

---

## Administração

Destinada exclusivamente à gestão da plataforma.

Não compartilhará componentes visuais com o aplicativo do usuário.

Sua arquitetura será independente.

---

## API

Única responsável por:

- autenticação;
- autorização;
- validações;
- regras de negócio;
- persistência;
- auditoria;
- integração com Inteligência KIFRA.

---

# 9. Arquitetura da Inteligência KIFRA

A Inteligência KIFRA constitui um conjunto de motores especializados.

Ela não será um chatbot.

Ela será uma camada inteligente da plataforma.

Sua arquitetura inicial será composta pelos seguintes motores.

## Planner Engine

Responsável pelo planejamento financeiro.

Entre suas funções:

- distribuição de receitas;
- organização do orçamento;
- previsão de saldo;
- planejamento mensal.

---

## Finance Engine

Responsável pela análise financeira.

Entre suas funções:

- hábitos de consumo;
- evolução financeira;
- desperdícios;
- indicadores.

---

## Goals Engine

Responsável pelas metas financeiras.

Entre suas responsabilidades:

- acompanhamento;
- previsões;
- recomendações;
- estimativas.

---

## Fiscal Engine

Responsável por documentos fiscais.

Inclui:

- OCR;
- leitura de notas fiscais;
- interpretação tributária;
- indicadores fiscais.

---

## Insights Engine

Responsável pela geração de recomendações inteligentes.

Entre elas:

- oportunidades de economia;
- alertas;
- tendências;
- comparações.

---

## Conversation Engine

Responsável pela comunicação com o usuário.

Seu papel será transformar análises técnicas em linguagem simples, objetiva e compreensível.

Ele nunca executará cálculos financeiros diretamente.

Toda resposta será construída utilizando os demais motores da Inteligência KIFRA.

---

# 10. Fluxo Geral da Plataforma

Todo processamento seguirá o fluxo abaixo.

```
Usuário

↓

Aplicação

↓

API

↓

Business Layer

↓

Inteligência KIFRA

↓

Banco de Dados

↓

Resposta

↓

Aplicação

↓

Usuário
```

Dessa forma, todas as aplicações compartilharão exatamente os mesmos resultados e regras de negócio.

# 11. Arquitetura da API

A API representa o núcleo da plataforma KIFRA.

Toda regra de negócio será implementada exclusivamente na API.

Nenhuma aplicação (Mobile, Web ou Administração) poderá implementar regras próprias.

A API deverá ser totalmente independente da interface utilizada pelo usuário.

Sua principal responsabilidade será garantir que qualquer aplicação obtenha exatamente o mesmo resultado ao executar uma determinada operação.

---

# 11.1. Server Functions

Conforme decisão registrada no ADR-001, a API expõe oficialmente suas capacidades através de **Server Functions**.

Server Functions são as funções públicas tipadas expostas pela API. Cada módulo da plataforma define seu contrato através de suas Server Functions, que constituem a **única porta de entrada** que qualquer aplicação ou integração poderá invocar.

Princípios obrigatórios:

- toda operação da plataforma é executada através de uma Server Function;
- nenhuma aplicação (Web, Mobile, Administração) ou integração (Open Finance, OCR, APIs públicas, webhooks, parceiros) acessa Service, Repository ou Banco de Dados diretamente;
- cada Server Function possui contrato tipado, definido e versionado no pacote compartilhado `@kifra/shared`;
- as Server Functions são expostas externamente sob o prefixo versionado `/v1`;
- a evolução de uma Server Function deverá preservar compatibilidade com seus consumidores.

A camada de rotas (Controller) da API existe exclusivamente para transportar as requisições até as Server Functions correspondentes, não possuindo qualquer regra de negócio.

---

# 12. Organização da API

A API será organizada por módulos independentes.

Cada módulo possuirá suas próprias regras de negócio, serviços, validações e repositórios.

Estrutura prevista:

```
API

Authentication

Users

Accounts

Categories

Transactions

Cards

Goals

Budgets

Reports

Documents

Fiscal

Investments

Notifications

Subscriptions

Administration

Intelligence
```

Cada módulo deverá ser desenvolvido de forma desacoplada dos demais.

A comunicação ocorrerá apenas através de interfaces públicas.

---

# 12.1. Organização Física dos Pacotes

Conforme o ADR-001, a plataforma é organizada como um monorepo com npm workspaces, composto pelos seguintes pacotes oficiais:

```
KIFRA

apps/

  web/        Aplicação Web (React + Vite) — consome exclusivamente a API

  api/        API oficial (@kifra/api, Hono) — expõe as Server Functions sob /v1

database/     Pacote de persistência (@kifra/database, Drizzle ORM) — schema, migrações e seeds

shared/       Pacote de contratos (@kifra/shared) — tipos, schemas Zod, DTOs e catálogo de eventos
```

Regras obrigatórias:

- `apps/api` é o único pacote autorizado a acessar `database`;
- `shared` não contém regra de negócio nem acesso a banco — apenas contratos;
- `apps/web` comunica-se com a plataforma exclusivamente através das Server Functions expostas em `/v1`;
- nenhum pacote poderá contornar essas dependências.

---

# 13. Arquitetura dos Módulos

Cada módulo deverá seguir obrigatoriamente a seguinte estrutura.

```
Controller (Rotas)

↓

Server Functions

↓

Service

↓

Business Rules

↓

Repository

↓

Database
```

### Controller

Responsável apenas por receber requisições e retornar respostas.

Nenhuma regra de negócio poderá existir nesta camada.

---

### Server Functions

Camada de contrato público do módulo (ver seção 11.1).

Responsável por expor as operações oficiais do módulo de forma tipada.

Nenhuma aplicação ou integração poderá ultrapassar esta camada.

---

### Service

Responsável por coordenar as operações do módulo.

Controla o fluxo da aplicação.

---

### Business Rules

Camada responsável pelas regras oficiais do sistema.

Toda lógica financeira deverá existir aqui.

Exemplos:

- cálculo de saldo;
- validação de metas;
- distribuição de receitas;
- cálculo patrimonial;
- previsão financeira.

---

### Repository

Responsável exclusivamente pelo acesso aos dados.

Nenhuma regra de negócio deverá existir nesta camada.

---

### Banco de Dados

Responsável apenas pelo armazenamento permanente das informações.

---

# 14. Arquitetura do Banco de Dados

O banco de dados armazenará exclusivamente informações persistentes.

Nenhum cálculo financeiro será armazenado quando puder ser obtido através de processamento.

Os dados deverão permanecer normalizados sempre que possível.

Toda alteração relevante deverá gerar registros de auditoria.

---

## Estrutura Geral

```
Usuários

↓

Contas

↓

Categorias

↓

Transações

↓

Documentos

↓

Metas

↓

Planejamento

↓

Patrimônio

↓

Investimentos

↓

Configurações
```

Cada entidade possuirá responsabilidade única.

---

# 15. Fluxo Oficial de uma Movimentação Financeira

Quando um usuário registrar uma movimentação financeira, o processamento ocorrerá da seguinte forma.

```
Usuário

↓

Aplicação

↓

API

↓

Validação

↓

Business Rules

↓

Banco de Dados

↓

Recalcular indicadores

↓

Recalcular metas

↓

Atualizar planejamento

↓

Atualizar patrimônio

↓

Gerar insights

↓

Retornar resposta
```

Todas as etapas deverão ocorrer automaticamente.

---

# 16. Fluxo do Planejamento Financeiro

Quando uma receita for registrada.

```
Receita registrada

↓

Business Layer

↓

Planner Engine

↓

Rateio Inteligente

↓

Goals Engine

↓

Atualização das metas

↓

Finance Engine

↓

Atualização dos indicadores

↓

Dashboard
```

Todo planejamento deverá considerar o histórico financeiro do usuário.

---

# 17. Fluxo do OCR

Quando um documento financeiro for enviado.

```
Documento

↓

Upload

↓

OCR

↓

Extração de dados

↓

Validação

↓

Parser

↓

Banco de Dados

↓

Finance Engine

↓

Dashboard

↓

Inteligência KIFRA
```

O OCR nunca deverá gravar informações diretamente no banco.

Todo processamento passará pelas regras de negócio.

---

# 18. Fluxo da Leitura de Notas Fiscais

```
Nota Fiscal

↓

OCR

↓

Leitura do QR Code (quando disponível)

↓

Extração dos dados

↓

Itens

↓

Tributos

↓

Fornecedor

↓

Forma de pagamento

↓

Validação

↓

Banco de Dados

↓

Fiscal Engine

↓

Insights Tributários

↓

Dashboard
```

A plataforma deverá permitir futura substituição do mecanismo OCR sem impacto arquitetural.

---

# 19. Fluxo da Inteligência KIFRA

Quando o usuário solicitar uma recomendação.

Exemplo:

"Kifra, recebi R$ 5.000. Como devo dividir esse dinheiro?"

O fluxo será:

```
Usuário

↓

Conversation Engine

↓

Planner Engine

↓

Finance Engine

↓

Goals Engine

↓

Business Rules

↓

Resposta personalizada

↓

Usuário
```

Cada motor será responsável apenas por sua especialidade.

Nenhum Engine deverá assumir responsabilidades pertencentes a outro.

---

# 20. Fluxo das Metas

Sempre que ocorrer qualquer movimentação financeira.

```
Nova movimentação

↓

Business Layer

↓

Goals Engine

↓

Recalcular progresso

↓

Recalcular previsão

↓

Atualizar Dashboard

↓

Gerar Insights
```

As metas nunca dependerão de atualização manual.

---

# 21. Fluxo de Autenticação

```
Login

↓

API

↓

Validação

↓

JWT

↓

Refresh Token

↓

Permissões

↓

Sessão

↓

Aplicação
```

Todo controle de autenticação ocorrerá na API.

---

# 22. Fluxo de Comunicação

Nenhuma aplicação comunicará diretamente com outra.

A comunicação ocorrerá exclusivamente através da API.

```
Mobile

↓

API

↓

Banco

↓

API

↓

Web
```

Ou

```
Admin

↓

API

↓

Banco

↓

API

↓

Mobile
```

Isso garante consistência total da informação.

---

# 23. Eventos do Sistema

Toda alteração relevante deverá gerar eventos internos.

Exemplos:

- usuário criado;
- receita registrada;
- despesa registrada;
- meta criada;
- meta concluída;
- documento importado;
- nota fiscal processada;
- assinatura criada;
- assinatura cancelada.

Esses eventos poderão ser utilizados futuramente por notificações, auditoria e Inteligência KIFRA.

---

# 24. Auditoria

Toda operação crítica deverá possuir registro de auditoria.

Entre elas:

- autenticação;
- alteração cadastral;
- alteração financeira;
- exclusão de informações;
- alterações de assinatura;
- alterações administrativas.

A auditoria será centralizada e independente dos módulos.

---

# 25. Integração entre os Módulos

Os módulos deverão ser independentes.

Entretanto poderão consumir informações públicas de outros módulos.

Exemplo:

```
Metas

↓

Consulta Transações

↓

Finance Engine

↓

Dashboard
```

Nenhum módulo poderá acessar diretamente o banco pertencente a outro módulo.

Toda integração ocorrerá através de serviços internos.

---

# 26. Escalabilidade da Arquitetura

A arquitetura deverá permitir a inclusão de novos módulos sem necessidade de reestruturação da plataforma.

Novos componentes poderão ser adicionados através de módulos independentes.

Entre os módulos previstos futuramente:

- Educação Financeira;
- Planejamento Familiar;
- Open Finance;
- Integrações Bancárias;
- Declaração de Imposto de Renda;
- Gestão Patrimonial Avançada;
- Marketplace de Serviços Financeiros.

A arquitetura deverá permanecer preparada para suportar essas evoluções sem impacto estrutural significativo.

# 27. Arquitetura de Segurança

A segurança constitui um dos pilares fundamentais da plataforma KIFRA.

Todas as decisões arquiteturais deverão considerar a proteção dos dados dos usuários como prioridade absoluta.

Nenhuma funcionalidade poderá comprometer a confidencialidade, integridade ou disponibilidade das informações armazenadas.

Toda comunicação entre aplicações deverá ocorrer utilizando protocolos seguros.

Os dados sensíveis deverão permanecer protegidos tanto durante a transmissão quanto durante o armazenamento.

---

# 28. Princípios de Segurança

Toda arquitetura deverá obedecer obrigatoriamente aos seguintes princípios.

## Menor Privilégio

Cada usuário possuirá apenas as permissões estritamente necessárias.

---

## Defesa em Camadas

A segurança deverá existir em todos os níveis da plataforma.

- Aplicação
- API
- Banco de Dados
- Infraestrutura

---

## Validação Centralizada

Toda validação ocorrerá na API.

As aplicações clientes poderão realizar validações para melhorar a experiência do usuário, porém essas validações nunca substituirão a validação oficial da plataforma.

---

## Auditoria Permanente

Toda operação crítica deverá ser registrada.

Nenhuma alteração financeira relevante poderá ocorrer sem geração de auditoria.

---

# 29. Escalabilidade

A arquitetura deverá permitir crescimento contínuo da plataforma.

Novos módulos deverão ser adicionados sem necessidade de alterar a estrutura principal do sistema.

A escalabilidade deverá ocorrer em diferentes níveis.

## Escalabilidade Funcional

Novos módulos poderão ser adicionados sem impactar módulos existentes.

---

## Escalabilidade Horizontal

A API deverá permitir futura distribuição em múltiplas instâncias.

---

## Escalabilidade Vertical

A infraestrutura deverá permitir ampliação gradual de recursos computacionais.

---

# 30. Performance

Toda funcionalidade deverá priorizar desempenho.

Princípios obrigatórios:

- evitar consultas desnecessárias;
- evitar processamento duplicado;
- minimizar transferência de dados;
- utilizar paginação quando necessário;
- reutilizar informações já processadas sempre que possível.

A experiência do usuário deverá permanecer fluida independentemente do crescimento da plataforma.

---

# 31. Modularização

O KIFRA será desenvolvido como uma plataforma modular.

Cada módulo possuirá:

- responsabilidade única;
- documentação própria;
- regras próprias;
- testes próprios;
- baixo acoplamento.

A remoção ou inclusão de módulos não deverá comprometer o restante da plataforma.

---

# 32. Reutilização

Sempre que possível deverão ser reutilizados:

- componentes visuais;
- serviços;
- regras de negócio;
- modelos;
- validações;
- interfaces.

Duplicação de código deverá ser evitada.

---

# 33. Padronização

Todo o projeto deverá seguir padrões únicos.

Entre eles:

- nomenclatura;
- estrutura de pastas;
- arquitetura;
- componentes;
- documentação;
- estilo de código;
- versionamento.

Essa padronização facilitará a manutenção e permitirá que diferentes desenvolvedores trabalhem simultaneamente na plataforma.

---

# 34. Independência entre Aplicações

As aplicações Mobile, Web e Administração deverão evoluir independentemente.

Entretanto todas compartilharão:

- API;
- Banco de Dados;
- Inteligência KIFRA;
- Regras de Negócio.

Essa abordagem elimina inconsistências entre plataformas.

---

# 35. Compatibilidade

Toda evolução da plataforma deverá preservar compatibilidade com:

- banco de dados;
- API;
- documentação;
- módulos existentes.

Mudanças incompatíveis deverão ser cuidadosamente planejadas e documentadas.

---

# 36. Inteligência KIFRA

A Inteligência KIFRA deverá permanecer completamente desacoplada da interface.

Sua evolução não poderá depender de alterações nas aplicações.

Novos motores especializados poderão ser adicionados futuramente.

Toda inteligência deverá consumir exclusivamente informações autorizadas pelo usuário.

A Inteligência KIFRA nunca executará alterações financeiras automaticamente.

Sua responsabilidade será:

- interpretar;
- explicar;
- recomendar;
- prever;
- orientar.

A decisão final sempre pertencerá ao usuário.

---

# 37. Arquitetura para Evolução Contínua

A arquitetura deverá permitir evolução constante.

Entre as expansões previstas estão:

- novos módulos;
- novas aplicações;
- novos motores de Inteligência KIFRA;
- novas integrações;
- novos serviços financeiros.

Nenhuma dessas evoluções deverá exigir reestruturação completa da plataforma.

---

# 38. Padrões Arquiteturais

Toda decisão técnica deverá respeitar obrigatoriamente os seguintes princípios.

## Simplicidade

A solução mais simples deverá ser priorizada sempre que atender aos requisitos do projeto.

---

## Clareza

O código deverá ser facilmente compreendido.

---

## Responsabilidade Única

Cada componente deverá possuir apenas uma responsabilidade.

---

## Reutilização

Evitar duplicação.

---

## Baixo Acoplamento

Os módulos deverão depender o mínimo possível uns dos outros.

---

## Alta Coesão

Cada módulo deverá concentrar funcionalidades relacionadas ao seu domínio.

---

## Documentação

Nenhuma alteração estrutural poderá existir sem atualização documental.

---

## Escalabilidade

Toda decisão deverá considerar o crescimento futuro da plataforma.

---

# 39. Arquitetura como Fonte Oficial

Este documento constitui a referência oficial da arquitetura do KIFRA.

Sempre que houver conflito entre código e documentação, a documentação deverá prevalecer até que a divergência seja analisada e resolvida.

Nenhuma Sprint poderá alterar a arquitetura oficial sem atualização deste documento.

---

# 40. Considerações Finais

O KIFRA foi concebido como uma plataforma de longo prazo.

Sua arquitetura não foi projetada apenas para atender às necessidades atuais, mas para sustentar sua evolução durante muitos anos.

A combinação entre aplicações independentes, API centralizada, módulos desacoplados e a Inteligência KIFRA permitirá que a plataforma cresça continuamente sem comprometer simplicidade, desempenho, segurança ou qualidade.

Toda decisão arquitetural deverá preservar estes princípios.

O sucesso da arquitetura será medido pela capacidade de permitir evolução contínua da plataforma sem necessidade de grandes reestruturações, mantendo sempre uma experiência consistente para os usuários e uma base sólida para os desenvolvedores.