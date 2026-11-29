// Gera as imagens de Open Graph (1200×630) em public/og/ a partir de um SVG.
// Rode com: npm run og
// Edite os textos em `variants` se mudar o título ou a proposta de valor.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../public/og/', import.meta.url));

const variants = {
  pt: {
    title: 'Especialista em Dados & BI · IA aplicada',
    lines: ['Pipelines em Python e BigQuery, dashboards em Power BI', 'e agentes de IA que consultam o banco por você.'],
    tags: ['SQL', 'Python', 'Power BI', 'BigQuery', 'LLMs'],
  },
  en: {
    title: 'Data & BI Specialist · Applied AI',
    lines: ['Python and BigQuery pipelines, Power BI dashboards', 'and AI agents that query the warehouse for you.'],
    tags: ['SQL', 'Python', 'Power BI', 'BigQuery', 'LLMs'],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function svg({ title, lines, tags }) {
  const sans = "'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
  const mono = "'JetBrains Mono', Consolas, 'Courier New', monospace";
  let x = 80;
  const tagEls = tags
    .map((tag) => {
      const w = tag.length * 13 + 32;
      const el = `<rect x="${x}" y="470" width="${w}" height="40" rx="6" fill="#132036" stroke="#1d2c45"/>
        <text x="${x + w / 2}" y="496" text-anchor="middle" font-family="${mono}" font-size="20" fill="#c3cfe0">${esc(tag)}</text>`;
      x += w + 12;
      return el;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#2b3e5e" stroke-opacity="0.45" stroke-width="1"/>
    </pattern>
    <radialGradient id="fade" cx="0.9" cy="0.1" r="0.75">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="#0a1120"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#m)"/>
  <rect x="80" y="80" width="56" height="56" rx="10" fill="none" stroke="#2b3e5e" stroke-width="2"/>
  <text x="108" y="117" text-anchor="middle" font-family="${mono}" font-size="20" font-weight="700" fill="#3dd6c6">VL</text>
  <text x="80" y="250" font-family="${sans}" font-size="84" font-weight="700" fill="#eaf0f8">Vitor Lima</text>
  <text x="80" y="305" font-family="${mono}" font-size="28" fill="#3dd6c6">${esc(title)}</text>
  <text x="80" y="375" font-family="${sans}" font-size="28" fill="#c3cfe0">${esc(lines[0])}</text>
  <text x="80" y="415" font-family="${sans}" font-size="28" fill="#c3cfe0">${esc(lines[1])}</text>
  ${tagEls}
  <rect x="0" y="622" width="1200" height="8" fill="#3dd6c6"/>
</svg>`;
}

await mkdir(outDir, { recursive: true });
for (const [lang, v] of Object.entries(variants)) {
  const file = `${outDir}og-${lang}.png`;
  await sharp(Buffer.from(svg(v))).png({ compressionLevel: 9 }).toFile(file);
  console.log(`OG gerada: public/og/og-${lang}.png`);
}
