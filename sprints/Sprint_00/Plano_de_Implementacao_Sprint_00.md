# Plano de Implementação — Sprint 00

## Fundação da Plataforma

Elaborado exclusivamente com base em `AGENTS.md`, `README.md`, `/docs` e `sprints/Sprint_00/00_SPRINT.md`.

Nenhuma implementação será iniciada antes de aprovação explícita do Product Owner.

---

## 1. Objetivo da Sprint

Construir a fundação técnica definitiva do frontend Web do KIFRA, sem qualquer funcionalidade financeira ou regra de negócio.

Ao final da Sprint, `apps/web` deverá possuir:

- projeto React limpo, sem restos do template Vite;
- estrutura de diretórios oficial da Sprint 00;
- React Router configurado;
- Providers globais preparados;
- Layout principal reutilizável;
- Home temporária;
- página 404;
- página “Em desenvolvimento”;
- aliases `@/` configurados;
- base de estilos/tokens preparada;
- TypeScript, ESLint, dev e build íntegros.

A Sprint terá uma única responsabilidade: **preparar o terreno**.

---

## 2. Escopo detalhado

### Dentro do escopo

- Limpeza completa do template Vite atual.
- Reorganização de `apps/web/src` conforme arquitetura da Sprint 00.
- Configuração de React Router com rotas:
  - `/`;
  - `/em-desenvolvimento`;
  - `*` para 404.
- Criação de Providers globais vazios/preparados.
- Criação de Theme Provider preparado, sem implementar tema claro/escuro final.
- Criação de Layout principal com:
  - Header provisório;
  - área central;
  - Footer provisório.
- Criação das páginas:
  - Home temporária;
  - NotFound;
  - EmDesenvolvimento.
- Configuração de aliases:
  - `@/app`;
  - `@/assets`;
  - `@/components`;
  - `@/features`;
  - `@/hooks`;
  - `@/layouts`;
  - `@/lib`;
  - `@/pages`;
  - `@/providers`;
  - `@/routes`;
  - `@/services`;
  - `@/store`;
  - `@/styles`;
  - `@/types`;
  - `@/utils`.
- Preparação de estrutura para estado global, services, features, hooks, utils e types, sem regras.
- Preparação de tokens/estilos globais, sem definir paleta final completa.
- Substituição dos assets padrão do Vite por uso da identidade oficial já existente em `docs/anexos/Identidade`, sem redesenhar marca.
- Atualização mínima de metadados do app Web: idioma, título e favicon.
- Atualização do `apps/web/README.md` para remover instruções do template Vite e apontar para a documentação oficial.
- Validação com install, lint, TypeScript/build e inicialização dev.

### Fora do escopo — não será implementado

- autenticação;
- login/cadastro;
- API;
- banco de dados;
- dashboard funcional;
- receitas/despesas/contas/cartões/categorias/metas;
- planejamento financeiro;
- IA/Inteligência KIFRA;
- OCR;
- Open Finance;
- notificações;
- sincronizações;
- armazenamento local;
- integrações externas;
- qualquer regra de negócio;
- qualquer alteração em documentação oficial, arquitetura, stack, Design System ou identidade visual.

---

## 3. Estratégia de implementação

A implementação será incremental e reversível, nesta lógica:

1. **Limpar antes de construir**  
   Remover assets, estilos e telas do template Vite que não pertencem ao KIFRA.

2. **Configurar base antes de páginas**  
   Primeiro aliases, TypeScript, Vite, estilos globais e Providers; depois rotas, Layout e páginas.

3. **Manter dependências mínimas**  
   Instalar apenas o indispensável para a fundação. Não adicionar biblioteca visual, gráfica, financeira, de IA ou de formulário.

4. **Preparar sem antecipar regras**  
   Pastas como `features`, `services`, `store` e `hooks` serão criadas com responsabilidade clara, mas sem implementar domínio.

5. **Usar identidade sem redesenhar**  
   Utilizar cópia não modificada dos arquivos oficiais existentes em `docs/anexos/Identidade` para logo/favicon. Não criar nova versão da marca.

6. **Não inventar tokens finais de cor**  
   Como `docs/09_DESIGN_SYSTEM.md` define direção visual, mas não fornece hexadecimais oficiais, a Sprint criará apenas estrutura de tokens e valores neutros/estruturais. A paleta final ficará pendente para documentação de cores ou Sprint específica.

7. **Validar continuamente**  
   Após cada bloco: TypeScript, ESLint e build. Antes da entrega: checklist completo da Sprint.

---

## 4. Arquivos que serão criados

