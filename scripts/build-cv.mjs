// Gera public/cv/vitor-lima-cv-pt.pdf e -en.pdf a partir de scripts/cv/cv-*.html usando o Chrome instalado.
// Rode com: npm run cv
// Edite o texto em scripts/cv/cv-pt.html e cv-en.html. Regras: nada de telefone e nenhum número interno da V.tal.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('Chrome/Edge não encontrado. Defina CHROME_PATH.');

const outDir = join(root, 'public', 'cv');
mkdirSync(outDir, { recursive: true });

for (const lang of ['pt', 'en']) {
  const src = pathToFileURL(join(root, 'scripts', 'cv', `cv-${lang}.html`)).href;
  const out = join(outDir, `vitor-lima-cv-${lang}.pdf`);
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-pdf-header-footer',
    '--allow-file-access-from-files',
    `--print-to-pdf=${out}`,
    src,
  ]);
  console.log(`Currículo gerado: public/cv/vitor-lima-cv-${lang}.pdf`);
}
