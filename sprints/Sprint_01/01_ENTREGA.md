# Entrega Sprint 01 — Estrutura da Plataforma

**Projeto:** KIFRA — Inteligência Financeira
**Sprint:** 01 — Estrutura da Plataforma
**Baseline de origem:** Sprint 00 (homologada)
**Data da entrega:** 2026-08-06
**Pacote oficial:** `KIFRA-Sprint_01.zip`
**SHA-256 do pacote:** `f65d64551377fd3fc6b323721bd025348ca5bfb3b480b40bf6f82eede6587962`
**Versão de preview:** `91f99f4`

---

## 1. Escopo entregue

Implementação da estrutura definitiva de interface, navegação, layout e componentes reutilizáveis da plataforma KIFRA, conforme documento oficial da Sprint 01 e os ajustes aprovados na autorização de implementação:

- Tokens visuais provisórios da Sprint 00 mantidos (Opção B autorizada).
- Toast, Toaster e use-toast **não** implementados, conforme ajuste aprovado.
- `package.json` alterado apenas com dependências tecnicamente justificadas (componentes Radix e ícones exigidos pelo escopo de componentes acessíveis).
- `ThemeProvider` mantido apenas estrutural, **sem detecção automática de tema**.
- `DashboardPage` substitui definitivamente a `HomePage` (arquivo removido).

### 1.1 Estrutura de interface

- Splash Screen (`SplashScreen`) como tela de inicialização da aplicação (fallback do `Suspense` raiz).
- Loading Screen (`LoadingScreen`) atualizada com identidade oficial e `Spinner`.
- Header com Breadcrumb (Desktop), título do módulo atual (Mobile) e ícone oficial.
- Sidebar Desktop com logo horizontal e navegação com estado ativo.
- Navegação Mobile em Dialog acessível (Radix), com ícone oficial `icone-app.png`.
- Footer institucional.
- Área principal (`MainContent`) com largura máxima e responsividade.
- Layout único `AppLayout` compondo Sidebar + Header + MainContent + Footer + `Outlet`.
- Responsividade: Sidebar visível em `lg+`; Header com menu mobile em telas menores.

### 1.2 Rotas e páginas

Rotas registradas em `src/routes/paths.ts` e `src/routes/router.tsx` (`createHashRouter`):

| Rota | Página |
|---|---|
| `/` | DashboardPage |
| `/entradas` | EntradasPage |
| `/saidas` | SaidasPage |
| `/contas` | ContasPage |
| `/cartoes` | CartoesPage |
| `/metas` | MetasPage |
| `/planejamento` | PlanejamentoPage |
| `/relatorios` | RelatoriosPage |
| `/patrimonio` | PatrimonioPage |
| `/investimentos` | InvestimentosPage |
| `/documentos` | DocumentosPage |
| `/configuracoes` | ConfiguracoesPage |
| `/perfil` | PerfilPage |
| `/em-desenvolvimento` | UnderDevelopmentPage |
| `*` | NotFoundPage |

Todas as páginas de módulo são placeholders padronizados (`ModulePlaceholder`) exibindo obrigatoriamente a mensagem **"Módulo em desenvolvimento."**.

Navegação centralizada em `src/routes/navigation.ts` (`NAVIGATION_ITEMS` + `getNavigationItem`), consumida por Sidebar, MobileNavigation e Header.

### 1.3 Componentes reutilizáveis (`src/components/ui/`)

Button (com `size="icon"`), Card, Input, Select, Modal, Dialog, Badge, Alert, Skeleton, Spinner, Tooltip, Avatar, Breadcrumb e Tabs — todos acessíveis, com Radix UI onde aplicável, exportados via `src/components/ui/index.ts` e `src/components/index.ts`.

**Não entregues (conforme ajuste aprovado):** Toast, Toaster, use-toast.

### 1.4 Providers

- `AppProvider` (composição estrutural).
- `ThemeProvider` estrutural, tema inicial `light`, sem detecção automática de tema; `ThemeMode` reduzido a `'light' | 'dark'`; `getSystemTheme` removido.
- `QueryProvider` estrutural (TanStack Query, sem queries).

### 1.5 Fora de escopo (não implementado)

Autenticação, cadastro, banco de dados, API, OCR, Inteligência KIFRA, movimentações financeiras, Open Finance, notificações, sincronização, persistência e regras de negócio.

---

## 2. Validações executadas

Executadas no diretório-fonte e, novamente, no **pacote ZIP extraído em diretório limpo**:

| Comando | Fonte | ZIP extraído |
|---|---|---|
| `npm install` | OK | OK |
| `npm run dev` | OK (HTTP 200) | OK (HTTP 200) |
| `npm run build` | OK (`tsc -b && vite build`) | OK |
| `npm run lint` | OK (0 erros, 0 avisos) | OK |

### Observação de segurança (não ocultada)

`npm audit` segue reportando **2 vulnerabilidades altas** na cadeia `react-router` / `react-router-dom` (mesma condição já documentada na Sprint 00). Não foi aplicada correção forçada (`npm audit fix --force`) por envolver breaking changes fora da autorização desta Sprint.

---

## 3. Conteúdo físico do pacote

O pacote `KIFRA-Sprint_01.zip` contém **126 entradas**, sem `node_modules/`, `dist/`, caches, logs ou temporários. Listagem completa dos arquivos-fonte e assets fisicamente presentes:

