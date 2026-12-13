---
title: Dashboard Comercial Olist
summary: Painel em Power BI que mostra de onde vem a receita de um marketplace e o que derruba a nota do cliente, sobre ~99 mil pedidos reais.
status: em-andamento
order: 1
stack: [Power BI, DAX, Power Query (M), PBIP · TMDL · PBIR, Git]

tldr:
  problem: Entender como a Olist cresce, de onde vem a receita e o que ameaça a experiência do cliente, por período, região, categoria e vendedor.
  solution: Modelo estrela com 3 fatos e 4 dimensões, 125 medidas DAX documentadas e 6 páginas com filtros sincronizados, tudo versionado em PBIP.
  result: Pedido atrasado derruba a nota média de 4,29 para 2,27, e os 10% de vendedores que mais faturam concentram 67% da receita.

role: Projeto individual, do início ao fim. Fiz a modelagem, o Power Query, as medidas DAX, o design do relatório e a documentação.

context:
  source: Brazilian E-Commerce Public Dataset by Olist (Kaggle, CC BY-NC-SA 4.0). Dados públicos e anonimizados.
  volume: 8 CSVs (~65 MB) com ~99 mil pedidos de 2016 a 2018.
  limitations:
    - As pontas da série têm poucos pedidos, então a análise usa a janela de jan/2017 a ago/2018, definida por parâmetro.
    - Não há custo nem margem. Receita aqui é GMV, ou seja, o preço dos itens sem frete.
    - Cada pedido gera um customer_id novo. Para contar clientes de verdade uso o customer_unique_id.
    - Por enquanto o modelo lê os CSVs direto da pasta. Quando o pipeline estiver pronto, ele passa a ler do BigQuery.

architecture:
  steps:
    - label: CSVs Olist
      detail: 8 arquivos lidos a partir do parâmetro PastaDados.
    - label: Power Query
      detail: Queries de staging reutilizadas, tipagem en-US, status traduzidos e 73 categorias agrupadas em 16 departamentos.
    - label: Modelo estrela
      detail: Fatos fItens, fPedidos e fPagamentos. Dimensões dCalendario, dCliente, dProduto e dVendedor.
    - label: DAX
      detail: 125 medidas explícitas em pastas, com dicionário publicado.
    - label: Relatório PBIR
      detail: 6 páginas, com filtros de período, região e departamento sincronizados entre elas.
  caption: Hoje a origem são os CSVs. No próximo passo, o pipeline (projeto 2) entrega as mesmas tabelas no BigQuery.

decisions:
  - title: Comparação anual só com datas comparáveis
    choice: A variação anual considera apenas os dias que têm equivalente no ano anterior dentro da janela.
    why: Sem isso, o painel compararia 20 meses com 8 e o crescimento sairia inflado.
    tradeoff: As medidas ficam mais longas. Resolvi isso documentando o padrão uma vez só, no dicionário.
  - title: TREATAS em vez de relação bidirecional
    choice: As medidas de entrega, nota e pagamento herdam os filtros de produto e vendedor via TREATAS, e só quando esses filtros estão ativos.
    why: Relação bidirecional entre fatos cria ambiguidade de filtro e deixa o modelo imprevisível.
    tradeoff: Tem mais DAX para manter, em troca de um esquema estrela limpo.
  - title: Receita é GMV, sem frete
    choice: Receita é a soma do preço dos itens em pedidos válidos. Frete virou uma medida separada.
    why: O frete distorce a comparação entre regiões. Ele pesa 15% da receita no Sudeste e 23% no Norte.
    tradeoff: O número não bate com o valor pago pelo cliente, que existe como medida própria.
  - title: PBIP em vez de .pbix
    choice: O modelo fica em TMDL e o relatório em PBIR, os dois em texto.
    why: Assim dá para versionar no Git, revisar a diff de uma medida e documentar o painel como código.
    tradeoff: Exige um Power BI Desktop recente, com suporte a PBIR.

