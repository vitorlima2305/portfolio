---
title: Olist Sales Dashboard
summary: A Power BI dashboard that shows where a marketplace's revenue comes from and what drags customer ratings down, built on ~99k real orders.
status: em-andamento
order: 1
stack: [Power BI, DAX, Power Query (M), PBIP · TMDL · PBIR, Git]

tldr:
  problem: Understand how Olist grows, where revenue comes from and what threatens the customer experience, sliced by period, region, category and seller.
  solution: A star schema with 3 fact and 4 dimension tables, 125 documented DAX measures and 6 report pages with synced filters, all version-controlled as PBIP.
  result: Late orders drop the average rating from 4.29 to 2.27, and the top 10% of sellers bring in 67% of revenue.

role: Solo project, end to end. I did the data modeling, Power Query, DAX measures, report design and documentation.

context:
  source: Brazilian E-Commerce Public Dataset by Olist (Kaggle, CC BY-NC-SA 4.0). Public, anonymized data.
  volume: 8 CSV files (~65 MB) covering ~99k orders from 2016 to 2018.
  limitations:
    - The edges of the series have very few orders, so the analysis window is Jan 2017 to Aug 2018, set by a parameter.
    - There's no cost or margin data. Revenue here means GMV, the item price excluding shipping.
    - Every order gets a new customer_id. To count actual customers I use customer_unique_id.
    - For now the model reads the CSVs straight from a folder. Once the pipeline is ready it will read from BigQuery.

architecture:
  steps:
    - label: Olist CSVs
      detail: 8 files loaded through the PastaDados (data folder) parameter.
    - label: Power Query
      detail: Reusable staging queries, en-US typing, translated statuses and 73 categories grouped into 16 departments.
    - label: Star schema
      detail: Facts fItens, fPedidos and fPagamentos. Dimensions dCalendario, dCliente, dProduto and dVendedor.
    - label: DAX
      detail: 125 explicit measures organized in folders, with a published data dictionary.
    - label: PBIR report
      detail: 6 pages with period, region and department filters synced across them.
  caption: Today the source is the CSV files. Next, the pipeline (project 2) will serve the same tables from BigQuery.

decisions:
  - title: Year-over-year only on comparable dates
    choice: YoY measures only count days that have a matching day in the previous year within the window.
    why: Otherwise the report would compare 20 months against 8 and overstate growth.
    tradeoff: Longer measures. I handled that by documenting the pattern once in the dictionary.
  - title: TREATAS instead of bidirectional relationships
    choice: Delivery, rating and payment measures pick up product and seller filters through TREATAS, and only when those filters are active.
    why: Bidirectional relationships between fact tables create filter ambiguity and make the model unpredictable.
    tradeoff: More DAX to maintain, in exchange for a clean star schema.
  - title: Revenue means GMV, excluding shipping
    choice: Revenue is the sum of item prices on valid orders. Shipping is a separate measure.
    why: Shipping skews regional comparisons. It's 15% of revenue in the Southeast and 23% in the North.
    tradeoff: The figure won't match what the customer paid, which has its own measure.
  - title: PBIP instead of .pbix
    choice: The model is stored as TMDL and the report as PBIR, both plain text.
    why: That makes it possible to version it in Git, review a measure's diff and document the report like code.
    tradeoff: It requires a recent Power BI Desktop with PBIR support.

results:
  metrics:
    - value: R$ 13.45M
      label: GMV across 97.9k orders (Jan 2017–Aug 2018)
    - value: +138%
      label: revenue in Jan–Aug 2018 vs. Jan–Aug 2017
    - value: 4.29 → 2.27
      label: average rating, on-time vs. late orders
      highlight: true
    - value: 67%
      label: of revenue comes from the top 10% of sellers
      highlight: true
  findings:
    - The Southeast accounts for 65% of revenue. Sellers based in São Paulo generate 64% of GMV.
    - Average delivery time is 12.5 days, ranging from 8.7 days in SP to 29.9 in RR. Overall, 93.2% of orders arrive on time.
    - With 15+ days of delay, the average rating falls to 1.7. Late delivery is the biggest driver of dissatisfaction.
    - Only 3.0% of customers buy again within the period. Growth comes from acquisition, not repeat purchases.
    - The series peaks in Nov 2017 (Black Friday), at ~R$ 1.0M for the month.
  media:
    - src: ../../../assets/projects/olist-sales-dashboard/visao-executiva.png
      alt: "Executive Overview page (interface in Portuguese): KPI cards for revenue, orders, average ticket, customers, average rating and on-time delivery with year-over-year change; monthly revenue from Jan 2017 to Aug 2018; revenue by region; top 10 categories; average ticket by month and average rating by delivery bucket."
      caption: Executive Overview. KPIs with YoY change and the impact of late delivery on ratings.
    - src: ../../../assets/projects/olist-sales-dashboard/entrega-e-satisfacao.png
      alt: "Delivery & Satisfaction page (interface in Portuguese): average rating by delivery bucket, on-time rate and average rating by month, average delivery time by state, rating distribution and average rating by department."
      caption: Delivery & Satisfaction. Late delivery is the biggest driver of low ratings.
    - src: ../../../assets/projects/olist-sales-dashboard/produtos-e-categorias.png
      alt: "Products & Categories page (interface in Portuguese): revenue by department, revenue by price band, average price versus average rating by category, and a category performance table."
      caption: Products & Categories. Mix, price bands and category performance.
    - src: ../../../assets/projects/olist-sales-dashboard/clientes-e-regioes.png
      alt: "Customers & Regions page (interface in Portuguese): revenue by state, state-level indicators, payment mix, orders by weekday and by hour, and credit card installments."
      caption: Customers & Regions. Geography, payment and buying behavior.
  mediaTodo:
    - "[TODO: short video or GIF walking through the dashboard, 30–60 s]"

learnings:
  - Settling the business rules before writing the first measure (what counts as a valid order, what revenue means, who a customer is) kept all 125 measures consistent with each other.
  - Documenting a measure pattern once (like the YoY one, reused in 23 measures) makes the model reviewable by someone else.
  - "[TODO: review these lessons in your own words]"

nextSteps:
  - Switch the source from CSV files to BigQuery once the pipeline is ready.
  - Record a short walkthrough video and add it to this case study.
  - "[TODO: publish the repository on GitHub and add the link below]"

links:
  github: "[TODO: dashboard repository link]"
  video: "[TODO: video link]"
---

The dashboard answers a sales leadership question: **how is Olist growing, where does revenue come from, and what threatens the customer experience**, by period, region, category and seller. It's designed for three audiences: sales leadership, category managers and seller management.

There are six pages: Executive Overview, Products & Categories, Customers & Regions, Sellers, Delivery & Satisfaction, and an "About" page with metric definitions and the data model.

Business rules applied across the whole model:

- A valid order is any order whose status isn't canceled or unavailable.
- Revenue (GMV) is the sum of item prices, excluding shipping.
- Unique customers are counted by `customer_unique_id`.
- On-time delivery means the delivery date is on or before the estimated date.
