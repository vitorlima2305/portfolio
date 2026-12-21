Leia ..\CONTEXTO.md antes de qualquer tarefa.

# Site de portfólio · Vitor Lima (Dados, BI & IA)

## Objetivo
Gerar entrevistas para Especialista em Dados, Analista de BI/Dados Sênior e Coordenador de BI
(e, no médio prazo, engenharia de IA/agentes). Toda decisão de design e conteúdo é julgada por isso.

- **Recrutador** (~3 min, muitas vezes no celular): em 10 s precisa entender quem é, o que faz e como contatar.
- **Gestor técnico** (5–10 min): abre os cases e quer problema → decisões → resultado, arquitetura e código.
- **Regra de ouro:** cada projeto abre com o resultado/impacto; o processo vem depois, em blocos curtos.

## Stack
- Astro 7 (saída estática) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript strict
- Content Collections (Markdown com frontmatter validado por Zod 4, via `astro/zod`)
- i18n nativo do Astro: PT-BR padrão em `/`, EN em `/en/`
- Fontes self-hosted: Newsreader Variable (títulos) e Inter Variable (texto e números) (`@fontsource-variable/*`).
  JetBrains Mono fica só no currículo PDF.
- `@astrojs/sitemap`, `@vercel/analytics` (só no build da Vercel), `sharp` para a imagem OG
- Deploy previsto: Vercel. O adapter `@astrojs/vercel` entra quando o chat do agente precisar de função serverless.

## Comandos (rodar dentro de `C:\portifolio\site`)
| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (primeira vez ou depois de um `git pull`) |
| `npm run dev` | Servidor local em http://localhost:4321 com recarga automática |
| `npm run build` | Gera o site final em `dist/`. Falha se algum case violar o schema ou se sobrar `[TODO` no HTML (`scripts/check-todo.mjs`) |
| `npm run preview` | Serve o `dist/` localmente para conferir o build |
| `npm run check` | Checagem de tipos do Astro/TypeScript |
| `npm run og` | Regera `public/og/og-pt.png` e `og-en.png` (edite os textos em `scripts/build-og.mjs`) |
| `npm run cv` | Regera os currículos `public/cv/vitor-lima-cv-{pt,en}.pdf` a partir de `scripts/cv/cv-{pt,en}.html` (usa o Chrome instalado). Sem telefone e sem números da V.tal |

Node.js 22.12+ (instalado: 26 LTS). No Claude Code desktop o preview usa `C:\portifolio\.claude\launch.json` (`site-dev`, `site-preview`).

## Estrutura
```
src/
  content.config.ts           schema dos cases (Zod) + regras de status
  content/projects/pt/*.md    um case por arquivo, em português
  content/projects/en/*.md    o MESMO nome de arquivo, em inglês
  i18n/pt.json, en.json       todos os textos da interface e da home
  i18n/index.ts               helpers: useTranslations, homePath, projectPath, cvPath
  lib/projects.ts             getProjects(lang), slugOf(entry)
  layouts/BaseLayout.astro    <head>, SEO, header, footer, analytics
  layouts/CaseLayout.astro    template fixo de case
  components/home/            seções da home (Hero, RevenueChart, Projects, HowIWork, StoryFrame, Experience, Stack, Contact, AskPortfolio)
  components/case/            ArchitectureFlow, MediaGallery, CaseSection
  components/ui/              Section, StatusBadge, Text (destaca [TODO])
  data/olist-monthly.json     receita mensal real da Olist usada no gráfico do hero e na imagem OG
  data/olist-story.json       contagens e prazos reais usados no palco "Como eu trabalho"
  components/layout/          Header, Footer, LanguageSwitcher, Seo
  pages/                      index, en/index, projetos/[slug], en/projects/[slug], 404, robots.txt
  styles/global.css           tokens de cor/fonte (@theme) e estilos base
  assets/projects/<slug>/     prints dos cases (otimizados no build para AVIF/WebP)
public/og/                    imagens Open Graph
public/cv/                    currículos: vitor-lima-cv-pt.pdf e vitor-lima-cv-en.pdf
scripts/build-og.mjs          gerador das imagens OG
scripts/check-todo.mjs        roda no fim do build e falha se houver "[TODO" em dist/
```

