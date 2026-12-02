import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const siteUrl = process.env.SITE_URL;

const routes = [
  '/',
  '/projects/threadline/',
  '/projects/aegis/',
  '/projects/virtualcourses/',
];

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
const { renderRoute } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

for (const route of routes) {
  const { headTags, appHtml } = renderRoute(route, siteUrl);
  const html = template
    .replace('<!--head-meta-->', headTags)
    .replace('<!--app-html-->', appHtml);
  const outPath = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.replace(/^\/|\/$/g, ''), 'index.html');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html, 'utf8');
}

const robotsRules = ['User-agent: *', 'Allow: /'];
if (siteUrl) {
  const sitemapUrl = new URL('sitemap-index.xml', siteUrl).href;
  robotsRules.push(`Sitemap: ${sitemapUrl}`);

  const sitemapEntries = routes
    .map((route) => `<url><loc>${new URL(route, siteUrl).href}</loc></url>`)
    .join('');
  await fs.writeFile(
    path.join(distDir, 'sitemap-index.xml'),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</urlset>\n`,
    'utf8',
  );
}
await fs.writeFile(path.join(distDir, 'robots.txt'), `${robotsRules.join('\n')}\n`, 'utf8');
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes + robots.txt`);
