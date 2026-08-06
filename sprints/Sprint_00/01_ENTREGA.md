# Entrega Sprint 00

# KIFRA — Sprint 00 — Fundação da Plataforma

**Documento:** 01_ENTREGA.md  
**Sprint:** 00  
**Era:** Era da Fundação  
**Status:** Implementação concluída para homologação  
**Data da entrega:** 06/08/2026  

---

# 1. Resumo Executivo

A Sprint 00 foi implementada com o objetivo exclusivo de construir a fundação técnica do frontend Web do KIFRA, sem qualquer funcionalidade financeira, regra de negócio, integração, autenticação, persistência ou Inteligência KIFRA.

O trabalho realizado removeu o template padrão do Vite e estabeleceu uma base React + TypeScript organizada, com Tailwind CSS, base shadcn/ui, React Router, Providers estruturais, ErrorBoundary, LoadingScreen, Layout principal, páginas base e aliases oficiais.

A implementação seguiu como fonte de verdade:

- `AGENTS.md`;
- `README.md`;
- `docs/`;
- `sprints/Sprint_00/00_SPRINT.md`.

Nenhuma documentação oficial foi alterada. O único arquivo documental atualizado foi este relatório de entrega, previsto no fluxo da Sprint.

---

# 2. Escopo Implementado

## Implementado

- Limpeza do template Vite.
- Estrutura oficial de diretórios em `apps/web/src`.
- Configuração de aliases `@/`.
- Configuração de Tailwind CSS.
- Configuração inicial de shadcn/ui:
  - `components.json`;
  - `src/lib/utils.ts` com `cn`;
  - componente base `Button`;
  - tokens CSS com variáveis compatíveis com shadcn/ui.
- React Router com rotas:
  - `/`;
  - `/em-desenvolvimento`;
  - `*` para 404.
- Providers estruturais:
  - `ThemeProvider`;
  - `QueryProvider`;
  - `AppProvider`.
- `ErrorBoundary` de fundação.
- `LoadingScreen` básica.
- Layout principal com:
  - Header provisório;
  - área central;
  - Footer provisório.
- Páginas:
  - Home temporária;
  - Em desenvolvimento;
  - 404.
- Identidade visual oficial aplicada sem redesenho:
  - `logo-horizontal.png`;
  - `icone-claro.png`.
- Metadados do app ajustados para `pt-BR`, título KIFRA e favicon oficial.
- README do app Web substituído por orientações mínimas alinhadas ao projeto.

## Não implementado — fora de escopo

Não foi implementado:

- autenticação;
- login/cadastro;
- API;
- banco de dados;
- dashboard funcional;
- receitas/despesas/contas/cartões/categorias/metas;
- planejamento financeiro;
- Inteligência KIFRA;
- OCR;
- Open Finance;
- notificações;
- sincronizações;
- armazenamento local;
- integrações externas;
- qualquer regra de negócio.

---

# 3. Arquivos Criados

## Configuração

- `apps/web/components.json`
- `apps/web/postcss.config.js`
- `apps/web/tailwind.config.js`

## Assets de marca — cópia não modificada dos arquivos oficiais

- `apps/web/public/brand/icone-claro.png`
- `apps/web/public/brand/logo-horizontal.png`

## Aplicação

- `apps/web/src/app/App.tsx`

## Componentes

- `apps/web/src/components/index.ts`
- `apps/web/src/components/feedback/ErrorBoundary.tsx`
- `apps/web/src/components/feedback/LoadingScreen.tsx`
- `apps/web/src/components/ui/button-variants.ts`
- `apps/web/src/components/ui/button.tsx`

## Hooks

- `apps/web/src/hooks/index.ts`
- `apps/web/src/hooks/useTheme.ts`

## Layouts

- `apps/web/src/layouts/AppLayout.tsx`
- `apps/web/src/layouts/index.ts`

## Lib

- `apps/web/src/lib/constants.ts`
- `apps/web/src/lib/index.ts`
- `apps/web/src/lib/utils.ts`

## Páginas

- `apps/web/src/pages/index.ts`
- `apps/web/src/pages/home/HomePage.tsx`
- `apps/web/src/pages/not-found/NotFoundPage.tsx`
- `apps/web/src/pages/under-development/UnderDevelopmentPage.tsx`

## Providers

- `apps/web/src/providers/AppProvider.tsx`
- `apps/web/src/providers/QueryProvider.tsx`
- `apps/web/src/providers/ThemeProvider.tsx`
- `apps/web/src/providers/index.ts`
- `apps/web/src/providers/theme-context.ts`

## Rotas

- `apps/web/src/routes/index.ts`
- `apps/web/src/routes/paths.ts`
- `apps/web/src/routes/router.tsx`

## Estilos

- `apps/web/src/styles/globals.css`
- `apps/web/src/styles/index.css`
- `apps/web/src/styles/reset.css`
- `apps/web/src/styles/tokens.css`

## Tipos

- `apps/web/src/types/common.ts`
- `apps/web/src/types/index.ts`

## Marcadores de estrutura futura

