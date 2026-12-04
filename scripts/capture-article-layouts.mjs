import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';
import TS from '../src/data.js';

const posts = TS.sections.flatMap(s => s.groups.flatMap(g => g.posts));
const bySlug = new Map(posts.map(p => [p.slug, p]));
const routes = new Map(TS.sections.flatMap(s => [[s.src, s.url], ...s.groups.map(g => [g.src, g.url])]));
const text = el => el?.text.replace(/\s+/g, ' ').trim() || '';
const slug = url => new URL(url).pathname.split('/').filter(Boolean).at(-1);
const route = url => routes.get(url) || bySlug.get(slug(url))?.url || url;
const layouts = {};
await mkdir('.audit/article-layout-html', { recursive: true });
const files = (await readdir('src/articles')).filter(f => f.endsWith('.json') && f !== 'chinh-sach.json');
let count = 0;
async function worker() {
  while (files.length) {
    const file = files.shift();
    const article = JSON.parse(await readFile('src/articles/' + file, 'utf8'));
    const cache = `.audit/article-layout-html/${article.slug}.html`;
    let html;
    try {
      if (process.argv.includes('--refresh')) throw new Error('Refresh requested');
      html = await readFile(cache, 'utf8');
    }
    catch {
      const response = await fetch(article.url);
      if (!response.ok) throw new Error(`${article.url}: ${response.status}`);
      html = await response.text();
      await writeFile(cache, html);
    }
    const root = parse(html);
    const categories = root.querySelectorAll('.tdb_single_categories a').map(a => ({ title: text(a), url: route(a.getAttribute('href')) }));
    const nav = selector => {
      const a = root.querySelector(`.tdb_single_next_prev ${selector} a`);
      return a ? { title: text(a), url: route(a.getAttribute('href')) } : null;
    };
    const side = root.querySelectorAll('.tdb_single_related .td_module_wrap').map(card => {
      const a = card.querySelector('h3 a');
      const img = card.querySelector('img');
      const background = card.querySelector('.td-thumb-css')?.getAttribute('style')?.match(/url\(['"]?([^'")]+)['"]?\)/)?.[1];
      return a ? { slug: slug(a.getAttribute('href')), img: background || img?.getAttribute('data-src') || img?.getAttribute('src') } : null;
    }).filter(Boolean);
    const figures = root.querySelectorAll('.tdb_single_content figure.wp-block-image').filter(f => !f.parentNode.classList?.contains('wp-block-gallery')).map(f => f.querySelector('img')?.getAttribute('src')).filter(Boolean);
    const recommended = root.querySelectorAll('.td_block_3 .td_module_wrap').map(card => {
      const a = card.querySelector('h3 a');
      return a ? { slug: slug(a.getAttribute('href')), img: card.querySelector('img')?.getAttribute('src') } : null;
    }).filter(Boolean);
    layouts[article.slug] = { categories, previous: nav('.tdb-post-prev'), next: nav('.tdb-post-next'), side, figures, recommended };
    console.log(`${++count}: ${article.slug}`);
  }
}
await Promise.all([worker(), worker(), worker()]);
await writeFile('src/site/article-layouts.json', JSON.stringify(Object.fromEntries(Object.entries(layouts).sort()), null, 2) + '\n');
const thumbnails = JSON.parse(await readFile('src/site/thumbnails.json', 'utf8'));
for (const layout of Object.values(layouts)) {
  for (const item of layout.recommended) if (item.img) thumbnails[item.slug] ||= item.img;
}
await writeFile('src/site/thumbnails.json', JSON.stringify(thumbnails, null, 2) + '\n');
console.log(`Captured ${count} original article layouts.`);
