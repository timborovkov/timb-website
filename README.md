# timb.dev

Personal website for Tim Borovkov — entrepreneur & software engineer.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) with `output: "export"` (static `out/`)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) v4
- [marked](https://marked.js.org) for articles written in Markdown
- Hosted as a [Railway Website](https://docs.railway.com/websites) (static CDN, no container)

## Development

Install [Bun](https://bun.sh) 1.4.5 and Node.js (version in `.nvmrc`). Bun manages dependencies and runs scripts; Next.js uses Node.js.

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Create a `.env.local` with:

```
NEXT_PUBLIC_SITE_URL=https://timb.dev
```

`NEXT_PUBLIC_SITE_URL` is the canonical home URL used by `src/lib/site.ts` for metadata, canonical links, structured data, the sitemap, robots, and Markdown profile links.

Set the same variable in the production deploy env (Railway service variables).

## Structure

- `/` introduces Tim and lists current projects, plus the latest articles once there are any.
- `/projects` lists things he built, split into current projects, machine learning (models he trained, not products that use AI), earlier projects, and doodles (small one-offs). `/background` lists where he has worked, skills, education, and hackathons. Jobs and projects are kept apart on purpose.
- `/writing` lists articles, each at `/writing/<slug>`, with an RSS feed at `/writing/feed.xml`.
- `/workdelta` and `/lineguard` are standalone research pages with their own look. They are not linked from the site navigation or the projects list.

All copy for the first three lives in `src/lib/constants.ts`. The pages are in `src/app/(site)/`, which shares one header and footer; styles are in `src/app/globals.css`.

## Writing an article

Add a Markdown file to `content/writing/`. The file name becomes the URL, so `content/writing/running-a-homelab.md` is published at `/writing/running-a-homelab`.

```md
---
title: What I learned running a homelab
date: 2027-01-15
summary: One sentence for the list page, search results, and link previews.
---

The article, in Markdown.
```

Add `draft: true` to keep a file out of the build. The Writing link in the header, the homepage section, and the sitemap entries appear by themselves once the first article is published. Code blocks are not syntax highlighted.

## Search and AI-readable content

- `/llms.txt` is a reading guide to the profile, background, projects, research, articles, and contact links.
- `/index.md` is the Markdown version of the public profile. Both endpoints are generated at build time from the same content used on the site, in `src/lib/constants.ts`, `src/lib/research.ts`, and `content/writing/`.
- The homepage advertises its Markdown alternate. Public pages link to `llms.txt` through a `Link` response header in `public/_headers` (copied into `out/` for Railway); `/index.md` also declares the homepage as canonical there.
- `src/lib/structured-data.ts` defines the shared Person and WebSite identities and the homepage ProfilePage. Research pages refer to those identities without claiming to be established commercial services.
- `/robots.txt` permits crawling, and `/sitemap.xml` lists the canonical HTML pages and published articles.

Keep project status and contributions accurate in the shared content. These files improve access and context; they do not guarantee rankings or citations in AI answers.

## Canonical domain redirects

Railway static Websites do **not** support host-based redirects in `_redirects` or `vercel.json` (`has` / hostname conditions are unsupported). Configure `www.timb.dev` → `timb.dev` with a Railway [Edge Rule](https://docs.railway.com/networking/edge-rules):

1. Attach both `timb.dev` and `www.timb.dev` as custom domains on the Website service.
2. Settings → Edge → Edge Rules → add a rule:
   - Match: Host **is** `www.timb.dev`
   - Action: Redirect → host `timb.dev`, status `308`, preserve path and query

Example: `https://www.timb.dev/workdelta?x=1` → `https://timb.dev/workdelta?x=1`

## Build

```bash
bun run build
```

Produces a static site in `out/`. `railway.json` sets `deploy.startCommand` to `null` so Railway can serve it as a static Website. Set **Output directory** to `out` in the Website service settings if Railpack does not detect it. `vercel.json` enables `cleanUrls` (no `.html` in URLs) with `trailingSlash: false`.

## Linting & Formatting

```bash
bun run lint
bun run format
bun run format:check
```

## Analytics

Wired up via [`@next/third-parties`](https://nextjs.org/docs/app/guides/third-party-libraries#google-analytics) — the Next.js-blessed way to load `gtag.js`. The loader lives in [`src/app/layout.tsx`](src/app/layout.tsx); outbound-click events fire from [`src/components/social-icon.tsx`](src/components/social-icon.tsx) and the cal.com CTA in [`src/components/contact.tsx`](src/components/contact.tsx).

### Setup

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_GA_ID` to your GA4 measurement ID (starts with `G-`). Leave blank to disable analytics locally.
3. Set the same variable in your hosting dashboard (Railway → service Variables) for production.

If `NEXT_PUBLIC_GA_ID` is unset, no analytics scripts are loaded at all.

### Consent mode

The site uses [Google Consent Mode v2](https://developers.google.com/tag-platform/security/guides/consent) with analytics granted and ad storage denied by default:

```js
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "granted",
});
```

This sets `_ga*` cookies and populates GA4 Realtime normally. Under GDPR/ePrivacy, analytics cookies technically require prior consent — so this setup is pragmatic, not strictly compliant. If that matters, add a banner and flip `analytics_storage` to `denied` until the user opts in, or switch to a privacy-first alternative: [Plausible](https://plausible.io), [Vercel Analytics](https://vercel.com/analytics), or [Fathom](https://usefathom.com).

### What's tracked

- **Pageviews** — automatic, including client-side route changes (via GA4 Enhanced Measurement).
- **Referrers, country, device** — automatic via GA4.
- **`outbound_click`** — custom event fired on every social icon click and the cal.com CTA. Parameters:
  - `link_label` — human-readable name (e.g. `X`, `LinkedIn`, `Schedule a call (CTA)`)
  - `link_url` — destination URL
  - `link_type` — one of `email`, `social`, `cal`

### Verifying it works

1. Open the site in a fresh Incognito window with DevTools open.
2. **Network → filter `collect`**: a request fires on page load. Click a social icon or the cal.com CTA and a second request fires — expand the payload to see `en=outbound_click` and the `link_label`.
3. In GA4 → Reports → Realtime, your visit appears within ~30s. The Events tab lists `outbound_click` with a breakdown by `link_label`.