- `apps/web/src/assets/.gitkeep`
- `apps/web/src/features/.gitkeep`
- `apps/web/src/providers/.gitkeep`
- `apps/web/src/services/.gitkeep`
- `apps/web/src/store/.gitkeep`
- `apps/web/src/utils/.gitkeep`

---

# 4. Arquivos Alterados

- `apps/web/README.md`
- `apps/web/index.html`
- `apps/web/package-lock.json`
- `apps/web/package.json`
- `apps/web/src/main.tsx`
- `apps/web/tsconfig.app.json`
- `apps/web/vite.config.ts`
- `sprints/Sprint_00/01_ENTREGA.md`

---

# 5. Arquivos Removidos

Restos do template Vite removidos:

- `apps/web/public/favicon.svg`
- `apps/web/public/icons.svg`
- `apps/web/src/App.css`
- `apps/web/src/App.tsx`
- `apps/web/src/assets/hero.png`
- `apps/web/src/assets/react.svg`
- `apps/web/src/assets/vite.svg`
- `apps/web/src/index.css`

---

# 6. Dependências Instaladas

## Dependências de runtime

### `react-router-dom@7.18.2`

- **Justificativa:** exigido pela Sprint para React Router e navegação.
- **Uso:** rotas `/`, `/em-desenvolvimento` e `*`.
- **Observação:** fixado com versão exata para previsibilidade da fundação.

### `@tanstack/react-query@5.101.4`

- **Justificativa:** solicitado na aprovação do plano para criação do `QueryProvider` estrutural.
- **Uso:** provider preparado, sem queries de negócio.

### `clsx@2.1.1`

- **Justificativa:** composição segura de classes para componentes base.
- **Uso:** `src/lib/utils.ts`.

### `tailwind-merge@3.6.0`

- **Justificativa:** evita conflitos de classes Tailwind em componentes reutilizáveis.
- **Uso:** `src/lib/utils.ts`.

### `class-variance-authority@0.7.1`

- **Justificativa:** base de variantes do componente shadcn/ui `Button`.
- **Uso:** `src/components/ui/button-variants.ts`.

### `@radix-ui/react-slot@1.3.3`

- **Justificativa:** suporte a `asChild` no componente base `Button`, padrão shadcn/ui.
- **Uso:** `src/components/ui/button.tsx`.

## Dependências de desenvolvimento

### `tailwindcss@3.4.19`

- **Justificativa:** ajuste aprovado do plano; Tailwind faz parte da stack oficial.
- **Uso:** base de utilitários e tokens CSS.

### `postcss@8.5.25`

- **Justificativa:** pipeline exigido pelo Tailwind no Vite.

### `autoprefixer@10.5.4`

- **Justificativa:** compatibilidade de CSS gerado.

## Dependências removidas

- `@babel/core`
- `@types/babel__core`
- `@rolldown/plugin-babel`
- `babel-plugin-react-compiler`

**Motivo da remoção:** o pacote `@rolldown/plugin-babel@0.2.3` exigia Node `>=22.12.0 || ^24.0.0`, enquanto o ambiente de validação utilizou Node `v20.20.2`, gerando warning `EBADENGINE`. Além disso, React Compiler não era indispensável à fundação da Sprint 00 e aumentava complexidade inicial.

---

# 7. Decisões Técnicas

## 7.1 React Compiler removido

O React Compiler veio no template, mas foi removido por incompatibilidade de engine com Node 20 e por não ser indispensável à Sprint 00. A decisão priorizou fundação simples, build previsível e aderência ao princípio de dependências estritamente necessárias.

## 7.2 Hash Router na fundação

Foi utilizado `createHashRouter` para manter as rotas acessíveis em preview estático sem necessidade de rewrite de servidor. As rotas conceituais permanecem `/`, `/em-desenvolvimento` e `*`. Essa decisão não introduz regra de negócio e pode ser reavaliada quando houver infraestrutura oficial de deploy/API.

## 7.3 Tailwind e shadcn/ui sem antecipar interfaces

Tailwind e shadcn/ui foram configurados como base, conforme ajuste aprovado. Apenas o componente base `Button` foi criado. Nenhuma interface de módulo, dashboard ou funcionalidade foi implementada.

## 7.4 Tokens sem documentação oficial de cores

Como `docs/09_DESIGN_SYSTEM.md` define princípios visuais, mas não fornece hexadecimal oficial, foram criados tokens estruturais compatíveis com shadcn/ui e uma identidade provisória baseada na marca existente. A definição final da paleta permanece pendente de documentação oficial de cores.

## 7.5 ErrorBoundary como exceção técnica

`ErrorBoundary` foi implementado com class component porque Error Boundaries em React exigem ciclo de vida de classe. Foi mantido pequeno, isolado e sem regra de negócio.

## 7.6 Estrutura futura preservada

As pastas `features`, `services`, `store`, `utils`, `assets` e `providers` foram criadas conforme a estrutura oficial, mesmo quando ainda sem implementação. Nenhuma responsabilidade foi duplicada.

---

# 8. Validação Executada

