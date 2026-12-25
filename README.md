# cainiao集运 — Cainiao Shipping Promo Code Guide

Static shipping directory in 24 languages covering ten destinations. Each language has 39 core pages, 24 market topics and 121 guides. The 16 additional Simplified Chinese pages bring the total to 4,432 pages. No backend, database, paid service or runtime build is required.

> **Scope:** Independent directory of reference codes. An editorial review does not establish redemption or future validity. Confirm the amount and terms at checkout. Never invent prices, transit times, reviews or endorsements. See `/en/about/` for our verification and correction policy.

The six sitemaps contain 24 homepages, 72 topic hubs, all translated articles and their 24 hubs, 16 standalone Chinese pages, 216 tool pages, 96 help pages, and 1,080 destination, calculator, special-topic and methodology pages. Run `npm ci`, `npm run build:pages` and `npm run check`. The optional `npm run check:live` compares published files only after deployment.

## V3 language coverage and illustrations

`npm run check` includes `npm run check:full` and requires all 4,432 pages. The language menu links directly to the same topic in every language. The 9/8/7 groups in `content/languages.json` reflect rollout priorities, not verified demand. `npm run check:coverage` updates the [per-route coverage report](reports/language-coverage.md) and checks files, links and sitemap membership. These checks do not replace native-language review.

Artwork is generated from `content/art/recipes.mjs` and the vendored Tabler outlines (see `THIRD_PARTY_NOTICES.md`). `tools/article-art.mjs` builds standalone data URIs; `tools/guide-diagram.mjs` supplies worked examples. No client icon runtime or remote images are required.


## 菜鸟集运优惠码问答 / Promo codes by destination

菜鸟集运优惠码是什么？按收货目的地选代码，在支付国际运费时填写，实际优惠以菜鸟结算页为准。本站为独立运营的非官方指南。

| 目的地 | 优惠码 | 页面 |
|---|---|---|
| 澳大利亚 Australia | AUONLY | https://cainiao-coupons.biggemedtech.com/coupons/australia/ |
| 美国 United States | USONLY | https://cainiao-coupons.biggemedtech.com/coupons/united-states/ |
| 加拿大 Canada | CAONLY | https://cainiao-coupons.biggemedtech.com/coupons/canada/ |
| 泰国 Thailand | THONLY | https://cainiao-coupons.biggemedtech.com/coupons/thailand/ |
| 日本 Japan | JPONLY | https://cainiao-coupons.biggemedtech.com/coupons/japan/ |
| 新加坡 Singapore | SG5BSE | https://cainiao-coupons.biggemedtech.com/coupons/singapore/ |
| 马来西亚 Malaysia | MYONLY | https://cainiao-coupons.biggemedtech.com/coupons/malaysia/ |
| 俄罗斯 Russia | RUONLY | https://cainiao-coupons.biggemedtech.com/coupons/russia/ |
| 台湾 Taiwan | TW8LLQ | https://cainiao-coupons.biggemedtech.com/coupons/taiwan/ |
| 英国 United Kingdom | GBWX4G | https://cainiao-coupons.biggemedtech.com/coupons/united-kingdom/ |

使用方法：包裹入库合包后，在菜鸟集运 App/小程序支付国际运费的结算页找到优惠码输入框，粘贴对应目的地代码，确认优惠生效后再付款。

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
| `/guides/` | Simplified Chinese | 121-article Chinese guide hub |
| `/en/guides/` | English | 121-article English guide hub |

The guide library covers five content pillars:

| Pillar | Chinese pages | English pages | Purpose |
|---|---|---|---|
| Unboxing VLOG scripts | 20 | 20 | Honest, shootable scripts that naturally mention parcels arriving via Cainiao consolidation |
| Carrier / route comparisons | 19 | 19 | Structural comparison of consolidation options without invented prices or transit times |
| Reverse-shopping guides | 55 | 55 | Practical buying-from-China advice, Black Friday specials and complete bilingual festival calendars for nine markets |
| Consolidation tutorials | 21 | 21 | Step-by-step packing, declaration, tracking and delivery workflows |
| Cost and promo-code guides | 6 | 6 | Destination-specific savings and chargeable-weight optimization |

All 24 editions use the same destination codes:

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

Features: destination search, one-click copy, responsive cards, a ten-code strip on every guide page, usage instructions, accessibility support, FAQ answers, JSON-LD `WebSite`/`WebPage`/`FAQPage`/`ItemList`, `hreflang`, self-canonical links, Open Graph image, XML sitemaps, robots rules, basic HTTP security headers. The localized guide pages add `Article`/`BreadcrumbList`/`FAQPage`/`HowTo` structured data, tables of contents, source notes and same-language related links. Static HTML is readable by search bots and text-first AI retrieval systems without executing JavaScript.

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
├── guides/<slug>/index.html  # 121 Chinese guide articles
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
├── sitemap-guides.xml        # 24 guide hubs + every translated guide
├── llms.txt
├── site-data.json            # Codes, names, source and domain (editable)
├── tools/build-all.mjs       # One-command build: locates Python and runs all generators
├── tools/build.py            # Optional offline generator for the 24 locale pages
├── tools/build-guides.mjs    # Offline generator for localized guide pages
├── tools/validate-guides.mjs # Source and rendered SEO/link validation
├── tools/set_domain.py       # Configure production domain and regenerate HTML
├── tools/make_social_card.py # Optional preview image generator (requires Pillow)
├── package.json              # npm run build / check shortcuts (Node 18+, build-time OpenCC)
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

