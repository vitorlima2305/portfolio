---
title: Pipeline Olist → BigQuery
summary: Pipeline em Python que leva os CSVs da Olist até o BigQuery, com tratamento, carga e orquestração. Vai ser a fonte única do dashboard e do agente.
status: em-desenvolvimento
order: 2
stack: [Python, SQL, BigQuery, GCP]
eta: "[TODO: previsão de conclusão, ex.: mês/ano]"

tldr:
  problem: Hoje o dashboard lê CSVs de uma pasta local. Não há histórico de cargas, checagem de qualidade nem uma fonte única para outros consumidores.
  solution: Um pipeline em Python que ingere, trata e carrega os dados no BigQuery, com orquestração e validações em cada etapa.
  result: Ainda sem resultado. O projeto está em desenvolvimento e esta página mostra o plano.

role: Projeto individual. Desenho a arquitetura, escrevo o código e documento as decisões.

context:
  source: Brazilian E-Commerce Public Dataset by Olist (Kaggle, CC BY-NC-SA 4.0). Dados públicos e anonimizados.
  volume: 8 CSVs (~65 MB), ~99 mil pedidos de 2016 a 2018.
  limitations:
    - O dataset é estático, então a orquestração vai simular cargas recorrentes em vez de receber dado novo de verdade.
    - O projeto roda no free tier do BigQuery, e isso orienta particionamento e o volume das consultas.

architecture:
  steps:
    - label: Ingestão
      detail: Leitura dos CSVs em Python, com validação de schema na entrada.
    - label: Camada bruta
      detail: Carga sem transformação no BigQuery, para reprocessar sem baixar tudo de novo.
    - label: Tratamento
      detail: Tipagem, deduplicação e padronização de status e categorias.
    - label: Tabelas de consumo
      detail: Fatos e dimensões no formato do modelo estrela do dashboard.
    - label: Orquestração
      detail: Agendamento, reexecução e alertas de falha. A ferramenta ainda está em definição.
    - label: Consumo
      detail: O Power BI (projeto 1) e o agente de IA (projeto 3) leem as tabelas de consumo.
  caption: Arquitetura planejada. Os nomes de projeto, dataset e região do GCP ainda vão ser definidos.

decisions:
  - title: BigQuery como data warehouse
    choice: BigQuery no free tier do GCP.
    why: É serverless, usa SQL padrão e conecta com o Power BI e com o agente sem servidor para manter.
    tradeoff: O custo é por consulta. Isso pede cuidado com particionamento e com o que o agente pode executar.
  - title: Camadas bruta → tratamento → consumo
    choice: Em avaliação, junto com o uso de dbt na camada de transformação.
    why: Separar o bruto do tratado permite reprocessar e auditar sem refazer a ingestão.
    open: true
  - title: Orquestração
    choice: Airflow, Prefect ou um agendamento simples.
    why: O volume é pequeno. A escolha vai pesar o que demonstra boa prática sem complexidade desnecessária.
    open: true

nextSteps:
  - Definir o projeto GCP, o dataset e a região do BigQuery.
  - Fechar o desenho das camadas e decidir sobre o dbt.
  - Escolher a ferramenta de orquestração.
  - Publicar o schema das tabelas de consumo, que é o contrato com o dashboard e com o agente.

links:
  github: "[TODO: link do repositório do pipeline]"
---

O pipeline é a peça do meio da história. Ele tira o dashboard da dependência de arquivos locais e entrega uma fonte única, versionada e testada, para o Power BI e para o agente de IA.