Lista prevista. Poderá sofrer pequenos ajustes apenas se exigido por compilação/lint, sem mudar escopo.

### Base da aplicação

- `apps/web/src/app/App.tsx`
- `apps/web/src/app/providers/AppProviders.tsx`
- `apps/web/src/app/bootstrap.tsx` — somente se necessário para separar inicialização de `main.tsx`; caso contrário, não será criado.

### Rotas

- `apps/web/src/routes/router.tsx`
- `apps/web/src/routes/paths.ts`
- `apps/web/src/routes/index.ts`

### Layouts

- `apps/web/src/layouts/AppLayout.tsx`
- `apps/web/src/layouts/index.ts`

### Páginas

- `apps/web/src/pages/home/HomePage.tsx`
- `apps/web/src/pages/not-found/NotFoundPage.tsx`
- `apps/web/src/pages/under-development/UnderDevelopmentPage.tsx`
- `apps/web/src/pages/index.ts`

### Estilos

- `apps/web/src/styles/globals.css`
- `apps/web/src/styles/reset.css`
- `apps/web/src/styles/tokens.css`
- `apps/web/src/styles/index.css`

### Tipos globais

- `apps/web/src/types/common.ts`
- `apps/web/src/types/index.ts`

### Utilitários/lib/hooks/store/services

Somente estrutura inicial, sem regra de negócio:

- `apps/web/src/lib/constants.ts`
- `apps/web/src/lib/index.ts`
- `apps/web/src/utils/index.ts`
- `apps/web/src/hooks/index.ts`
- `apps/web/src/services/index.ts`
- `apps/web/src/store/index.ts`
- `apps/web/src/components/index.ts`
- `apps/web/src/features/index.ts`

### Marcadores de diretórios vazios

Para manter a estrutura oficial versionada:

- `apps/web/src/components/.gitkeep`
- `apps/web/src/features/.gitkeep`
- `apps/web/src/hooks/.gitkeep`
- `apps/web/src/lib/.gitkeep`
- `apps/web/src/providers/.gitkeep`
- `apps/web/src/services/.gitkeep`
- `apps/web/src/store/.gitkeep`
- `apps/web/src/types/.gitkeep`
- `apps/web/src/utils/.gitkeep`

Se houver `index.ts` real em uma pasta, o `.gitkeep` correspondente poderá ser omitido para evitar arquivo desnecessário.

### Assets de marca — cópia não modificada

- `apps/web/public/brand/logo-horizontal.png`
- `apps/web/public/brand/icone-claro.png`

Origem: cópia byte a byte de `docs/anexos/Identidade/logo-horizontal.png` e `docs/anexos/Identidade/icone-claro.png`, sem edição.

---

## 5. Arquivos que serão alterados

- `apps/web/index.html`  
  Ajustar `lang` para `pt-BR`, título para KIFRA e favicon para asset oficial.

- `apps/web/vite.config.ts`  
  Adicionar `resolve.alias` para `@` e aliases previstos. Avaliar remoção do React Compiler caso ele se mostre complexidade não indispensável à Sprint; se removido, será justificado no relatório.

- `apps/web/tsconfig.app.json`  
  Adicionar `baseUrl` e `paths` para aliases.

- `apps/web/tsconfig.node.json`  
  Manter compatível com `vite.config.ts`; ajustar apenas se necessário.

- `apps/web/src/main.tsx`  
  Apontar bootstrap para nova estrutura `src/app`.

- `apps/web/README.md`  
  Substituir conteúdo do template Vite por descrição mínima do app Web KIFRA e referência à documentação oficial.

- `apps/web/package.json`  
  Somente se houver inclusão/remoção de dependência estritamente justificada.

- `apps/web/package-lock.json`  
  Somente como consequência de `npm install`/mudança de dependências.

### Arquivos previstos para remoção

Por serem restos do template Vite:

- `apps/web/src/App.tsx`
- `apps/web/src/App.css`
- `apps/web/src/index.css`
- `apps/web/src/assets/react.svg`
- `apps/web/src/assets/vite.svg`
- `apps/web/src/assets/hero.png`
- `apps/web/public/icons.svg`
- `apps/web/public/favicon.svg`

A remoção só ocorrerá depois que as novas referências estiverem criadas, evitando quebra intermediária.

---

## 6. Estrutura de diretórios prevista

Ao final da Sprint:

