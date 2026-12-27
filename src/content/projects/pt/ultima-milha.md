---
title: "Última Milha: onde agir para atrasar menos"
summary: "Painel de uma operação de entregas, da carga diária à decisão: o que fazer hoje, o que resolver de vez e quanto se ganha. Operação fictícia, dados simulados."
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
  problem: "Indicador de atraso mostra que a semana foi ruim, mas não diz onde agir hoje nem o que resolver de vez."
  solution: "Carga diária que aponta arquivo defeituoso, regras em dbt que dão uma causa a cada atraso e um painel com duas telas, uma para cada decisão."
  result: "Em 12 operações sorteadas, que não usei para escrever as regras originais, elas acharam 31 de 36 problemas, com 2 alarmes falsos. Os dados são simulados."
role: "Projeto individual, construído com apoio de IA (Claude), que escreveu o código. Defini o objetivo (cada tela precisa levar a uma decisão) e aprovei cada etapa."
context:
  source: "Simulador próprio de uma operação de entregas. Nenhum número, nome ou regra veio de uma empresa real."
  volume: "92 dias, 37.772 pedidos e cerca de 158 mil eventos, carregados um dia por vez a partir de 9 arquivos diários."
  limitations:
    - "Os dados são simulados: o projeto mostra método, não resultado de negócio."
    - "As metas são fictícias, e os cortes que transformam um foco em decisão foram ajustados nesta simulação."
    - "O texto de análise da IA no painel foi escrito pelo Claude durante o desenvolvimento. O comando que chama a API só foi testado com respostas simuladas."
architecture:
  steps:
    - label: "Arquivos do dia"
      detail: "Pedidos, contatos, 3 centros de distribuição e 4 transportadoras, com defeitos plantados."
    - label: "Carga em Python"
      detail: "Refazer um dia não duplica nada. Linha ruim é recusada com o motivo e arquivo fora do formato gera alerta."
    - label: "Regras em dbt sobre DuckDB"
      detail: "Prazo, tempo por etapa, causa do atraso, pedidos em risco e indicadores com meta."
    - label: "Leitura da IA"
      detail: "O modelo recebe só fatos prontos e um programa confere cada número e cada nome do que ele escreve."
    - label: "Painel em React"
      detail: "Lê um arquivo de totais. A tela Agora diz onde agir hoje e a tela Causas, o que resolver de vez."
  caption: "Uma causa por pedido e nenhuma conta feita pelo modelo de linguagem."
decisions:
  - title: "Uma causa por pedido, por desconto"
    choice: "Só culpo uma etapa se, sem o tempo que ela passou do normal, o pedido chegaria no prazo."
    why: "Culpar a etapa que mais passou acertava 23% dos casos no Norte, onde o prazo é curto. A regra por desconto acerta 75%."
    tradeoff: "Quando duas etapas falham juntas, só a maior aparece."
  - title: "Risco sem Machine Learning"
    choice: "A chance de atraso é a frequência de atraso em pedidos parecidos nos 14 dias anteriores."
    why: "Quem opera entende o aviso. Em dados simulados, um modelo treinado só reencontraria o que eu plantei."
    tradeoff: "Em agosto, 67% dos avisos se confirmaram e 58% dos atrasos foram avisados antes. Os outros 42% passam sem aviso."
  - title: "A IA escreve, o código confere"
    choice: "O modelo cita a fonte de cada afirmação, e um programa barra número ou nome que não esteja nela."
    why: "Entregar a base ao modelo faria ele fazer contas que ninguém conseguiria conferir."
    tradeoff: "A conferência garante o número, não a interpretação. Por isso cada frase abre a evidência."
  - title: "Ordem pelo ganho, não pelo estrago"
    choice: "A tela de causas lista primeiro o que ainda atrasa pedidos, do maior ganho para o menor."
    why: "O que mais atrasou pedidos em agosto já tinha passado. Investir nele primeiro seria corrigir o passado."
results:
  metrics:
    - value: "31 de 36"
      label: "problemas sorteados encontrados em 12 operações de teste"
      highlight: true
    - value: "6%"
      label: "foi o maior erro médio da previsão de ganho, por problema, em 5 operações"
      highlight: true
    - value: "2"
      label: "alarmes falsos nas 12 operações de teste"
    - value: "68"
      label: "testes automáticos: 48 nos dados e 20 no painel"
  findings:
    - "A coleta no Centro Sul é o que mais compensa resolver, cerca de 530 atrasos a menos por mês. A separação no Centro Sudeste causou mais atrasos em agosto, mas já passou."
    - "O primeiro teste cego mostrou uma falha: as regras não viam um prazo encurtado no meio do período (0 de 6). Corrigi e medi em operações novas."
    - "A previsão de ganho é uma média. Numa operação isolada, o maior erro foi de 21%."
  media:
    - src: "../../../assets/projects/ultima-milha/agora.png"
      alt: "Tela Agora: título com 59 pedidos que podem estourar o prazo no dia seguinte e a esteira com os pedidos abertos em cada etapa."
      caption: "Agora. O título é a conclusão do dia."
    - src: "../../../assets/projects/ultima-milha/mapa.png"
      alt: "Mapa do Brasil com a parte dos pedidos em risco em cada estado. O Paraná está selecionado, com 28 de 102 pedidos em risco e a coleta como maior causa."
      caption: "Mapa. Cada estado leva à maior causa e à decisão que a ataca."
    - src: "../../../assets/projects/ultima-milha/causas.png"
      alt: "Tela Causas: lista de problemas ordenada pelo ganho, com o detalhe da coleta no Centro Sul e a linha do tempo de um pedido."
      caption: "Causas. O que resolver de vez, e um pedido que mostra o porquê."
    - src: "../../../assets/projects/ultima-milha/decisoes.png"
      alt: "Lista de decisões do dia ao lado dos cinco indicadores da semana, cada um com a meta."
      caption: "Decisões do dia e indicadores com meta."
    - src: "../../../assets/projects/ultima-milha/simulador.png"
      alt: "Simulador de troca de transportadora no Nordeste, com atrasos evitados por semana e custo."
      caption: "Simulador. Quanto se ganha e quanto custa mover volume."
learnings:
  - "Medir só nos problemas que eu conhecia escondia uma falha. Sortear problemas novos a mostrou."
  - "Número conferido não é conclusão certa, então a evidência precisa ficar a um toque."
nextSteps:
  - "Rodar a análise com a API e medir a qualidade dela nas operações sorteadas."
links:
  demo: "https://vitorlima-dados.vercel.app/ultima-milha/"
  github: "https://github.com/vitorlima2305/ultima-milha"
---

A pergunta do projeto é uma só: **onde agir hoje para menos pedidos atrasarem?**

A operação é fictícia. Plantei nela problemas conhecidos e defeitos nos arquivos para poder medir se a análise acerta.
