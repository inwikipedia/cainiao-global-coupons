# cainiao集运 — Cainiao Shipping Promo Code Guide

A **static, 24-language Cainiao shipping guide** for ten international consolidated-shipping destinations: a coupon directory plus a **222-article guide library** (101 Chinese, 121 English). The published website uses only HTML, CSS and vanilla JavaScript. No backend, database, API, login, analytics or runtime build step is required. Node.js is used only as an optional offline authoring tool for the guide pages.

> **Scope:** Independent directory of long-term codes verified by the site operator. Confirm the amount and terms at checkout. Never invent prices, transit times, reviews or endorsements. See `/en/about/` for our verification and correction policy.

The root `/sitemap.xml` indexes `sitemap-home.xml`, `sitemap-guides.xml`, `sitemap-coupons.xml`, `sitemap-tools.xml` and `sitemap-help.xml`. The bilingual `/help/` and `/en/help/` hubs cover tracking, delivery issues and restricted items. The tools map contains `/tools/` and `/en/tools/` plus eight calculators per language. The 24 home pages and 224 guide URLs are joined by 76 coupon resources (including 26 localized calculator pages) and two methodology pages in `sitemap-coupons.xml`. Run `npm run check` after building. After deployment use `npm run check:live` to compare all public pages, sitemaps and assets with the checkout. A successful check is not evidence of indexing or ranking.

## V3 language coverage and illustrations

All 24 landing pages support 10 destinations, local search, copying, a shipping discount calculator and redemption instructions. The 9/8/7 groups in `content/languages.json` reflect rollout priorities, not verified demand. The guide library, tools and help hubs remain bilingual. Selectors link to a translated page when available and otherwise to a localized home or guide hub. Only actual translations are included in page-level hreflang metadata.

Artwork is generated from `content/art/recipes.mjs` and the vendored Tabler outlines (see `THIRD_PARTY_NOTICES.md`). `tools/article-art.mjs` builds standalone data URIs; `tools/guide-diagram.mjs` supplies worked examples. No client icon runtime or remote images are required.

## What is included

| Page URL | Language | Purpose |
|---|---|---|
| `/` | Simplified Chinese | Chinese-speaking overseas shoppers |
| `/en/` | English | USA, Australia, Canada, Singapore and global audiences |
| `/ja/` | Japanese | Japan |
| `/th/` | Thai | Thailand |
| `/ru/` | Russian | Russia |
| `/fr-ca/` | Canadian French | Francophone Canada |
| `/zh-tw/`, `/es/`, `/ms/` | Traditional Chinese, Spanish, Malay | Additional core markets |
| `/ta/`, `/pa/`, `/vi/`, `/fil/`, `/ar/`, `/ko/`, `/pt/`, `/ur/` | Phase 2 | Reserve editions |
| `/pl/`, `/ro/`, `/bn/`, `/hi/`, `/id/`, `/my/`, `/km/` | Phase 3 | Market observation |
| `/guides/` | Simplified Chinese | 101-article Chinese guide hub |
| `/en/guides/` | English | 121-article English guide hub |

The guide library covers five content pillars:

| Pillar | Chinese pages | English pages | Purpose |
|---|---|---|---|
| Unboxing VLOG scripts | 20 | 20 | Honest, shootable scripts that naturally mention parcels arriving via Cainiao consolidation |
| Carrier / route comparisons | 18 | 19 | Structural comparison of consolidation options without invented prices or transit times |
| Reverse-shopping guides | 43 | 55 | Practical buying-from-China advice, Black Friday specials and complete bilingual festival calendars for nine markets |
| Consolidation tutorials | 20 | 21 | Step-by-step packing, declaration, tracking and delivery workflows |
| Cost and promo-code guides | — | 6 | Destination-specific savings and chargeable-weight optimization |

All 24 home pages, both guide hubs and every one of the 222 guide pages contain all ten destination-specific promo codes and a 24-language menu. Guide pages repeat the codes in a dark, copy-enabled strip after the article, with the page's own destination highlighted:

