---
title: An AI agent that talks to the data
summary: An agent that takes a plain-language question, writes the SQL, queries BigQuery and answers with the query it used. Later on, it becomes this site's chat.
status: em-desenvolvimento
order: 4
stack: [Python, LangChain, LangGraph, BigQuery, LLM]
eta: to be defined

tldr:
  problem: People who don't write SQL need someone else for every new question about the data.
  solution: A LangChain/LangGraph agent that turns the question into SQL, runs it on BigQuery with read-only access and explains the answer.
  result: No results yet. The project is in development, and this page shows the plan.

role: Solo project. I design the agent's flow, its safety guardrails and how its answers are evaluated.

context:
  source: The pipeline's serving tables (project 2) in BigQuery, built from Olist's public dataset.
  volume: Same as the pipeline, ~99k orders from 2016 to 2018.
  limitations:
    - It depends on the table schema the pipeline creates, so it only starts once that contract is settled.
    - Because it will be public on this site, it needs rate limiting and a spending cap on the model API.

architecture:
  steps:
    - label: Question
      detail: The user asks in plain language.
    - label: Schema context
      detail: The agent gets the serving tables and their column descriptions.
    - label: SQL generation
      detail: The language model writes the query.
    - label: Validation
      detail: SELECT only, with row and bytes-processed limits checked before running.
    - label: BigQuery
      detail: Runs under a read-only service account.
    - label: Answer
      detail: The number, a short explanation and the SQL used, so anyone can check it.
  caption: Planned architecture. The LLM and the exact limits are still being decided.

decisions:
  - title: LangGraph for the flow
    choice: An explicit graph, generate SQL → validate → run → answer, stepping back when something fails.
    why: Each step can be tested on its own, and retries can be capped.
    tradeoff: More code than a simple chain, but the behavior is predictable.
  - title: Query safety
    choice: A read-only user and a per-query cost cap. The exact limits are still to be set.
    why: A bad query must never delete data or run up a large bill.
    open: true
  - title: Language model
    choice: To be decided.
    why: The choice will weigh SQL quality, cost per question and latency.
    open: true
  - title: From case study to site chat
    choice: The same agent becomes this site's "Ask my portfolio", served by a Vercel serverless function.
    why: It's the most direct proof the agent works, since visitors can try it on the spot.
    tradeoff: It needs rate limiting, a spending cap and monitoring of incoming questions.

nextSteps:
  - Get the serving-table schema from the pipeline.
  - Build a set of test questions with answers checked directly in BigQuery.
  - Choose the language model and the cost cap.

# Full URL (https://...). An empty field doesn't show on the site.
links:
  github: ""
---

The agent closes the story. Once the data has been cleaned (project 2) and modeled (project 1), anyone can ask it a question without writing SQL and see the query behind the answer.