## Conteúdo
### Textos da interface e da home
Edite `src/i18n/pt.json` e `src/i18n/en.json`. O EN precisa ter **as mesmas chaves** do PT
(o TypeScript acusa se faltar alguma). Hero, métricas, experiência, stack e contato ficam aí.

### Cases (`src/content/projects/<lang>/<slug>.md`)
- O nome do arquivo é o slug da URL: `/projetos/<slug>/` e `/en/projects/<slug>/`.
- `status`: `concluido` | `em-andamento` | `em-desenvolvimento`. Controla o badge e o template.
- `order`: posição na home.
- A ordem das seções é fixa no `CaseLayout`: TL;DR → papel e stack → contexto e dados (corpo do Markdown +
  `context`) → arquitetura → decisões → resultados **ou** status e previsão → aprendizados e próximos passos → links.
- `em-desenvolvimento` **não pode** ter `results` e **precisa** de `eta`. O build falha se isso for violado.
- `highlight: true` numa métrica de `results.metrics` faz o número aparecer grande no destaque do projeto na home.
  Use em no máximo duas, e marque as mesmas em PT e EN.
- Decisão ainda não tomada: `open: true` (mostra o selo "em aberto").
- Prints do dashboard: exportados do Power BI Desktop (Arquivo → Exportar → Exportar em PDF) e convertidos em PNG
  com PyMuPDF (`pip install pymupdf`). Os atuais foram recortados abaixo do cabeçalho do relatório.
- Prints: coloque o arquivo em `src/assets/projects/<slug>/` e liste em `results.media`
  (`src: ../../../assets/projects/<slug>/arquivo.png`, `alt`, `caption`).
- Links (`links.github`, `demo`, `video`): URL completa (`https://...`) ou `""`. Vazio não aparece; sem nenhum link,
  a seção "Links" some da página e do índice. Preencha nos dois idiomas quando o repositório existir.

## Regras de conteúdo (obrigatórias)
1. **Não invente** números, resultados, clientes nem depoimentos. Onde faltar dado real, **omita o item** e
   avise o Vitor. Nenhum `[TODO` pode ser publicado: o build falha. (No `npm run dev` ele aparece em âmbar.)
2. **Nada da V.tal**: nenhum dado, tela, nome de sistema interno ou número. A experiência lá é descrita só por
   responsabilidades e tipo de solução.
3. Projeto em desenvolvimento aparece como em desenvolvimento: arquitetura planejada, stack, status e previsão.
   Nunca resultados fictícios.
4. Os números do case do dashboard vêm de `C:\portifolio\olist\README.md`. Se mudarem lá, atualize aqui.
5. Deixe explícito que o dataset é público (Olist, Kaggle, CC BY-NC-SA 4.0).
6. Textos curtos, voz ativa, primeira pessoa. PT e EN escritos de verdade, não tradução literal.
   Nada de "apaixonado por dados" e frases de enchimento.
7. **Stack honesta:** duas listas em `stack.groups` (PT e EN). Em "Uso no trabalho" só entra o que o Vitor
   confirmou usar no emprego (SQL, Python, Apache Spark, Power BI, DAX, Power Query, GCP, BigQuery). O resto fica
   em "Aplicando nos projetos do portfólio". Não mova item entre as listas sem perguntar.
   O currículo (`scripts/cv/cv-*.html`) segue a mesma separação, com uma terceira linha, "Outros conhecimentos".

## Design
Direção: **relatório de dados editorial** (redesign de dez/2026, com a skill ui-ux-pro-max).
- Base escura: fundo `#0b111c`, texto `#c9d2df`, títulos `#eef2f7`. Uma seção em **papel claro**
  (`ground="paper"` em `Section.astro`, classe `.ground-paper`) quebra o ritmo: hoje, só Projetos.
- Cores de dado: teal `--color-accent` (lado bom, destaque, hover) e `--color-signal` quente (lado ruim, ex.:
  pedido atrasado). Sempre via token, para funcionar no escuro e no papel. Âmbar só para `[TODO]`.