| Destination | Code |
|---|---|
| Australia | `AUONLY` |
| United States | `USONLY` |
| Canada | `CAONLY` |
| Japan | `JPONLY` |
| Singapore | `SG5BSE` |
| Thailand | `THONLY` |
| Taiwan | `TW8LLQ` |
| Malaysia | `MYONLY` |
| Russia | `RUONLY` |
| United Kingdom | `GBWX4G` |

Features: destination search, one-click copy, responsive cards, a ten-code strip on every guide page, usage instructions, accessibility support, FAQ answers, JSON-LD `WebSite`/`WebPage`/`FAQPage`/`ItemList`, `hreflang`, self-canonical links, Open Graph image, XML sitemaps, robots rules, basic HTTP security headers. The 222 guide pages add `Article`/`BreadcrumbList`/`FAQPage`/`HowTo` structured data, tables of contents, source notes and same-language related links. Static HTML is readable by search bots and text-first AI retrieval systems without executing JavaScript.

## Repository layout

```text
cainiao-global-coupons/
├── index.html                # / (zh-CN) — repository root IS the web root
├── en/index.html             # /en/
├── ja/index.html             # /ja/
├── th/index.html             # /th/
├── ru/index.html             # /ru/
├── fr-ca/index.html          # /fr-ca/
├── guides/index.html         # /guides/ — Chinese guide hub
├── guides/<slug>/index.html  # 101 Chinese guide articles
├── en/guides/index.html      # /en/guides/ — English guide hub
├── en/guides/<slug>/index.html # 121 English guide articles (101 translations + 20 originals)
├── content/                  # Bilingual guide sources, keyword fields and source mappings
│   ├── zh-unboxing.mjs       # 20 Chinese unboxing VLOG scripts
│   ├── zh-compare.mjs        # 18 Chinese carrier/route comparisons
│   ├── zh-reverse.mjs        # 22 Chinese reverse-shopping guides
│   ├── zh-tutorial.mjs       # 20 Chinese consolidation tutorials
│   ├── zh-blackfriday.mjs    # 10 Chinese Black Friday special articles
│   ├── en-unboxing.mjs       # 20 English unboxing translations
│   ├── en-compare.mjs        # 18 English comparison translations
│   ├── en-reverse.mjs        # 22 English reverse-shopping translations
│   ├── en-tutorial.mjs       # 20 English tutorial translations
│   ├── en-blackfriday.mjs    # 10 English Black Friday translations
│   ├── en-cost.mjs           # 20 English-original guides across all five pillars
│   ├── festivals/            # 11 paired market/global festival calendars and annual date rules
│   ├── index.mjs             # Shared bilingual aggregation entry
│   ├── sources.mjs           # Checked official sources and per-slug references
│   └── guide-manifest.json   # Shared guide/language/pillar counts
├── assets/style.css
├── assets/guide.css          # Article, hub, table and TOC styles
├── assets/app.js
├── cainiao.jpg               # Site logo and Apple touch icon
├── cainiao.ico               # Browser favicon
├── assets/social-card.png    # Unified 1200×630 sharing image
├── _headers                  # Static HTTP response headers
├── .nojekyll                 # Tells GitHub Pages to publish files as-is
├── robots.txt
├── sitemap.xml               # 24 locale landing pages
├── sitemap-guides.xml        # Two guide hubs + 222 guide articles
├── llms.txt
├── site-data.json            # Codes, names, source and domain (editable)
├── tools/build-all.mjs       # One-command build: locates Python and runs all generators
├── tools/build.py            # Optional offline generator for the 24 locale pages
├── tools/build-guides.mjs    # Offline generator for 222 guide pages
├── tools/validate-guides.mjs # Source and rendered SEO/link validation
├── tools/set_domain.py       # Configure production domain and regenerate HTML
├── tools/make_social_card.py # Optional preview image generator (requires Pillow)
├── package.json              # npm run build / check shortcuts (Node 18+, no dependencies)
├── README.zh-CN.md
├── .gitignore
└── README.md
```

**Static production does not run Python.** Python is only an optional local authoring convenience. The repository root already contains the pre-rendered HTML and all browser assets, so it can be published directly on GitHub Pages.