## Instalação

```bash
npm install
```

Resultado: concluído.

## Lint

```bash
npm run lint
```

Resultado: concluído sem erros.

## Build

```bash
npm run build
```

Resultado: concluído sem erros.

Saída final:

```txt
vite v8.2.0 building client environment for production...
✓ 92 modules transformed.
dist/index.html                   0.54 kB │ gzip:   0.33 kB
dist/assets/index-CqguKMrO.css   10.14 kB │ gzip:   3.10 kB
dist/assets/index-CUyCQasp.js   344.17 kB │ gzip: 108.63 kB
✓ built in 990ms
```

## Desenvolvimento

```bash
npm run dev -- --host 127.0.0.1
```

Resultado: servidor Vite iniciou normalmente e respondeu HTTP `200 OK` em `http://127.0.0.1:5173/`.

## Autoavaliação conforme AGENTS.md

- Erro de compilação: não.
- Erro de lint: não.
- Warning crítico de lint: não.
- `console.log`: não encontrado.
- Imports não utilizados: não apontados por TypeScript/ESLint.
- Arquivos do template Vite: removidos.
- Regras de negócio no frontend: não.
- Chaves, senhas, tokens ou URLs de produção: não encontrados.
- Alteração de documentação oficial: não, exceto este relatório previsto pela Sprint.
- Alteração de arquitetura oficial: não.
- Alteração de identidade visual: não; houve apenas cópia não modificada dos assets oficiais.

---

# 9. Problemas Encontrados

## 9.1 Incompatibilidade inicial do React Compiler com Node 20

O template original utilizava `@rolldown/plugin-babel@0.2.3`, que declarava engine Node `>=22.12.0 || ^24.0.0`. O ambiente validado usa Node `v20.20.2`.

**Solução aplicada:** remoção do React Compiler e dos pacotes associados, com justificativa registrada neste relatório.

## 9.2 Auditoria npm aponta vulnerabilidades na linha React Router

Após instalação e tentativas de correção com `npm audit fix`, `npm audit --audit-level=high` continua reportando 2 vulnerabilidades altas associadas à árvore `react-router`/`react-router-dom`, incluindo avisos ligados a modos RSC/SSR/actions.

**Contexto de mitigação:** a fundação entregue é client-only, usa hash routing e não implementa RSC, SSR, actions, loaders de servidor ou endpoints React Router. Ainda assim, o alerta de auditoria permanece e não foi ocultado.

**Situação:** `react-router-dom` foi fixado em `7.18.2`, versão mais recente disponível para o pacote no momento da instalação. O pacote `react-router` possui linha `8.3.0`, mas não houve `react-router-dom` compatível correspondente disponível via resolução normal do npm nesta configuração. Não foi aplicado downgrade forçado por risco de quebra de compatibilidade com React 19 e com a API de rotas adotada.

**Pendência:** reavaliar na próxima Sprint ou em Sprint técnica de segurança a estratégia definitiva do React Router, incluindo possível atualização futura para linha compatível sem advisories, revisão de overrides ou decisão arquitetural documentada.

---

# 10. Pendências

- Definição documental oficial da paleta de cores do KIFRA, com hexadecimais/tokens finais.
- Decisão futura sobre `BrowserRouter` versus `HashRouter` quando houver ambiente oficial de deploy.
- Reavaliação de segurança da linha `react-router`/`react-router-dom` diante dos advisories reportados pelo npm.
- Criação gradual das documentações de `/business`, `/intelligence` e `/modules`, conforme orientação do Product Owner.
- Introdução futura de componentes shadcn/ui adicionais somente quando houver necessidade documentada.
- Configuração futura de testes automatizados quando a Sprint correspondente exigir.

---

# 11. Recomendações para a Sprint seguinte

1. Antes de qualquer funcionalidade, formalizar a documentação inicial do módulo de autenticação em `/business` ou `/modules`, incluindo eventos, permissões e regras.
2. Criar documento oficial de cores/tokens em `docs/design` ou equivalente aprovado, eliminando a necessidade de tokens provisórios.
3. Executar uma Sprint técnica curta de segurança/dependências para resolver os advisories do React Router antes de expandir rotas privadas.
4. Definir estratégia oficial de testes: ferramenta, cobertura mínima e papel na homologação.
5. Manter a regra de que nenhuma funcionalidade inicia sem documentação correspondente, especialmente autenticação, dashboard e receitas/despesas.
6. Avaliar criação de ADRs para decisões que hoje estão apenas em relatórios de Sprint, como router mode, tokens provisórios e React Compiler.

---

# 12. Confirmação Final de Escopo

Confirmo que a Sprint 00 não implementou funcionalidade fora do escopo.

Não foram criados:

- regras de negócio;
- autenticação;
- dashboard funcional;
- módulos financeiros;
- Inteligência KIFRA;
- OCR;
- API/backend;
- persistência;
- integrações;
- notificações;
- novas versões da marca;
- alterações em documentação oficial, arquitetura, stack, Design System ou nomenclaturas.

A fundação está pronta para homologação.