- Tipografia: Newsreader (serifa) nos títulos e números grandes (`.display`), Inter no texto. Números com
  algarismos tabulares (`.num`). Rótulos pequenos em caixa normal (`.eyebrow`), sem mono e sem caixa alta.
  Monoespaçada só em código e amostra de dados (`.code`).
- Estrutura: hierarquia por tipografia e **linhas finas** (`border-line`). Caixa com sombra só para mídia e
  para os quadros do palco (`.frame`). Seções em grade assimétrica via `components/ui/Section.astro`.
- Evidência real: gráfico do hero (`src/data/olist-monthly.json`) e palco "Como eu trabalho"
  (`src/data/olist-story.json`), ambos calculados dos CSVs da Olist. Etapa não construída leva "Planejado".
- Movimento (curva única `--ease-out`, só `transform` e `opacity`, `prefers-reduced-motion` respeitado):
  entrada do hero em sequência (`.enter`), barras do gráfico, contador de números só no desktop, palco fixo em
  "Como eu trabalho" (o momento grande da página) e revelação discreta por `data-reveal` em parte das seções
  (`src/scripts/motion.ts`). Sem brilho colorido e sem cartão que "sobe" no hover.
- Desempenho (não desfazer): seções abaixo da primeira tela levam `.defer` (`content-visibility: auto`). Como
  isso erra o alvo de links `#`, o script no `<head>` do `BaseLayout` põe `.all-visible` ao usar um link de
  âncora ou abrir a URL com `#`. Teste os links do menu no celular depois de mexer nisso. Também não ligue
  `font-feature-settings` global (custava segundos de layout).
- Proibido (cara de site de IA): cards com borda arredondada para tudo, pílulas/tags, fonte mono em rótulos,
  seções numeradas "01.", grade de fundo, gradientes decorativos, glassmorphism, blobs, emojis como ícone,
  fade-in em tudo, grade de 3 cards iguais.

## Padrão de qualidade
- Mobile-first, conferir em 375, 768 e 1440 px, sem scroll horizontal.
- Lighthouse ≥ 95 em Performance, Acessibilidade, Boas Práticas e SEO (medir com `npm run build` + `npm run preview`).
- WCAG AA: contraste, teclado, foco visível (`:focus-visible` teal), `alt` em toda imagem.
- SEO: title/description por página e idioma, canonical, hreflang (pt-BR, en, x-default), Open Graph, sitemap, robots.
- Zero erros no console e no build.

## Convenções
- Commits pequenos, em português, no formato `tipo: descrição` (`feat`, `fix`, `docs`, `chore`, `content`).
- **Nada de deploy nem repositório remoto sem perguntar ao Vitor.**
- Windows/PowerShell 5.1: **não** edite arquivos com `Get-Content`/`Set-Content`, que leem como ANSI e corrompem
  acentos e símbolos (·, →). Use o editor ou as ferramentas de edição do Claude Code. Mensagens de commit com
  aspas duplas quebram no PowerShell 5.1, então use `git commit -F arquivo.txt`.
- Commits com o e-mail vitorhsl.ai@gmail.com (já configurado no repositório).

## Deploy
- Repositório: https://github.com/vitorlima2305/portfolio (público, branch `main`).
- Hospedagem: projeto `vitorlima` na Vercel (time `vitorhsl_ai`, plano Hobby), conectado ao repositório.
  Cada `git push` na `main` publica sozinho. Preset Astro, build `npm run build`, saída `dist`.
- Endereço: https://vitorlima-dados.vercel.app (o mesmo valor está em `site` no `astro.config.mjs`).
  `vitorlima.vercel.app` pertence a outra conta; a Vercel também serve o site em `vitorlima-beige.vercel.app`.
- Vercel Analytics: ativar no painel do projeto (aba Analytics). O código só carrega o script no build da Vercel.
- Domínio próprio, se houver: adicionar em Settings → Domains na Vercel e atualizar `site` em `astro.config.mjs`.
- Antes de publicar mudanças de texto: `npm run build` local sem erros.

## Futuro: chat "Pergunte ao meu portfólio"
`components/home/AskPortfolio.astro` é só a casca visual. Quando o agente (projeto 3) existir:
adicionar `@astrojs/vercel`, criar uma rota de API com `export const prerender = false`, com rate limit e teto de gasto.