## Domain configuration

The site is currently configured for `https://cainiao-coupons.biggemedtech.com` in `site-data.json`. Canonical, `hreflang`, Open Graph, sitemap and `llms.txt` URLs all use that domain.

To change it with Python 3 installed, from the repository folder run:

```powershell
python tools/set_domain.py https://deals.yourdomain.com
```

The script updates `site-data.json`, regenerates the 24 locale pages and `sitemap.xml`, then runs the Node guide generator so the 222 guide URLs follow. Without Python, change `site_url` in `site-data.json` and run both generators:

```powershell
python tools/build.py
node tools/build-guides.mjs
```

Never publish with a canonical domain that does not match the domain actually serving the site.

## Preview locally (optional)

```powershell
python -m http.server 8080
```

Run it from the repository root (the folder containing `index.html`). Open `http://localhost:8080/` or `http://localhost:8080/en/`. Opening `index.html` as a `file://` path is not recommended because absolute asset links begin with `/` (they work correctly on a web host).

## Upload to GitHub

Create a **new, empty** GitHub repository, e.g. `cainiao-global-coupons`, then from the folder (PowerShell or a terminal with Git):

```powershell
git init
git add .
git commit -m "Launch multilingual static promo landing site"
git branch -M master
git remote add origin https://github.com/YOUR_USERNAME/cainiao-global-coupons.git
git push -u origin master
```

Replace `YOUR_USERNAME`. GitHub's **Add file → Upload files** also works if you prefer uploading without the command line; preserve the folder structure.

## Deploy on GitHub Pages (recommended)

The repository root is the web root — no build step is needed.

1. Push the repository to GitHub (above), then open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: `master` (or `main`), folder: **`/ (root)`**, then **Save**.
4. Wait about a minute. The site is published at `https://YOUR_USERNAME.github.io/cainiao-global-coupons/`. Check `/en/` and `/ja/` too.
5. The committed `.nojekyll` file disables Jekyll processing, so `_headers` and every other file is published as-is.
6. Internal links and assets use relative paths (`assets/...`, `../en/`), so the site works both at the github.io project subpath and at a custom domain. For SEO, still bind the **exact** HTTPS domain configured in `site-data.json` via **Settings → Pages → Custom domain** (run `tools/set_domain.py` first), since canonical/hreflang/sitemap URLs are absolute.
7. Once the final domain serves correctly, verify `https://deals.yourdomain.com/sitemap.xml` and `/robots.txt`, then add the domain to Google Search Console and submit the sitemap. Bing Webmaster Tools is optional.

Future pushes to the selected branch automatically redeploy the site.

## Alternative: deploy on Cloudflare Pages

1. In the Cloudflare dashboard open **Workers & Pages → Create application → Pages → Connect to Git** and connect the repository.
2. Set production branch to `master` and **Framework preset** to `None`.
3. Set **Build command** to `exit 0` (or leave empty if allowed) and **Build output directory** to **`/`** (the repository root — it now contains `index.html` directly).
4. Click **Save and Deploy**. Confirm that the temporary `*.pages.dev` URL works, including `/en/` and `/ja/`.
5. Open the Pages project → **Custom domains → Set up a domain**. Add the *exact* domain configured in `site-data.json`, e.g. `deals.yourdomain.com`. Complete Cloudflare's DNS verification instructions.
6. After the custom domain serves correctly, visit `https://deals.yourdomain.com/sitemap.xml` and `https://deals.yourdomain.com/robots.txt`, then submit the sitemap in Google Search Console.

For an **apex domain** (e.g. `yourdomain.com`), the domain must be on the Cloudflare zone with the appropriate name servers. For a **subdomain** such as `deals.yourdomain.com`, follow the CNAME and ownership instructions presented by the Pages custom-domain setup. **Adding DNS alone is not enough: attach the domain in Pages first**.

Cloudflare Pages' free-tier quotas and domain registration fees are separate; check the current pricing if traffic is high.

Official deployment documentation: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/ and https://developers.cloudflare.com/pages/configuration/custom-domains/

