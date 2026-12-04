import { mkdir, writeFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';
import TS from '../src/data.js';

// Read-only capture of the public reference, used to check assets and CSS.
const origin = 'https://thaisonfoods.vn';
const pages = [...new Set(['/', '/loi-song/', '/mon-ngon-que-viet/', '/trai-nghiem/', ...TS.sections.flatMap(s => s.groups.map(g => new URL(g.src).pathname)), '/huong-que-vuong-van-niu-chan-ai/'])];
await mkdir('.audit/reference', { recursive: true });
const styles = new Set();
const thumbs = {};
for (const path of pages) {
  const response = await fetch(origin + path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  const html = await response.text();
  const root = parse(html);
  const name = path === '/' ? 'home' : path.split('/').filter(Boolean).at(-1);
  await writeFile(`.audit/reference/${name}.html`, html);
  for (const el of root.querySelectorAll('link[rel="stylesheet"]')) styles.add(el.getAttribute('href'));
  for (const card of root.querySelectorAll('.td_module_wrap')) {
    const anchor = card.querySelector('h3 a, .entry-title a');
    const image = card.querySelector('.td-module-thumb img');
    if (!anchor || !image) continue;
    const slug = new URL(anchor.getAttribute('href'), origin).pathname.split('/').filter(Boolean).at(-1);
    const src = image.getAttribute('data-img-url') || image.getAttribute('data-src') || image.getAttribute('src');
    if (src && !src.startsWith('data:')) thumbs[slug] ||= new URL(src, origin).href;
  }
  console.log(`${name}: ${response.status}`);
}
let n = 0;
for (const url of styles) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  await writeFile(`.audit/reference/style-${n++}.css`, await response.text());
}
await writeFile('.audit/reference/thumbnails.json', JSON.stringify(thumbs, null, 2) + '\n');
console.log(`Captured ${pages.length} pages, ${styles.size} stylesheets, ${Object.keys(thumbs).length} thumbnails.`);