results:
  metrics:
    - value: R$ 13,45 mi
      label: de GMV em 97,9 mil pedidos (jan/2017–ago/2018)
    - value: +138%
      label: de receita em jan–ago/2018 sobre jan–ago/2017
    - value: 4,29 → 2,27
      label: nota média do pedido no prazo vs. do pedido atrasado
      highlight: true
    - value: 67%
      label: da receita vem dos 10% de vendedores que mais faturam
      highlight: true
  findings:
    - O Sudeste concentra 65% da receita. Os sellers de SP geram 64% do GMV.
    - O prazo médio de entrega é 12,5 dias, de 8,7 dias em SP a 29,9 em RR. No total, 93,2% dos pedidos chegam no prazo.
    - Com 15 dias ou mais de atraso, a nota média cai para 1,7. O atraso é o maior detrator da satisfação.
    - Só 3,0% dos clientes compram de novo no período. O crescimento vem de aquisição, não de recorrência.
    - O pico da série é nov/2017 (Black Friday), com ~R$ 1,0 mi no mês.
  media:
    - src: ../../../assets/projects/olist-sales-dashboard/visao-executiva.png
      alt: "Página Visão Executiva: cartões de receita, pedidos, ticket médio, clientes, nota média e entregas no prazo com variação anual; receita mensal de jan/2017 a ago/2018; receita por região; top 10 categorias; ticket médio por mês e nota média por faixa de entrega."
      caption: Visão Executiva. KPIs com variação anual e o efeito do atraso na nota.
    - src: ../../../assets/projects/olist-sales-dashboard/entrega-e-satisfacao.png
      alt: "Página Entrega e Satisfação: nota média por faixa de entrega, entregas no prazo e nota média por mês, prazo médio de entrega por UF, distribuição das avaliações e nota média por departamento."
      caption: Entrega e Satisfação. O atraso é o maior detrator da nota.
    - src: ../../../assets/projects/olist-sales-dashboard/produtos-e-categorias.png
      alt: "Página Produtos e Categorias: receita por departamento, receita por faixa de preço, preço médio versus nota média por categoria e tabela de desempenho por categoria."
      caption: Produtos e Categorias. Mix, faixas de preço e desempenho por categoria.
    - src: ../../../assets/projects/olist-sales-dashboard/clientes-e-regioes.png
      alt: "Página Clientes e Regiões: receita por UF, indicadores por estado, mix de pagamento, pedidos por dia da semana e por hora e parcelamento no cartão de crédito."
      caption: Clientes e Regiões. Geografia, pagamento e comportamento de compra.
  mediaTodo:
    - "[TODO: vídeo curto ou GIF navegando pelo painel, 30–60 s]"

learnings:
  - Fechar as regras de negócio antes da primeira medida (o que é pedido válido, o que é receita, quem é cliente) deixou as 125 medidas consistentes entre si.
  - Documentar um padrão de medida uma vez só (como o da variação anual, que se repete em 23 medidas) torna o modelo revisável por outra pessoa.
  - "[TODO: revise os aprendizados com suas palavras]"

nextSteps:
  - Trocar a origem dos CSVs pelo BigQuery quando o pipeline estiver pronto.
  - Gravar um vídeo curto navegando pelo painel e publicar neste case.
  - "[TODO: publicar o repositório no GitHub e colocar o link abaixo]"

links:
  github: "[TODO: link do repositório do dashboard]"
  video: "[TODO: link do vídeo]"
---

O painel responde a uma pergunta de diretoria comercial: **como a Olist cresce, de onde vem a receita e o que ameaça a experiência do cliente**, olhando por período, região, categoria e vendedor. Ele foi pensado para três públicos: diretoria comercial, category managers e gestão de sellers.

São seis páginas: Visão Executiva, Produtos e Categorias, Clientes e Regiões, Vendedores, Entrega e Satisfação, e uma página "Sobre o Projeto" com as definições das métricas e o modelo de dados.

Regras de negócio usadas em todo o modelo:

- Pedido válido é qualquer pedido com status diferente de cancelado ou indisponível.
- Receita (GMV) é a soma do preço dos itens, sem frete.
- Cliente único é contado pelo `customer_unique_id`.
- Entrega no prazo é a data de entrega menor ou igual à data prevista.
