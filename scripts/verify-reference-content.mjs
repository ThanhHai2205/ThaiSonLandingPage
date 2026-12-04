import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { parse } from 'node-html-parser';
import TS, { findPost } from '../src/data.js';

// Compare captured source text and image counts; run capture-article-layouts first.
const layouts = JSON.parse(await readFile('src/site/article-layouts.json', 'utf8'));
const normalize = s => s.replace(/\s|\u00a0/g, '');
let checked = 0;
const failures = [];
for (const file of await readdir('src/articles')) {
  if (!file.endsWith('.json') || file === 'chinh-sach.json') continue;
  const article = JSON.parse(await readFile('src/articles/' + file, 'utf8'));
  const root = parse(await readFile(`.audit/article-layout-html/${article.slug}.html`, 'utf8'));
  const content = root.querySelector('.tdb_single_content .tdb-block-inner');
  assert(content, `Missing source content: ${article.slug}`);
  content.querySelectorAll('script,style,noscript').forEach(e => e.remove());
  const actual = article.blocks.flatMap(b => [...(b.text || []), ...(b.caption || []), ...(b.items || []).flat()]).map(s => s.t).join('');
  const images = article.blocks.reduce((n, b) => n + (b.type === 'img' ? 1 : b.type === 'gallery' ? b.images.length : 0), 0);
  if (normalize(actual) !== normalize(content.text)) failures.push(`${article.slug}: text differs`);
  if (images !== content.querySelectorAll('img').length) failures.push(`${article.slug}: image count differs`);
  assert(layouts[article.slug], `Missing layout: ${article.slug}`);
  for (const item of [...layouts[article.slug].side, ...layouts[article.slug].recommended]) {
    assert(findPost(item.slug), `Unknown linked article: ${item.slug}`);
  }
  checked++;
}
const known = new Set(TS.sections.flatMap(s => [s.url, ...s.groups.map(g => g.url), ...s.groups.flatMap(g => g.posts.map(p => p.url))]));
for (const [slug, layout] of Object.entries(layouts)) {
  for (const item of [...layout.categories, layout.previous, layout.next].filter(Boolean)) {
    if (item.url.startsWith('#/')) assert(known.has(item.url), `Broken internal route in ${slug}: ${item.url}`);
  }
}
console.log(`Checked ${checked} articles, original text/image counts, and captured internal links.`);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else console.log('PASS');
