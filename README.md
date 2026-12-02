# Money Tools

Free personal-finance and freelance calculators for **money.ci-yu.top**.
Static Astro site · runs fully in the browser · GA4 + Search Console + AdSense ready.

## Commands

```bash
bun install
bun run dev        # http://127.0.0.1:4321 (or the next free port)
bun test           # calculator math tests
bun run check      # type check
bun run build      # static output in dist/
```

## Project layout

| Path | What |
| --- | --- |
| `src/config/site.ts` | Site name, author, env-driven IDs (GA4, AdSense, GSC, contact email) |
| `src/config/ads.ts` | AdSense ad-unit slot IDs per position |
| `src/i18n/locales.ts` | Locales; flip `enabled: true` to publish one |
| `src/i18n/ui.ts` | Shared UI strings per locale |
| `src/tools/registry.ts` | **Every tool**: id, category, per-locale slug/title/description |
| `src/tools/pages.ts` | Tool id → page component |
| `src/tools/<tool>/` | `calc.ts` (pure math + tests), `Calculator.astro` (UI), `Page.astro`, `content/<lang>.md` (article + FAQ) |
| `src/content/legal/<lang>/` | About, privacy, terms, contact text |

URLs: `/<lang>/<category>/<tool-slug>/`, e.g. `/en/personal-finance/compound-interest-calculator/`.

## Adding a tool

1. Copy `src/tools/compound-interest/` to `src/tools/<new-id>/` and rewrite `calc.ts`, its test, `Calculator.astro`, `content/en.md`.
2. Add an entry to `TOOLS` in `src/tools/registry.ts`.
3. Add one line to `src/tools/pages.ts`.

Each tool page should have **500–1500 words of original explanation + FAQ** — that is what gets AdSense approval and search rankings.

## Adding a language

1. `enabled: true` in `src/i18n/locales.ts` and add strings in `src/i18n/ui.ts`.
2. Add translated slugs in `CATEGORY_SLUGS` and each tool's `locales`.
3. Add `content/<lang>.md` per tool, tool strings in `<tool>/i18n.ts`, and `src/content/legal/<lang>/`.
hreflang tags and the sitemap update automatically.

## Deploy (GitHub Pages, free)

DNS (Porkbun) already has `money.ci-yu.top CNAME ci-yu.github.io`.

1. Repo: [CI-YU/Money-Tools-Web](https://github.com/CI-YU/Money-Tools-Web) (public — required for free GitHub Pages). Push to `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Repo → Settings → Pages → Custom domain: `money.ci-yu.top` → Save, wait for the DNS check, then tick **Enforce HTTPS**.
4. Optional, repo → Settings → Secrets and variables → Actions → **Variables**: `PUBLIC_CONTACT_EMAIL` (and optionally `PUBLIC_GSC_VERIFICATION`) when you have them, then re-run the workflow.

Every push to `main` runs the tests, builds and deploys (`.github/workflows/deploy.yml`).
GitHub Pages has no server redirects: `/` forwards to `/en/` with a meta refresh, and `dist/404.html` is used for missing pages.

## Analytics & ads setup

| Step | Where | Then set |
| --- | --- | --- |
| GA4 | Done: property "Money Tools", ID `G-JKNP8S5FSK` (default in `src/config/site.ts`, production builds only) | — |
| GA4 events | Admin → Custom definitions → add event-scoped dimensions `tool_name`, `tool_category`, `language` | — |
| Search Console | Use the existing **Domain property** for ci-yu.top (covers subdomains), or add a URL-prefix property for `https://money.ci-yu.top/`; submit `sitemap-index.xml` | `PUBLIC_GSC_VERIFICATION` (only for HTML-tag verification) |
| AdSense | Done: account `ca-pub-9244396601307203`, site `ci-yu.top` (default in `src/config/site.ts`) | — |
| AdSense consent | Privacy & messaging → European regulations → create & publish the GDPR message | — |
| ads.txt | Served automatically at `money.ci-yu.top/ads.txt`. **Also add the same line to the blog repo (`~/development/blog/static/ads.txt`)** so `www.ci-yu.top/ads.txt` exists | — |
| Ad units | After approval: Ads → By ad unit → Display ads; paste slot IDs into `src/config/ads.ts` | — |

Events sent: `tool_use` (first input change per page view), `tool_share` (copy link). Pages carry `content_group` (`tool:<category>`, `category:…`, `home`, `legal`).

## Before applying to AdSense

- [ ] Set `PUBLIC_CONTACT_EMAIL`
- [ ] At least 15–20 tool pages, each with a full article + FAQ
- [ ] Site live on the custom domain, indexed in Search Console
- [ ] `ci-yu.top` root (the blog) is live with real content — it is
