// Roda depois do `astro build`: falha se algum "[TODO" chegar ao site gerado.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const files = (await readdir(dist, { recursive: true })).filter((f) => /\.(html|xml|txt|json)$/i.test(f));

// Sem HTML não há o que conferir: melhor falhar do que passar em branco.
if (!files.some((f) => f.endsWith('.html'))) {
  console.error('check-todo: nenhum HTML encontrado em dist/.');
  process.exit(1);
}

const found = [];
for (const file of files) {
  const text = await readFile(join(dist, file), 'utf8');
  for (const match of text.matchAll(/\[TODO[^\]<"]{0,80}\]?/g)) found.push(`  dist/${file}: ${match[0]}`);
}

if (found.length > 0) {
  console.error(`check-todo: ${found.length} placeholder(s) no site gerado:\n${found.join('\n')}`);
  process.exit(1);
}

console.log(`check-todo: nenhum [TODO em ${files.length} arquivos de dist/.`);
