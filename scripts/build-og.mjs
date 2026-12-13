// Gera as imagens de Open Graph (1200×630) em public/og/ a partir de um SVG.
// Rode com: npm run og
// Edite os textos em `variants` se mudar o título ou a proposta de valor.
// As barras são a receita mensal real da Olist (src/data/olist-monthly.json), a mesma do hero.
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../public/og/', import.meta.url));
const data = JSON.parse(await readFile(new URL('../src/data/olist-monthly.json', import.meta.url), 'utf8'));

const variants = {
  pt: {
    kicker: 'Vitor Lima · Especialista em Dados & BI · IA aplicada',
    headline: ['Levo o dado da origem', 'até a decisão.'],
    chart: 'Receita mensal, Olist, jan/17–ago/18',
  },
  en: {
    kicker: 'Vitor Lima · Data & BI Specialist · Applied AI',
    headline: ['I take data from source', 'to decision.'],
    chart: 'Monthly revenue, Olist, Jan 2017–Aug 2018',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function svg({ kicker, headline, chart }) {
  // Fontes do sistema na hora de rasterizar: serifa para o título, sans para o resto.
  const serif = "Georgia, 'Times New Roman', serif";
  const sans = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

  // Barras do gráfico real, à direita
  const months = data.months;
  const max = 1_250_000;
  const x0 = 820, w = 300, h = 200, base = 520;
  const bw = w / months.length;
  const peak = months.reduce((a, b) => (b.revenue > a.revenue ? b : a));
  const bars = months
    .map((m, i) => {
      const bh = (m.revenue / max) * h;
      const color = m.month === peak.month ? '#45d1c1' : '#2e3d55';
      return `<rect x="${(x0 + i * bw + 1.5).toFixed(1)}" y="${(base - bh).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${bh.toFixed(1)}" fill="${color}"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b111c"/>
  <text x="80" y="110" font-family="${sans}" font-size="24" fill="#8c99ad">${esc(kicker)}</text>
  <line x1="80" y1="140" x2="1120" y2="140" stroke="#1e2a3c" stroke-width="2"/>
  <text x="80" y="290" font-family="${serif}" font-size="76" fill="#eef2f7">${esc(headline[0])}</text>
  <text x="80" y="380" font-family="${serif}" font-size="76" fill="#eef2f7">${esc(headline[1])}</text>
  <line x1="${x0}" y1="${base}" x2="${x0 + w}" y2="${base}" stroke="#2e3d55" stroke-width="2"/>
  ${bars}
  <text x="${x0}" y="${base + 40}" font-family="${sans}" font-size="18" fill="#8c99ad">${esc(chart)}</text>
  <text x="80" y="${base + 40}" font-family="${sans}" font-size="22" fill="#c9d2df">vitorlima-dados.vercel.app</text>
</svg>`;
}

await mkdir(outDir, { recursive: true });
for (const [lang, v] of Object.entries(variants)) {
  const file = `${outDir}og-${lang}.png`;
  await sharp(Buffer.from(svg(v))).png({ compressionLevel: 9 }).toFile(file);
  console.log(`OG gerada: public/og/og-${lang}.png`);
}
