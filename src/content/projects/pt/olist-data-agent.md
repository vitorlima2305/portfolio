---
title: Agente de IA que conversa com os dados
summary: Agente que recebe uma pergunta em português, escreve o SQL, consulta o BigQuery e responde mostrando a consulta usada. No futuro, vira o chat deste site.
status: em-desenvolvimento
order: 3
stack: [Python, LangChain, LangGraph, BigQuery, LLM]
eta: "[TODO: previsão de conclusão, ex.: mês/ano]"

tldr:
  problem: Quem não escreve SQL depende de outra pessoa para cada pergunta nova sobre os dados.
  solution: Um agente em LangChain/LangGraph que transforma a pergunta em SQL, executa no BigQuery com permissão só de leitura e explica a resposta.
  result: Ainda sem resultado. O projeto está em desenvolvimento e esta página mostra o plano.

role: Projeto individual. Desenho o fluxo do agente, as travas de segurança e a avaliação das respostas.

context:
  source: Tabelas de consumo do pipeline (projeto 2) no BigQuery, a partir do dataset público da Olist.
  volume: O mesmo do pipeline, ~99 mil pedidos de 2016 a 2018.
  limitations:
    - Depende do schema das tabelas criado pelo pipeline. Ele só começa depois que esse contrato estiver fechado.
    - Como vai ficar aberto ao público no site, precisa de rate limit e de um teto de gasto na API do modelo.

architecture:
  steps:
    - label: Pergunta
      detail: O usuário pergunta em linguagem natural.
    - label: Contexto do schema
      detail: O agente recebe as tabelas e a descrição das colunas de consumo.
    - label: Geração de SQL
      detail: O modelo de linguagem escreve a consulta.
    - label: Validação
      detail: Só SELECT, com limite de linhas e de bytes processados antes de executar.
    - label: BigQuery
      detail: Execução com uma conta de serviço somente leitura.
    - label: Resposta
      detail: O número, uma explicação curta e o SQL usado, para quem quiser conferir.
  caption: Arquitetura planejada. O modelo de LLM e os limites exatos ainda estão em definição.

decisions:
  - title: LangGraph para o fluxo
    choice: Um grafo explícito com as etapas gerar SQL → validar → executar → responder, voltando uma etapa quando dá erro.
    why: Cada etapa fica testável isoladamente, e dá para limitar o número de tentativas.
    tradeoff: Tem mais código do que uma cadeia simples, mas o comportamento fica previsível.
  - title: Segurança da consulta
    choice: Usuário somente leitura e teto de custo por consulta. Os limites exatos ainda vão ser definidos.
    why: Um SQL errado não pode apagar dados nem gerar uma conta alta.
    open: true
  - title: Modelo de linguagem
    choice: A definir.
    why: A escolha vai pesar a qualidade do SQL gerado, o custo por pergunta e a latência.
    open: true
  - title: Do case para o chat do site
    choice: O mesmo agente vira o "Pergunte ao meu portfólio" deste site, via função serverless na Vercel.
    why: É a prova mais direta de que o agente funciona, porque quem visita testa na hora.
    tradeoff: Exige rate limit, teto de gasto e monitoramento das perguntas.

nextSteps:
  - Receber do pipeline o schema das tabelas de consumo.
  - Montar um conjunto de perguntas de teste, com as respostas conferidas direto no BigQuery.
  - Escolher o modelo de linguagem e o teto de custo.

links:
  github: "[TODO: link do repositório do agente]"
---

O agente fecha a história. Depois de o dado ser tratado (projeto 2) e modelado (projeto 1), qualquer pessoa pode fazer uma pergunta ao dado sem escrever SQL e ver a consulta que gerou a resposta.
