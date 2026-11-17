import { cp, mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const routes = ['index.html', 'closing/index.html', 'proof/index.html', 'whitepaper/index.html', 'privacy/index.html', 'terms/index.html', 'docs/mcp/index.html'];
for (const route of routes) {
  const html = await readFile(path.join(root, 'public', route), 'utf8');
  if (!html.includes('static-navigation.js')) throw new Error(`Missing static navigation bridge: ${route}`);
}
await mkdir(path.join(root, 'dist'), { recursive: true });
await cp(path.join(root, 'public'), path.join(root, 'dist'), { recursive: true });
const manifest = JSON.parse(await readFile(path.join(root, 'capture-manifest.json'), 'utf8'));
for (const asset of manifest.filter(asset => asset.path.startsWith('/_next/'))) {
  await stat(path.join(root, 'dist', decodeURIComponent(asset.path)));
}
console.log(`Built ${routes.length} public pages and ${manifest.length - routes.length} captured assets.`);
