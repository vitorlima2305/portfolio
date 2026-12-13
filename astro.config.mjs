// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URL oficial do site (subdomínio grátis da Vercel). Se trocar por domínio próprio, mude aqui.
// Ela é usada no canonical, no Open Graph, no hreflang, no sitemap e no robots.txt.
const SITE_URL = 'https://vitorlima-dados.vercel.app';

export default defineConfig({
  site: SITE_URL,

  // Barra de ferramentas do modo dev desligada (ela se sobrepõe ao rodapé).
  devToolbar: { enabled: false },

  // PT-BR é o padrão e fica na raiz (/). EN fica em /en/.
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en' },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
