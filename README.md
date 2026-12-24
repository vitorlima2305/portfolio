# Portfólio · Vitor Lima

Site pessoal de portfólio em Dados, BI e IA aplicada. Astro + Tailwind CSS + TypeScript, bilíngue (PT-BR e EN).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # serve dist/ localmente
```

- Cases: `src/content/projects/{pt,en}/*.md`
- Textos da interface: `src/i18n/{pt,en}.json`
- Guia completo do projeto: [CLAUDE.md](CLAUDE.md)

Os dados dos cases vêm do [Brazilian E-Commerce Public Dataset by Olist](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce) (público, CC BY-NC-SA 4.0). O case Última Milha usa dados simulados; `public/ultima-milha/index.html` é o painel já compilado em um arquivo.