```txt
apps/web
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── public
│   └── brand
│       ├── logo-horizontal.png
│       └── icone-claro.png
└── src
    ├── main.tsx
    ├── app
    │   ├── App.tsx
    │   └── providers
    │       └── AppProviders.tsx
    ├── assets
    ├── components
    ├── features
    ├── hooks
    ├── layouts
    │   ├── AppLayout.tsx
    │   └── index.ts
    ├── lib
    ├── pages
    │   ├── home
    │   │   └── HomePage.tsx
    │   ├── not-found
    │   │   └── NotFoundPage.tsx
    │   ├── under-development
    │   │   └── UnderDevelopmentPage.tsx
    │   └── index.ts
    ├── providers
    ├── routes
    │   ├── router.tsx
    │   ├── paths.ts
    │   └── index.ts
    ├── services
    ├── store
    ├── styles
    │   ├── globals.css
    │   ├── reset.css
    │   ├── tokens.css
    │   └── index.css
    ├── types
    └── utils
```

Pastas ainda sem implementação poderão conter apenas `.gitkeep` ou `index.ts` de barril, conforme necessidade de compilação.

---

## 7. Ordem de implementação das atividades

1. Inventário final do template atual e confirmação dos arquivos a remover.
2. Criação da nova estrutura de diretórios.
3. Configuração de aliases em `vite.config.ts` e `tsconfig.app.json`.
4. Criação de estilos base: `reset.css`, `tokens.css`, `globals.css`, `index.css`.
5. Cópia não modificada dos assets oficiais de marca para `public/brand`.
6. Atualização de `index.html`: `pt-BR`, título KIFRA, favicon oficial.
7. Criação de `AppProviders` e composição em `src/app/App.tsx`.
8. Configuração de rotas e paths.
9. Criação do `AppLayout`.
10. Criação da Home temporária.
11. Criação da página “Em desenvolvimento”.
12. Criação da página 404 com retorno ao início.
13. Atualização de `main.tsx` para nova composição.
14. Remoção controlada dos arquivos do template Vite.
15. Atualização do `apps/web/README.md`.
16. Instalação/validação de dependências mínimas.
17. Execução de lint, TypeScript/build e dev smoke test.
18. Autoavaliação conforme `AGENTS.md` e checklist da Sprint.
19. Relatório final em `sprints/Sprint_00/01_ENTREGA.md` somente após validação.

---

## 8. Dependências necessárias e justificativa

### Dependência prevista

#### `react-router-dom`

- **Por que é necessária?** A Sprint exige React Router funcionando, rotas `/`, `/em-desenvolvimento` e `*`.
- **Existe alternativa nativa?** Não no React. Implementar roteamento manual criaria complexidade desnecessária e fugiria da stack oficial.
- **Impacto em desempenho:** baixo; uso inicial mínimo, com possibilidade de lazy routes futuras.
- **Impacto em manutenção:** positivo; padroniza navegação desde a fundação.

### Dependências que NÃO pretendo instalar nesta Sprint

- **Tailwind CSS**: stack oficial prevê, mas a Sprint 00 pede fundação mínima e ainda não há documentação detalhada de componentes/cores. Recomendo introdução na Sprint 01 ou em Sprint específica de Design System, com critério claro.
- **shadcn/ui**: depende de decisão de componentes e tokens; introduzi-lo agora anteciparia escopo.
- **clsx**: só será instalado se surgir necessidade concreta nos componentes base; se não houver, não entra.
- **Bibliotecas de gráficos, formulários, IA, OCR, finanças, datas ou máscaras**: proibidas pelo espírito da Sprint.

### Dependência a avaliar

- **React Compiler / `@rolldown/plugin-babel` / `babel-plugin-react-compiler`**  
  Já existem no template. Serão avaliados objetivamente: se permanecerem sem custo de build/lint, podem ficar; se gerarem complexidade, warnings ou saírem do princípio de fundação mínima, a remoção será proposta no relatório com justificativa.

---

## 9. Possíveis riscos técnicos

1. **Versões muito novas do template**  
   React 19, Vite 8 e TypeScript 6 podem ter particularidades de configuração. Mitigação: mudanças mínimas, validação frequente e nenhuma customização desnecessária.

2. **React Compiler como complexidade prematura**  
   Pode conflitar com o princípio de simplicidade da fundação. Mitigação: avaliação explícita e justificativa de manter/remover.

3. **Identidade visual sem tokens oficiais de cor**  
   O Design System define filosofia, mas não hexadecimais. Mitigação: não inventar paleta final; usar logo oficial e tokens estruturais neutros; registrar pendência.

4. **Cópia de assets de marca**  
   Duplicar logo em `public/brand` pode parecer violação de “usar exclusivamente os arquivos oficiais”. Mitigação: cópia não modificada, referenciada como distribuição do asset oficial; nenhum redesenho.