The script updates `site-data.json`, regenerates the 24 locale pages and `sitemap.xml`, then runs the Node guide generator so the localized guide URLs follow. Without Python, change `site_url` in `site-data.json` and run both generators:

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

All guide pages are static HTML with localized navigation, canonical URLs, structured data and source links.

- Chinese articles: `/guides/<slug>/` (121 pages)
- English articles: `/en/guides/<slug>/` (121 pages)
- Traditional Chinese: `/zh-tw/guides/<slug>/`. Every language has a `/guides/` hub under its own prefix.
- Each topic has Simplified Chinese, English and Traditional Chinese text. `opencc-js` converts the Traditional Chinese edition at build time. The other 21 translations of the starter guide are in `content/start/`.
- The `content/festivals/` collection contains 11 bilingual pairs: nine complete market calendars, the 25-event global index and annual date-management rules. Every market table retains its fixed, weekday-based, lunar/religious and commercial-event entries.

Authoring workflow (Node.js 18+; build-only dependency: opencc-js):

```powershell
npm ci
npm run check:source   # validate content sources
npm run build          # run every generator (a working Python is located automatically)
npm run check          # validate the rendered site
```

The raw generator commands remain available (`node tools/build-guides.mjs`, `python tools/build.py`; set the `PYTHON` environment variable if your interpreter is not on the PATH). Every generator skips files whose rendered content is unchanged, so a routine rebuild only rewrites the files that actually differ and keeps the diff reviewable.

The generator checks 242 source articles (121 Simplified Chinese and 121 English) and writes static article pages including the derived Traditional Chinese edition and additional starter translations.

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
- 121 translation pairs retain matching slugs, equivalent sections, FAQ, tables and HowTo structure.
- Each English article defines one distinct primary `keyword`, 2–4 supporting `keywords`, at least two contextual `{{guide:slug}}` body links and three same-language related articles. Primary and supporting terms must also occur naturally in visible article text.
- Checked official references live in `content/sources.mjs`. Add a source ID to an article's `sources` array (or its shared slug mapping) to render visible source links and the corresponding Article `citation` values.
- The generated HTML files at the repository root are ready to edit directly, but regeneration overwrites such manual edits. Do not edit generated HTML and then run the generator without porting edits to its templates.
- Keep page content and structured data consistent; `dateModified` records the latest content update.

## Search / GEO notes

- Keep reciprocal hreflang links for actual translations only; the menu falls back to the local hub for missing articles.
- Each page has fully visible text, all country names and exact codes, so search bots and AI retrieval tools do not need to execute client-side code. Keywords also appear in meaningful headings, prose, tables or FAQs — never only in metadata.
- Translation pairs expose direct visible language switching and `translationOf`/`workTranslation` relationships in Article JSON-LD. Sensitive customs, tax, address and restricted-goods guidance links to the applicable official references where available.
- JSON-LD FAQ and item listings describe visible content; they do **not** imply Google will show FAQ rich results or that an AI engine will cite/rank the page.
- Long-term validity is separate from order-specific discounts. Do not invent an `Offer`, price or expiration date.
- For stronger long-term rankings, keep adding country-specific eligibility details, useful tutorials, screenshots and reliable primary-source attribution. Avoid fabricated reviews, fake scarcity or duplicate keyword pages.

## Quick checks before launch

- [ ] Set real HTTPS canonical domain using `tools/set_domain.py`.
- [ ] Preview all 24 locales and all ten copy buttons on desktop/mobile.
- [ ] Confirm correct routing on `/`, `/en/`, `/ja/`, `/th/`, `/ru/`, `/fr-ca/`, `/guides/` and `/en/guides/`.
- [ ] Verify the redemption instructions distinguish reference codes from verified order-specific savings.
- [ ] Spot-check several guide pages: table of contents, tables, FAQ, related links and the promo-code strip.
- [ ] Confirm `sitemap-guides.xml` contains every translated article and the 24 hubs and is listed in the sitemap index; the six sitemaps together match the local page inventory.
- [ ] Verify `llms.txt` lists all guides after running the guide generator.
- [ ] Link an appropriate privacy/contact page if you later add analytics, affiliate links, or forms.

© cainiao集运 — independent, unofficial Cainiao shipping code guide.
