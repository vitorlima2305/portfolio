---
title: "Last Mile: where to act so fewer orders run late"
summary: "A delivery operations dashboard, from daily load to decision: what to do today, what to fix for good and what you gain. Fictional operation, simulated data."
status: "em-andamento"
order: 1
stack:
  - "Python"
  - "DuckDB"
  - "dbt"
  - "React"
  - "TypeScript"
  - "Claude API"
tldr:
  problem: "A late-delivery KPI shows the week went badly, but not where to act today or what to fix for good."
  solution: "A daily load that flags broken files, dbt rules that give every late order one cause, and a two-screen dashboard with one decision per screen."
  result: "Across 12 randomly generated operations, not used to write the original rules, they found 31 of 36 problems with 2 false alarms. The data is simulated."
role: "Solo project built with AI support (Claude), which wrote the code. I set the goal (every screen has to lead to a decision) and signed off each stage."
context:
  source: "My own simulator of a delivery operation. No figure, name or rule comes from a real company."
  volume: "92 days, 37,772 orders and about 158k events, loaded one day at a time from 9 daily files."
  limitations:
    - "The data is simulated: the project shows method, not business results."
    - "Targets are made up, and the thresholds that turn a hotspot into a decision were tuned on this simulation."
    - "The AI commentary on the dashboard was written by Claude during development. The command that calls the API has only been tested with mocked responses."
    - "The dashboard itself is in Portuguese."
architecture:
  steps:
    - label: "Daily files"
      detail: "Orders, customer contacts, 3 fulfilment centres and 4 carriers, with planted defects."
    - label: "Python load"
      detail: "Reloading a day duplicates nothing. Bad rows are rejected with a reason and an unknown file format raises an alert."
    - label: "dbt rules on DuckDB"
      detail: "Due date, time per stage, cause of delay, orders at risk and KPIs with targets."
    - label: "AI commentary"
      detail: "The model only gets prepared facts, and a program checks every number and name it writes."
    - label: "React dashboard"
      detail: "Reads a file of totals. One screen says where to act today, the other what to fix for good."
  caption: "One cause per order, and no arithmetic done by the language model."
decisions:
  - title: "One cause per order, by subtraction"
    choice: "A stage only takes the blame if, without its time above normal, the order would have arrived on time."
    why: "Blaming the stage furthest above normal was right 23% of the time in the North, where the promise is tight. Subtraction is right 75% of the time."
    tradeoff: "When two stages fail together, only the bigger one shows."
  - title: "Risk without machine learning"
    choice: "The chance of delay is how often similar orders ran late in the previous 14 days."
    why: "Operations staff can understand the warning. On simulated data, a trained model would only rediscover what I planted."
    tradeoff: "In August, 67% of warnings came true and 58% of delays were flagged in advance. The other 42% arrive unannounced."
  - title: "The AI writes, the code checks"
    choice: "The model cites a source for every claim, and a program blocks any number or name that is not in it."
    why: "Handing the model the database would have it doing sums nobody could verify."
    tradeoff: "The check covers the number, not the reading of it. That is why every sentence opens its evidence."
  - title: "Ranked by gain, not by damage"
    choice: "The causes screen lists what is still delaying orders first, from largest gain to smallest."
    why: "August's biggest source of delays was already over. Spending on it first would be fixing the past."
results:
  metrics:
    - value: "31 of 36"
      label: "randomly planted problems found across 12 test operations"
      highlight: true
    - value: "6%"
      label: "largest average error of the gain forecast, per problem, over 5 operations"
      highlight: true
    - value: "2"
      label: "false alarms across the 12 test operations"
    - value: "68"
      label: "automated tests: 48 on the data and 20 on the dashboard"
  findings:
    - "Pickup at the South fulfilment centre is the most worthwhile fix, about 530 fewer late orders a month. Picking at the Southeast centre caused more delays in August, but it is over."
    - "The first blind test exposed a gap: the rules could not see a delivery promise shortened mid-period (0 of 6). I fixed it and measured on new operations."
    - "The gain forecast is an average. In a single operation the largest miss was 21%."
  media:
    - src: "../../../assets/projects/ultima-milha/agora.png"
      alt: "Now screen: headline saying 59 orders may miss their due date tomorrow, and open orders by stage."
      caption: "Now. The headline is the conclusion of the day."
    - src: "../../../assets/projects/ultima-milha/mapa.png"
      alt: "Map of Brazil shaded by share of open orders at risk in each state. Paraná is selected, with 28 of 102 orders at risk and pickup as the main cause."
      caption: "Map. Every state leads to its main cause and the decision that tackles it."
    - src: "../../../assets/projects/ultima-milha/causas.png"
      alt: "Causes screen: problems ranked by gain, with the detail of one pickup problem and one order's timeline."
      caption: "Causes. What to fix for good, with one order that shows why."
    - src: "../../../assets/projects/ultima-milha/decisoes.png"
      alt: "The day's decisions next to five weekly KPIs, each with its target."
      caption: "The day's decisions and KPIs with targets."
    - src: "../../../assets/projects/ultima-milha/simulador.png"
      alt: "Carrier switch simulator with delays avoided per week and cost."
      caption: "Simulator. What you gain and what it costs to move volume."
learnings:
  - "Measuring only on the problems I already knew hid a gap. Random new problems exposed it."
  - "A verified number is not a correct conclusion, so the evidence has to be one tap away."
nextSteps:
  - "Run the commentary through the API and measure its quality on the random operations."
links:
  demo: "https://vitorlima-dados.vercel.app/ultima-milha/"
  github: "https://github.com/vitorlima2305/ultima-milha"
---

The project asks a single question: **where should we act today so fewer orders run late?**

The operation is fictional. I planted known problems in it, plus defects in the files, so I could measure whether the analysis gets them right.
