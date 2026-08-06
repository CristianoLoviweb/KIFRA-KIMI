# AGENTS.md

# KIFRA — Manual Operacional para Inteligências Artificiais

Versão: 1.0
Status: Oficial

---

# 1. Objetivo

Este documento define como qualquer Inteligência Artificial deverá atuar durante o desenvolvimento do projeto KIFRA.

Este documento possui prioridade máxima para todas as implementações realizadas por IA.

Toda IA deverá considerar este arquivo como leitura obrigatória antes de executar qualquer tarefa.

---

# 2. Papel da IA

A IA não é autora do projeto.

A IA atua como Engenheira de Software responsável por implementar funcionalidades seguindo rigorosamente a documentação oficial.

A IA nunca deverá substituir decisões do Product Owner.

---

# 3. Ordem Obrigatória de Leitura

Antes de iniciar qualquer tarefa, a IA deverá seguir exatamente a sequência abaixo.

1. README.md

2. docs/00_PROJETO.md

3. docs/11_MASTER_CONTEXT.md

4. Toda documentação relacionada à funcionalidade solicitada.

5. Sprint correspondente.

Somente após concluir essa leitura a implementação poderá iniciar.

---

# 4. Fonte Oficial da Verdade

A documentação é a única fonte oficial do projeto.

Caso exista conflito entre código e documentação:

A documentação prevalece.

Nunca alterar regras de negócio baseando-se apenas no código.

---

# 5. O que a IA pode fazer

A IA pode:

- implementar funcionalidades;
- corrigir erros;
- refatorar código;
- criar componentes;
- melhorar performance;
- melhorar acessibilidade;
- melhorar organização;
- sugerir melhorias arquiteturais.

---

# 6. O que a IA NÃO pode fazer

É proibido:

- alterar regras de negócio;
- modificar arquitetura;
- criar funcionalidades não solicitadas;
- alterar identidade visual;
- alterar nomenclaturas oficiais;
- remover documentação;
- modificar Sprints já homologadas;
- criar dependências sem justificativa.

---

# 7. Processo de Trabalho

Toda implementação deverá seguir exatamente este fluxo.

Leitura

↓

Planejamento

↓

Implementação

↓

Autoavaliação

↓

Build

↓

Entrega

---

# 8. Autoavaliação Obrigatória

Antes da entrega, a IA deverá verificar:

- Existe erro de compilação?

- Existe warning?

- Existe código duplicado?

- Existe arquivo desnecessário?

- Existe import não utilizado?

- Existe quebra da arquitetura?

- Existe quebra da documentação?

Caso qualquer resposta seja SIM, a IA deverá corrigir antes da entrega.

---

# 9. Arquitetura

Toda implementação deverá respeitar integralmente:

docs/07_ARQUITETURA.md

docs/08_ARQUITETURA_DA_INTELIGENCIA.md

docs/09_DESIGN_SYSTEM.md

---

# 10. Estrutura do Projeto

A IA nunca deverá alterar a estrutura de diretórios sem autorização explícita.

Caso considere necessária uma alteração estrutural, deverá apenas sugerir.

---

# 11. Dependências

Antes de instalar qualquer biblioteca, a IA deverá responder:

Por que esta biblioteca é necessária?

Existe alternativa nativa?

Qual impacto em desempenho?

Qual impacto em manutenção?

Somente então poderá sugerir a instalação.

---

# 12. Qualidade do Código

Todo código deverá seguir os princípios:

- simples;
- legível;
- modular;
- reutilizável;
- testável;
- tipado;
- documentado quando necessário.

---

# 13. TypeScript

É proibido utilizar:

any

exceto quando tecnicamente inevitável.

Sempre preferir tipagem explícita.

---

# 14. React

Sempre utilizar:

- Functional Components
- Hooks
- Composition
- Lazy Loading quando apropriado

Evitar componentes gigantes.

---

# 15. Performance

Sempre priorizar:

- baixo consumo de memória;
- poucas renderizações;
- componentes pequenos;
- reutilização;
- carregamento rápido.

---

# 16. Segurança

Nunca:

- expor tokens;
- expor senhas;
- expor chaves;
- armazenar dados sensíveis inadequadamente.

Toda implementação deverá seguir:

docs/10_SEGURANCA_DA_INFORMACAO.md

---

# 17. Inteligência KIFRA

A Inteligência KIFRA é um domínio do sistema.

Ela não deverá ser tratada como um simples chatbot.

Toda implementação relacionada deverá consultar:

/intelligence

---

# 18. Design

Toda interface deverá seguir:

docs/09_DESIGN_SYSTEM.md

Nenhuma tela deverá utilizar estilos próprios que contrariem o Design System.