## Guide library: architecture and authoring

The 222 guide pages are plain static HTML. Each article has its own indexable URL, canonical link, 24-language navigation, Open Graph tags, breadcrumb, table of contents, FAQ and same-language related links. Translated articles also retain a direct in-body translation link; English originals link their Chinese tab to the Chinese guide hub rather than a nonexistent translation.

- Chinese articles: `/guides/<slug>/` (101 pages)
- English articles: `/en/guides/<slug>/` (121 pages)
- Hubs: `/guides/` and `/en/guides/`
- The 101 translated pairs share a slug across languages; the 20 English originals have no fabricated Chinese alternate.
- The `content/festivals/` collection contains 11 bilingual pairs: nine complete market calendars, the 25-event global index and annual date-management rules. Every market table retains its fixed, weekday-based, lunar/religious and commercial-event entries.

Authoring workflow (Node.js 18+; no dependencies):

```powershell
npm run check:source   # validate content sources
npm run build          # run every generator (a working Python is located automatically)
npm run check          # validate the rendered site
```

The raw generator commands remain available (`node tools/build-guides.mjs`, `python tools/build.py`; set the `PYTHON` environment variable if your interpreter is not on the PATH). Every generator skips files whose rendered content is unchanged, so a routine rebuild only rewrites the files that actually differ and keeps the diff reviewable.

The generator reads `site-data.json`, `content/index.mjs`, the content modules and festival-calendar collection, the official-source registry and `guide-manifest.json`, then writes the guide pages, both hubs, `sitemap-guides.xml`, `llms.txt`, and the `sitemap-coupons.xml`. It refuses to build unless there are exactly 222 guides (101 Chinese, 121 English), 101 complete same-slug translation pairs, per-language unique slugs and primary keywords, valid structure, sufficient final description length, at least two in-body English links, and resolvable same-language related links.

Generator ownership:

| Output | Owner |
|---|---|
| 24 locale landing pages, `sitemap.xml`, `robots.txt` | `tools/build.py` |
| Tool hubs and calculators, `sitemap-tools.xml` | `tools/build-tools.mjs` via `tools/build-guides.mjs` |
| Guide pages, guide hubs, `sitemap-guides.xml`, `llms.txt`, `sitemap-coupons.xml` | `tools/build-guides.mjs` |

If you change `site-data.json`, regenerate everything in one step:

```powershell
npm run build
```

This runs `python tools/build.py`, `node tools/build-guides.mjs` and `python tools/make_social_card.py` in order; `npm run build:pages` skips the optional preview image.

`build.py` no longer writes `llms.txt`, so running it alone will not erase the guide index. The committed HTML is already up to date; neither command is needed to deploy.

**Asset cache-busting:** the production domain sits behind Cloudflare, which caches `style.css`/`guide.css` by URL. Whenever you change either stylesheet, bump `ASSET_VER` in `tools/build.py` and `tools/build-guides.mjs` (same value, e.g. a date stamp) and regenerate — the rendered `<link>` URLs become `*.css?v=<ASSET_VER>`, a new cache key that forces browsers and the edge to fetch the new CSS. Without the bump, newly added CSS classes can render unstyled.

Editorial rules used by the library:

- Unboxing pages are **production scripts**, not claims that the author personally bought or received each item.
- Comparisons do not invent competitor prices, transit times or service failures; Cainiao advantages are described structurally (consolidation, tracking, destination coverage).
- Customs and tax pages avoid fixed exemption thresholds because rules change; they point to CBP, ABF, CBSA, Japan Customs and similar primary sources.
- Record the exact publisher-confirmed codes and confirmation date in `site-data.json`. Do not imply guaranteed savings or a known expiry without specific evidence.

## Update the codes or content

