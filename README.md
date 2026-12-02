# Saood Ali — Portfolio

Static Astro site with a light and dark theme, résumé links, and three standalone project case studies. The project uses Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

`npm run build` generates the site in `dist/`, with no server required at runtime. For deployment, set `SITE_URL` to the final HTTPS origin at build time to enable canonical URLs, social image URLs, and the sitemap.

- Static images, technology logos, icons, and the résumé are in `public/static/`. Project copy, education details, and profile links are in `src/lib/content.ts`.
- Codeforces uses its public API. LeetCode uses the [Faisal Shohag API](https://github.com/faisalshohag/leetcode-api) and [Alfa LeetCode API](https://github.com/alfaarghya/alfa-leetcode-api), with [LeetCode Stats API](https://leetcode-stats.tashif.codes/) as a fallback for contest ratings. GitHub uses its public REST API and the [GitHub Contributions API](https://github.com/jogruber/github-contributions-api). The site fetches fresh values in the browser and offers retries if a provider is unavailable.
- The contact form drafts a message in the visitor’s configured email app. Nothing is submitted to a hosted service.

## Project landing page concepts

The three `*-cover.webp` images in `public/static/projects/` are original landing page concepts with layered product previews. They were created with the built-in image generation tool. The case studies link to the live projects and their product screenshots.

<details>
<summary>Landing page image prompts</summary>

**Threadline**

> Use case: ui-mockup. Create a 16:10 full-bleed portfolio showcase image for Threadline, an original real-time collaboration app. The image itself is a high-end designed software landing-page hero, with both sophisticated typography and a dimensional, high-fidelity product preview, the sort found in a professional designer's project gallery. No outer carousel or device frame around the whole image. Flat rich midnight navy canvas #101827 with precise light hairlines, clean cool white type and a restrained periwinkle accent. A tiny top nav with exact wordmark “Threadline” on the left and “Open workspace” on the right. Left 38% editorial region: large, well-set two-line heading “One room. Every thread.”, short copy “Calls, whiteboards, and room history together.”, and a small solid blue button “Open a room”. Right 62% focal point: a big realistic dark collaboration app window at a subtle 4-degree perspective angle with an independent floating whiteboard inset in front and a slim overlapping activity card. The app's sparse readable labels include “Design review”, “Whiteboard”, and “Room activity”. Show a few drawn whiteboard notes and connections, video-control icons, and activity rows where relevant. Real app interface proportions like a crafted product screenshot, true perspective, understated shadows, cohesive dark art direction. Comfortable 7% safe margin and ample breathing room at the top and bottom. No made-up metrics, glossy sci-fi, AI glows, gradients, stock photos, title badges from a portfolio, glyph soup, watermarks, or text beyond the specified labels.

**AEGIS**

> Use case: ui-mockup. Create a 16:10 full-bleed premium portfolio showcase banner for AEGIS, a privacy-first browser automation extension. Render the actual composition as an original designed landing-page hero, not an outer device mockup or a carousel. Cool near-white cloud-gray background #F2F4F8, ink navy type, restrained royal-blue and light periwinkle accents. Use an editorial split layout and true-to-life web typography. Left side: small shield wordmark “AEGIS”, then striking large title “Privacy-first browser automation.”, one concise line “Sensitive data stays on your device.” and one small dark-blue “Get the extension” button. Right side is the hero artwork: one polished browser extension panel at slight perspective, superimposed on a larger realistic browser window behind it. The foremost pale panel is titled “AEGIS” and shows a compact “Redaction preview” with two clearly masked fields and blue token chips “[EMAIL]” and “[PHONE]”. Add a single small extruded satin-blue shield beside the upper edge of the composition, tastefully lit, with a believable paper-soft cast shadow. The UI should feel detailed and shippable, while the arrangement reads immediately at thumbnail size. Keep content in a 7% safe margin; neat alignment, professional modern product showcase, restrained palette and depth. No gradients, neon, glowing particles, fake user information, invented trust statistics, extra badges, clutter, nonsense copy or watermark.

**VirtualCourses**

> Use case: ui-mockup. Create a 16:10 full-bleed premium portfolio showcase image for VirtualCourses, an original course marketplace with timestamped lecture search. Design an original editorial landing-page hero with a photographed product preview integrated inside the page. No outer carousel frame, no hover badges. Soft muted warm-white background, dark ink title, warm mustard and muted olive visual accents. Upper left small “VirtualCourses” wordmark, upper right understated “Browse courses”. Left hero: a large confident two-line serif headline “Search inside your lectures.”, one line “Ask a question and jump to the right moment.”, and one small mustard button “Explore courses”. Right hero: one believable slim open graphite laptop shot from a subtle elevated three-quarter view, with soft directional studio daylight and a clean matte desktop. Its screen shows a high-fidelity lecture player with a charcoal paused lesson image containing a minimal chalk diagram and playback controls. A single clean white search-result card floats just in front of the screen, level and readable, labeled “Database Indexes” and “14:22”. The device and card should be the hero's one clear focal object, readable and composed well in a thumbnail. Editorial typography, steady margins around the whole composition, realistic materials, tiny bit of shadow depth. No gradients, neon, excess props, fake avatars, stock scenes, gibberish, decorative ratings, watermarks or invented extra copy.

</details>
