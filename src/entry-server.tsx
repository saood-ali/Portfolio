import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getPageMeta } from './lib/meta';

function escapeAttr(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function renderRoute(pathname: string, siteUrl?: string) {
  const meta = getPageMeta(pathname, siteUrl);
  const headTags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:card" content="${meta.socialImage ? 'summary_large_image' : 'summary'}" />`,
    meta.canonical ? `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />` : '',
    meta.canonical ? `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />` : '',
    meta.socialImage ? `<meta property="og:image" content="${escapeAttr(meta.socialImage)}" />` : '',
    `<script type="application/ld+json">${JSON.stringify(meta.schema).replaceAll('<', '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');

  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  );

  return { headTags, appHtml };
}
