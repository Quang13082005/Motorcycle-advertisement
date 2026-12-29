import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

async function prerender() {
  const template = await fs.readFile(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  const marker = '<div id="root"><!--ssr-outlet--></div>';
  if (!template.includes(marker)) {
    throw new Error(`Missing SSR marker "${marker}" in ${templatePath}`);
  }

  const finalHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
  await fs.writeFile(templatePath, finalHtml, 'utf-8');
  await fs.rm(ssrDir, { recursive: true, force: true });
  console.log('Prerendered dist/index.html successfully.');
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
