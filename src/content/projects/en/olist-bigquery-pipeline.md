---
title: Olist → BigQuery Pipeline
summary: A Python pipeline that takes Olist's CSVs into BigQuery, with cleaning, loading and orchestration. It will become the single source for the dashboard and the agent.
status: em-desenvolvimento
order: 3
stack: [Python, SQL, BigQuery, GCP]
eta: to be defined

tldr:
  problem: The dashboard currently reads CSVs from a local folder. There's no load history, no quality checks and no single source other consumers can use.
  solution: A Python pipeline that ingests, cleans and loads the data into BigQuery, orchestrated, with validation at every step.
  result: No results yet. The project is in development, and this page shows the plan.

role: Solo project. I design the architecture, write the code and document the decisions.

context:
  source: Brazilian E-Commerce Public Dataset by Olist (Kaggle, CC BY-NC-SA 4.0). Public, anonymized data.
  volume: 8 CSV files (~65 MB), ~99k orders from 2016 to 2018.
  limitations:
    - The dataset is static, so orchestration will simulate recurring loads rather than receive genuinely new data.
    - It runs on BigQuery's free tier, which shapes partitioning and query volume.

architecture:
  steps:
    - label: Ingestion
      detail: Read the CSVs in Python with schema validation at the entry point.
    - label: Raw layer
      detail: Load into BigQuery untouched, so data can be reprocessed without re-downloading it.
    - label: Cleaning
      detail: Typing, deduplication and standardized statuses and categories.
    - label: Serving tables
      detail: Facts and dimensions shaped like the dashboard's star schema.
    - label: Orchestration
      detail: Scheduling, reruns and failure alerts. The tool is still being chosen.
    - label: Consumers
      detail: Power BI (project 1) and the AI agent (project 3) read from the serving tables.
  caption: Planned architecture. The GCP project, dataset and region names are still to be defined.

decisions:
  - title: BigQuery as the data warehouse
    choice: BigQuery on the GCP free tier.
    why: It's serverless, speaks standard SQL and connects to Power BI and to the agent with no server to maintain.
    tradeoff: Pricing is per query, which calls for careful partitioning and limits on what the agent can run.
  - title: Raw → cleaned → serving layers
    choice: Under evaluation, together with whether to use dbt for the transformation layer.
    why: Keeping raw and cleaned data separate allows reprocessing and auditing without re-running ingestion.
    open: true
  - title: Orchestration
    choice: Airflow, Prefect or a simple scheduler.
    why: The volume is small. The choice will weigh what shows good practice without unnecessary complexity.
    open: true

nextSteps:
  - Define the GCP project, dataset and BigQuery region.
  - Settle the layer design and decide on dbt.
  - Pick the orchestration tool.
  - Publish the serving-table schema, which is the contract with the dashboard and the agent.

# Full URL (https://...). An empty field doesn't show on the site.
links:
  github: ""
---

The pipeline is the middle of the story. It frees the dashboard from local files and provides a single, versioned and tested source for both Power BI and the AI agent.
