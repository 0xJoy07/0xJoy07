import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

// Give changed images a fresh URL without rewriting Git history.
const root = new URL('../', import.meta.url);
const readmeUrl = new URL('README.md', root);
const readme = await readFile(readmeUrl, 'utf8');
let updated = readme;
for (const match of readme.matchAll(/src="(assets\/[\w-]+\.svg)(?:\?v=[a-f0-9]+)?"/g)) {
  const svg = (await readFile(new URL(match[1], root), 'utf8')).replace(/\r\n/g, '\n');
  const hash = createHash('sha256').update(svg).digest('hex').slice(0, 12);
  updated = updated.replace(match[0], `src="${match[1]}?v=${hash}"`);
}
if (updated !== readme) await writeFile(readmeUrl, updated);
console.log(updated === readme ? 'Image versions are current.' : 'Updated README image versions.');
