# MII Foundation website

Static site built with [Astro](https://astro.build). Every page is pre-rendered HTML, so search engines see the full content.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production files in dist/
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, or the university server).

## Edit content

| What | Where |
| --- | --- |
| Contact details, stats, startups, mentors, leaders, FAQs, form endpoints | `src/data/site.ts` |
| Navigation, funding schemes, labs, events, careers, extra FAQs | `src/data/more.ts` |
| News articles (one Markdown file per post) | `src/content/news/` |
| Founder stories (set `draft: false` once the founders approve) | `src/content/stories/` |
| Resource guides | `src/content/guides/` |
| Colours, type, spacing | `src/styles/global.css` (tokens at the top) |
| Header, footer, SEO tags, form handling | `src/layouts/Base.astro` |
| Pages | `src/pages/` |

To publish a news post, copy an existing file in `src/content/news/`, change the frontmatter and text, and rebuild.

## Forms

Contact, Apply and Newsletter post to the existing MII backend (`site.api` in `src/data/site.ts`).
The Apply form sends its extra fields inside the `message` field with role `entrepreneur`.
The backend must allow requests from the domain this site is served on (CORS).

## Review copy

`./scripts/deploy-preview.sh` publishes a copy to GitHub Pages with forms switched off and search engines blocked.