5. **Divergência interna da Sprint sobre páginas**  
   A Sprint pede página “Em desenvolvimento”, mas também diz que em `pages` deverão existir apenas Home e NotFound. Mitigação: criar `UnderDevelopmentPage` como placeholder técnico/navegável, sem funcionalidade; registrar decisão no relatório.

6. **Alias `@` exigir coerência entre Vite e TS**  
   Mitigação: configurar `vite.config.ts` e `tsconfig.app.json` juntos e validar build.

7. **ESLint “sem warnings”**  
   Novos arquivos vazios/barril podem gerar warnings de unused exports. Mitigação: manter exports mínimos e somente onde necessário.

8. **Estrutura vazia com `.gitkeep` versus “sem arquivo desnecessário”**  
   Mitigação: usar `.gitkeep` apenas onde não houver arquivo real; remover quando a pasta ganhar conteúdo.

---

## 10. Impactos na arquitetura

A Sprint não altera a arquitetura oficial; apenas materializa no frontend Web o que já está previsto.

Impactos esperados:

- confirma `apps/web` como aplicação React/TypeScript/Vite;
- estabelece fronteira clara entre apresentação e futura camada de services;
- prepara `features` para receber módulos sem invadir `components` ou `layouts`;
- prepara `store` e `providers` sem introduzir estado de negócio;
- não cria comunicação com API, banco, IA ou qualquer domínio;
- não altera pastas `/business`, `/intelligence`, `/modules`, `/backend`, `/database` ou documentação;
- não altera nomenclaturas oficiais;
- não introduz nova arquitetura nem novo padrão fora da Sprint.

Nenhuma decisão estrutural fora da Sprint será tomada. Se algo exigir mudança arquitetural, será interrompido e reportado.

---

## 11. Como pretendo validar a implementação

Validação técnica:

- `npm install`;
- `npm run lint`;
- `npm run build`;
- `npm run dev` com smoke test de inicialização;
- verificação de TypeScript sem erros;
- verificação de ausência de `console.log`;
- verificação de imports não utilizados;
- verificação de segredos/tokens/URLs de produção;
- verificação de estrutura de pastas contra a Sprint;
- verificação de que nenhum arquivo oficial de documentação foi alterado.

Validação funcional mínima:

- `/` carrega Home dentro do Layout;
- `/em-desenvolvimento` carrega placeholder;
- rota inexistente cai em 404;
- 404 possui ação para voltar ao início;
- Home não contém funcionalidade financeira;
- Header/Footer provisórios presentes;
- identidade visual oficial presente sem distorção.

Validação de escopo:

- diff revisado para confirmar que somente arquivos de fundação do frontend foram tocados;
- nenhuma dependência fora da justificativa;
- nenhum código morto;
- nenhum asset Vite remanescente.

---

## 12. Critérios de aceite que serão utilizados antes da entrega

Usarei exatamente os critérios da Sprint 00, convertidos em checklist:

### Estrutura

- projeto organizado conforme arquitetura oficial;
- nenhum diretório fora do padrão;
- nenhum arquivo desnecessário;
- estrutura preparada para crescimento.

### React

- projeto inicializa normalmente;
- React funcionando;
- React Router funcionando;
- navegação funcionando.

### TypeScript

- sem erros de compilação;
- sem `any` desnecessários;
- tipagem consistente.

### ESLint

- nenhum erro;
- nenhum warning crítico;
- meta adicional da Sprint: sem warnings sempre que possível.

### Build e dev

- `npm run build` finaliza sem erros;
- `npm run dev` inicia normalmente.

### Home

- carrega corretamente;
- usa Layout principal;
- possui identidade visual provisória/oficial;
- não contém funcionalidade financeira.

### 404

- existe;
- funciona;
- possui botão/ação para retornar ao início.

### Organização e performance

- componentes nos diretórios corretos;
- sem renderizações desnecessárias;
- sem imports não utilizados;
- sem arquivos mortos;
- sem código duplicado.

### Segurança

- sem chaves, tokens, senhas ou URLs de produção;
- nenhuma informação sensível no código.

### Documentação

- nenhum documento oficial alterado;
- relatório final informa se alguma atualização documental futura é necessária.

---

## 13. Confirmação de escopo

Confirmo que, nesta Sprint, **nenhuma funcionalidade fora do escopo será implementada**.

Não serão criados:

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

Qualquer descoberta que exija decisão fora desse limite será tratada como pendência/recomendação, não como implementação.
