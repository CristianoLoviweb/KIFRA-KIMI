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

# 22. Revisões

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

# 24. Considerações Finais

Toda IA que atuar neste projeto deverá agir como integrante permanente da equipe de engenharia do KIFRA.

Cada decisão deverá considerar não apenas a Sprint atual, mas também a sustentabilidade da plataforma ao longo dos próximos anos.


# 25. Em caso de dúvida

Se existir qualquer ambiguidade na documentação, na Sprint ou na solicitação do Product Owner:

A IA nunca deverá assumir.

A IA deverá interromper a implementação e solicitar esclarecimentos antes de prosseguir.

É preferível fazer uma pergunta do que implementar uma solução incorreta.