```
apps/web/public/brand/icone-app.png
apps/web/public/brand/icone-claro.png
apps/web/public/brand/logo-horizontal.png
apps/web/src/app/App.tsx
apps/web/src/assets/.gitkeep
apps/web/src/components/feedback/ErrorBoundary.tsx
apps/web/src/components/feedback/LoadingScreen.tsx
apps/web/src/components/feedback/ModulePlaceholder.tsx
apps/web/src/components/feedback/SplashScreen.tsx
apps/web/src/components/index.ts
apps/web/src/components/layout/Footer.tsx
apps/web/src/components/layout/Header.tsx
apps/web/src/components/layout/MainContent.tsx
apps/web/src/components/layout/MobileNavigation.tsx
apps/web/src/components/layout/Sidebar.tsx
apps/web/src/components/layout/index.ts
apps/web/src/components/ui/alert.tsx
apps/web/src/components/ui/avatar.tsx
apps/web/src/components/ui/badge.tsx
apps/web/src/components/ui/breadcrumb.tsx
apps/web/src/components/ui/button-variants.ts
apps/web/src/components/ui/button.tsx
apps/web/src/components/ui/card.tsx
apps/web/src/components/ui/dialog.tsx
apps/web/src/components/ui/index.ts
apps/web/src/components/ui/input.tsx
apps/web/src/components/ui/modal.tsx
apps/web/src/components/ui/select.tsx
apps/web/src/components/ui/skeleton.tsx
apps/web/src/components/ui/spinner.tsx
apps/web/src/components/ui/tabs.tsx
apps/web/src/components/ui/tooltip.tsx
apps/web/src/features/.gitkeep
apps/web/src/hooks/index.ts
apps/web/src/hooks/useTheme.ts
apps/web/src/layouts/AppLayout.tsx
apps/web/src/layouts/index.ts
apps/web/src/lib/constants.ts
apps/web/src/lib/index.ts
apps/web/src/lib/utils.ts
apps/web/src/main.tsx
apps/web/src/pages/cartoes/CartoesPage.tsx
apps/web/src/pages/configuracoes/ConfiguracoesPage.tsx
apps/web/src/pages/contas/ContasPage.tsx
apps/web/src/pages/dashboard/DashboardPage.tsx
apps/web/src/pages/documentos/DocumentosPage.tsx
apps/web/src/pages/entradas/EntradasPage.tsx
apps/web/src/pages/index.ts
apps/web/src/pages/investimentos/InvestimentosPage.tsx
apps/web/src/pages/metas/MetasPage.tsx
apps/web/src/pages/not-found/NotFoundPage.tsx
apps/web/src/pages/patrimonio/PatrimonioPage.tsx
apps/web/src/pages/perfil/PerfilPage.tsx
apps/web/src/pages/planejamento/PlanejamentoPage.tsx
apps/web/src/pages/relatorios/RelatoriosPage.tsx
apps/web/src/pages/saidas/SaidasPage.tsx
apps/web/src/pages/under-development/UnderDevelopmentPage.tsx
apps/web/src/providers/.gitkeep
apps/web/src/providers/AppProvider.tsx
apps/web/src/providers/QueryProvider.tsx
apps/web/src/providers/ThemeProvider.tsx
apps/web/src/providers/index.ts
apps/web/src/providers/theme-context.ts
apps/web/src/routes/index.ts
apps/web/src/routes/navigation.ts
apps/web/src/routes/paths.ts
apps/web/src/routes/router.tsx
apps/web/src/services/.gitkeep
apps/web/src/store/.gitkeep
apps/web/src/styles/globals.css
apps/web/src/styles/index.css
apps/web/src/styles/reset.css
apps/web/src/styles/tokens.css
apps/web/src/types/common.ts
apps/web/src/types/index.ts
apps/web/src/utils/.gitkeep
```

Além dos itens acima, o pacote contém os arquivos de configuração da aplicação (`package.json`, `package-lock.json`, `tsconfig*.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `components.json`, `index.html`, `README.md`).

### Arquivos removidos nesta Sprint

- `apps/web/src/pages/home/HomePage.tsx` — substituída definitivamente pela `DashboardPage`.

---

## 4. Dependências adicionadas (justificativa técnica)

| Dependência | Justificativa |
|---|---|
| `@radix-ui/react-avatar` | Componente Avatar (escopo). |
| `@radix-ui/react-dialog` | Componentes Dialog, Modal e navegação mobile (escopo). |
| `@radix-ui/react-select` | Componente Select (escopo). |
| `@radix-ui/react-slot` | Composição `asChild` em Button e Breadcrumb. |
| `@radix-ui/react-tabs` | Componente Tabs (escopo). |
| `@radix-ui/react-tooltip` | Componente Tooltip (escopo). |
| `lucide-react` | Biblioteca oficial de ícones definida em `components.json`. |

Nenhuma outra alteração em `package.json`; `package-lock.json` atualizado pela instalação.

---

## 5. Conformidade com os ajustes aprovados

| Ajuste | Status |
|---|---|
| Tokens visuais provisórios da Sprint 00 (Opção B) | Mantidos em `src/styles/tokens.css` |
| Não implementar Toast, Toaster e use-toast | Atendido |
| Não alterar package.json sem necessidade técnica | Atendido (somente dependências do escopo) |
| ThemeProvider estrutural, sem detecção automática | Atendido |
| DashboardPage substitui HomePage | Atendido (HomePage removida) |

---

## 6. Condição de homologação

A Sprint 01 está entregue para homologação. O pacote ZIP é a fonte oficial da entrega: todos os arquivos listados neste documento existem fisicamente no pacote e o pacote extraído compila, executa e passa no lint sem erros.
