# Saood Ali — Portfolio

Static React site built with Vite with a light and dark theme, résumé links, and three standalone project case studies. The project uses Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

`npm run build` generates the site in `dist/`, with no server required at runtime. For deployment, set `SITE_URL` to the final HTTPS origin at build time to enable canonical URLs, social image URLs, and the sitemap.

- Static images, technology logos, icons, and the résumé are in `public/static/`. Project copy, education details, and profile links are in `src/lib/content.ts`.
- Codeforces uses its public API. GitHub uses its public REST API and the [GitHub Contributions API](https://github.com/jogruber/github-contributions-api). LeetCode uses the Faisal Shohag API for profile activity and Alfa LeetCode API for contest ratings, with LeetCode Stats API as a rating fallback. The browser fetches fresh values and offers retries when a feed is unavailable.
- The contact form drafts a message in the visitor’s configured email app. Nothing is submitted to a hosted service.

## Project landing page concepts

The `*-cover.webp` images in `public/static/projects/` show original landing page concepts rendered in Chromium. Each uses a simplified product interface to illustrate the main feature. The case studies link to the live projects and source repositories.
