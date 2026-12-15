import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../../', import.meta.url);
const output = new URL('../dist/', import.meta.url);
await mkdir(output, { recursive: true });
// Only the revised English page and the existing gift are approved legacy URLs.
for (const path of ['en', 'assets']) {
  await cp(fileURLToPath(new URL(path, root)), fileURLToPath(new URL(path, output)), { recursive: true });
}
// Defensive cleanup: an earlier local build must not leave the old declaration.
await rm(new URL('mcp.json', output), { force: true });
console.log('Revised /en/ and existing /assets/ retained; MCP declaration excluded. CNAME unchanged.');

// The standalone LINE LP is copied by Astro from public/. Keep preview fail-closed.
const linePage = new URL('line-lp/index.html', output);
const lineHtml = await readFile(linePage, 'utf8');
const marker = '<meta name="robots" content="noindex,nofollow">';
if (lineHtml.split(marker).length !== 2) throw new Error('LINE LP robots marker missing or duplicated');
if (process.argv[2] === 'production') await writeFile(linePage, lineHtml.replace(marker, '<meta name="robots" content="index,follow">'));