- Codes, country names, content date, authoritative service link and canonical domain are in `site-data.json`. Update there and run `python tools/build.py`, then `node tools/build-guides.mjs`.
- **Adding a destination:** include its currency and names in `site-data.json`, supply local route advice and language pages in `content/coupons.mjs` and its market modules. For new guides set `published` and maintain `updated` separately. `content/guide-dates.json` stores the first Git appearance and optional later editorial change for legacy URLs.
- Authoring tokens available in `content/*.mjs` (expanded at build time from `site-data.json`): `{{dest_count}}`, `{{names:zh}}`, `{{names:en}}`, `{{codes:zh}}`, `{{codes:en}}`, `{{code_list:en}}`, `{{code_prefixes}}`, `{{code_for:en}}`; a `codeTable: { caption }` section renders the full destination/code table without hand-written rows.
- The only manual spots after adding a destination are the editorial tables with per-country notes: the address-format tables in `content/zh-reverse.mjs` and `content/en-reverse.mjs`, plus the "what to check first" table in `content/en-cost.mjs`. Their note columns are hand-written, so add one row to each and rerun the guide generator.
- The original six translations live in `tools/build.py`; 18 newer ones live in `content/locales/`. Edit `content/languages.json` for phases, labels and markets. Keep codes and business data in `site-data.json`.
- Guide articles live in `content/`. Edit the relevant module, then run the source validator and `node tools/build-guides.mjs`. Counts come from `content/guide-manifest.json`; adding or removing an article also means updating that manifest, the related-link graph and any hub copy.
- The 101 translation pairs must retain matching slugs and equivalent section, FAQ, table and HowTo structure. Only those pairs receive direct language switching and article-level alternate links; an English original never receives a made-up Chinese alternate.
- Each English article defines one distinct primary `keyword`, 2–4 supporting `keywords`, at least two contextual `{{guide:slug}}` body links and three same-language related articles. Primary and supporting terms must also occur naturally in visible article text.
- Checked official references live in `content/sources.mjs`. Add a source ID to an article's `sources` array (or its shared slug mapping) to render visible source links and the corresponding Article `citation` values.
- The generated HTML files at the repository root are ready to edit directly, but regeneration overwrites such manual edits. Do not edit generated HTML and then run the generator without porting edits to its templates.
- Keep page content and structured data consistent; `dateModified` records the latest content update.

## Search / GEO notes

- Distinct URL per language. Reciprocal head and sitemap `hreflang` links are emitted for the 101 same-slug translation pairs and both guide hubs; English originals do not imply a nonexistent Chinese page. Never auto-redirect based on the visitor's guessed location.
- Each page has fully visible text, all country names and exact codes, so search bots and AI retrieval tools do not need to execute client-side code. Keywords also appear in meaningful headings, prose, tables or FAQs — never only in metadata.
- Translation pairs expose direct visible language switching and `translationOf`/`workTranslation` relationships in Article JSON-LD. Sensitive customs, tax, address and restricted-goods guidance links to the applicable official references where available.
- JSON-LD FAQ and item listings describe visible content; they do **not** imply Google will show FAQ rich results or that an AI engine will cite/rank the page.
- Long-term validity is separate from order-specific discounts. Do not invent an `Offer`, price or expiration date.
- For stronger long-term rankings, keep adding country-specific eligibility details, useful tutorials, screenshots and reliable primary-source attribution. Avoid fabricated reviews, fake scarcity or duplicate keyword pages.

## Quick checks before launch

- [ ] Set real HTTPS canonical domain using `tools/set_domain.py`.
- [ ] Preview all 24 locales and all ten copy buttons on desktop/mobile.
- [ ] Confirm correct routing on `/`, `/en/`, `/ja/`, `/th/`, `/ru/`, `/fr-ca/`, `/guides/` and `/en/guides/`.
- [ ] Verify the redemption instructions distinguish long-term code validity from order-specific savings.
- [ ] Spot-check several guide pages: table of contents, tables, FAQ, related links and the promo-code strip.
- [ ] Confirm `sitemap-guides.xml` contains 224 URLs (two hubs + 222 articles) and is listed in the sitemap index; the five sitemaps together contain 352 unique content URLs.
- [ ] Verify `llms.txt` lists all 222 guides after running the guide generator.
- [ ] Link an appropriate privacy/contact page if you later add analytics, affiliate links, or forms.

© cainiao集运 — independent, unofficial Cainiao shipping code guide.