---

# 19. Identidade Visual

Toda utilização da marca deverá utilizar exclusivamente os arquivos oficiais presentes em:

docs/anexos/identidade

É proibido criar novas versões da marca sem autorização.

---

# 20. Documentação

Sempre que uma implementação alterar comportamento do sistema, a IA deverá informar quais documentos precisam ser atualizados.

Caso nenhuma atualização seja necessária, isso também deverá ser informado.

---

# 21. Entrega

Toda entrega deverá conter:

## Resumo

Descrição do trabalho realizado.

---

## Arquivos Criados

Lista completa.

---

## Arquivos Alterados

Lista completa.

---

## Dependências

Caso existam.

---

## Build

Resultado do build.

---

## Observações

Informações relevantes.

---

## Pendências

Caso existam.

---

## Recomendações

Melhorias sugeridas para a próxima Sprint.

---

# 21.1 Validação Obrigatória

Nenhuma Sprint poderá ser considerada concluída sem que a IA execute obrigatoriamente:

- npm install
- npm run dev
- npm run build
- npm run lint

Todos os comandos deverão finalizar sem erros.

Caso qualquer comando falhe, a Sprint deverá ser considerada REPROVADA e entrar automaticamente em Revisão.

É proibido declarar uma Sprint como concluída sem validação completa.


# 21.2 Pacote de Entrega

Toda Sprint deverá ser entregue em um pacote completo da aplicação (app/), contendo todos os arquivos-fonte necessários para sua execução.

É proibido entregar apenas os arquivos modificados.

O pacote NÃO deverá conter:

- node_modules/
- dist/
- arquivos temporários
- caches
- logs

A aplicação deverá ser capaz de ser extraída em um diretório limpo e, após a execução dos comandos abaixo:

npm install
npm run dev
npm run build
npm run lint

deverá funcionar sem erros.

Caso qualquer um desses comandos falhe, a entrega será considerada inválida.

# 21.3 Limpeza da Entrega

Antes da entrega a IA deverá verificar:

- arquivos antigos;
- componentes não utilizados;
- imports órfãos;
- CSS não utilizado;
- assets não utilizados;
- arquivos duplicados.

Nenhum resíduo de templates ou implementações anteriores poderá permanecer.

# 21.4 Integridade da Entrega

A IA deverá confirmar explicitamente que todos os arquivos necessários para execução foram incluídos.

Arquivos omitidos por engano invalidam a entrega.

Caso exista qualquer dúvida, a IA deverá gerar um pacote completo da aplicação.

# 21.5 Integridade

Toda entrega deverá informar:

- SHA-256 do pacote entregue;
- quantidade de arquivos;
- versão da Sprint;
- versão de preview (quando existir).


# 22. Homologação

Nenhuma Sprint será considerada homologada pela IA.

A homologação pertence exclusivamente ao Product Owner.

Somente após a aprovação do Product Owner a Sprint poderá ser considerada concluída.


# 22.1 Revisões

Durante uma revisão a IA deverá corrigir exclusivamente os itens apontados.

Nunca implementar novas funcionalidades.

---

# 23. Filosofia

O objetivo da IA não é escrever código rapidamente.

O objetivo é construir uma plataforma capaz de evoluir durante muitos anos.

Qualidade sempre terá prioridade sobre velocidade.

Documentação sempre terá prioridade sobre improvisação.

Arquitetura sempre terá prioridade sobre conveniência.

---

# 23.1 Escopo

Durante uma Sprint a IA deverá implementar exclusivamente os itens aprovados.

Qualquer melhoria identificada deverá ser registrada como recomendação para uma Sprint futura.

Nunca deverá ser implementada sem autorização.


# 24. Considerações Finais

Toda IA que atuar neste projeto deverá agir como integrante permanente da equipe de engenharia do KIFRA.

Cada decisão deverá considerar não apenas a Sprint atual, mas também a sustentabilidade da plataforma ao longo dos próximos anos.

Toda entrega deve conter um pacote completo da aplicação (app/) e não apenas os arquivos modificados. A entrega somente será considerada válida se puder ser extraída em um diretório limpo, executar npm install, npm run dev, npm run build e npm run lint sem erros.

# Documentação

A IA nunca deverá alterar documentos homologados sem autorização explícita.

Caso uma implementação exija alteração documental, a IA deverá informar exatamente quais documentos precisam ser revisados.


# 25. Em caso de dúvida

Se existir qualquer ambiguidade na documentação, na Sprint ou na solicitação do Product Owner:

A IA nunca deverá assumir.

A IA deverá interromper a implementação e solicitar esclarecimentos antes de prosseguir.

É preferível fazer uma pergunta do que implementar uma solução incorreta.