# 菜鸟集运全球 SEO + GEO 技术审计

基线日期 2026-12-25（北京时间）。以用户给出的市场、目标和只读范围作为 seo-suite intake。站点内容和配置通过 GET 和源码读取检查。

1. **P0 G01** · 10 组码公开为已验证、长期有效、20%，但实际核销日期全为空。公开来源呈现替代码与不同折扣。优先为确定性声明补证据。[公开优惠目录](https://cainiao-coupons.biggemedtech.com/coupon-directory.json)
2. **P1 T01** · Sitemap 可读，240 个国家优惠页变体有静态正文。当前真实索引覆盖、搜索引擎选定规范页与生成式搜索资格待站长属性核证。[Sitemap](https://cainiao-coupons.biggemedtech.com/sitemap.xml)
3. **P1 G03 / M01** · 9 平台均无可用于统计的回答；流量、成功复制和实际用码数据未取得。[监测表](04_AI推荐监测表.csv) · [运营看板](08_每日运营看板.html)

## 技术观察

| 检查 | 实测 |
|---|---|
| Robots 与 AI | 通用组 Allow: /，声明主 Sitemap。常规 UA、Googlebot、Bingbot、YandexBot、OAI-SearchBot、GPTBot、ChatGPT-User、Claude-SearchBot、ClaudeBot、Claude-User、PerplexityBot、Perplexity-User、Bytespider 对首页及 robots 共 26 次均 200。[robots.txt](https://cainiao-coupons.biggemedtech.com/robots.txt) · [OpenAI 爬虫说明](https://platform.openai.com/docs/bots) |
| CDN / 防火墙 | 首页响应 Server=cloudflare，有 CF-Ray 与 GitHub 请求标头；本轮单出口 UA 探测无 CF-Mitigated 或 403/429。真实爬虫身份和全球区域规则待核。 |
| HTTP / 重定向 | 共 357 次，HTTP 200 × 332、404 × 25；HTTP 首页 301 → HTTPS 后计入最终 200。404 为 24 个裸优惠目录及故意不存在的对照路径。 |
| Sitemap | 共 4432 个唯一 URL、重复 loc 0。线上深度抽样覆盖核心页与地图代表页。 |
| Canonical / hreflang | 已声明 canonical 样本中非自引用 0。240 个优惠页的互返映射比对异常 0。仍应保留 Google 自选规范页和地域差异的站长证据。 |
| 渲染与索引条件 | 重点页优惠码和正文可见于原始 HTML。已取样核心页可见 index,follow 和允许摘要的声明。公开检索返回本站 /zh-tw/ 和 /en/coupons/singapore/；完整索引覆盖未取得。 |
| 结构化数据 | 静态 JSON-LD 包含 Organization、WebSite、FAQPage、BreadcrumbList 等；240 个码页无 FAQPage 0。本轮统计静态标记；动态标记及 Google 富结果资格单独实测。 |
| 内链与孤页 | 本地 HTML 锚点图从首页覆盖 4432 页，不可达 0，无其他页面入链 0。深度分布 {'0': 1, '1': 43, '2': 593, '3': 3795}。 本地图指向裸优惠目录的边 0。 |
| 重复与冲突 | 历史本地正文筛查报告高重复候选 0；当前确认优先查码值资格、授权、有效期与折扣声明。llms.txt 计指南页 2904，线上指南子图 2944 URL；两个统计定义待核。 |
| 移动性能 | PSI 公共接口返回 429；CrUX 未取得。 本地 Lighthouse 移动首页单次实验，First Contentful Paint 2.5 s，Largest Contentful Paint 2.5 s，Total Blocking Time 1,480 ms，Cumulative Layout Shift 0。性能分 65。 |

| 子图 | 线上 loc |
|---|---:|
| [sitemap-home.xml](https://cainiao-coupons.biggemedtech.com/sitemap-home.xml) | 24 |
| [sitemap-guides.xml](https://cainiao-coupons.biggemedtech.com/sitemap-guides.xml) | 2944 |
| [sitemap-coupons.xml](https://cainiao-coupons.biggemedtech.com/sitemap-coupons.xml) | 1080 |
| [sitemap-tools.xml](https://cainiao-coupons.biggemedtech.com/sitemap-tools.xml) | 216 |
| [sitemap-help.xml](https://cainiao-coupons.biggemedtech.com/sitemap-help.xml) | 96 |
| [sitemap-topics.xml](https://cainiao-coupons.biggemedtech.com/sitemap-topics.xml) | 72 |

## GEO 逐页可核信号

单元格依次给出 HTTP、HTML 主代码、FAQPage、正文外链数。沿每个 URL 可核验首屏回答、使用条件、FAQ 和费用/路线入口。正文 ISO 日期仅是页面文字，机器目录结算日期全空。费用可比性、主体归属和跨市场独立证据见 [内容缺口](05_多语言内容缺口.md)。240 个版本主代码缺失 0。

| 地区 | 码 | 语言和具体网址 | HTTP / 码 / FAQ / 外链数 / 日期 |
|---|---|---|---|
| US | USONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [en-US](https://cainiao-coupons.biggemedtech.com/en/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| US | USONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/united-states/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| CA | CAONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/canada/) | 200 / 是 / 有 / 5 / 2026-12-25 |
| CA | CAONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/canada/) | 200 / 是 / 有 / 6 / 2026-12-25 |
| CA | CAONLY | [en-CA](https://cainiao-coupons.biggemedtech.com/en/coupons/canada/) | 200 / 是 / 有 / 5 / 2026-12-25 |
| CA | CAONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/canada/) | 200 / 是 / 有 / 5 / 2026-12-25 |
| CA | CAONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| CA | CAONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/canada/) | 200 / 是 / 有 / 4 / 2026-12-25 |
| AU | AUONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [en-AU](https://cainiao-coupons.biggemedtech.com/en/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| AU | AUONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/australia/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| MY | MYONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [en-MY](https://cainiao-coupons.biggemedtech.com/en/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| MY | MYONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/malaysia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| JP | JPONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [en-JP](https://cainiao-coupons.biggemedtech.com/en/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| JP | JPONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/japan/) | 200 / 是 / 有 / 3 / 2026-11-30, 2026-12-25 |
| TH | THONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/thailand/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| TH | THONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [en-TH](https://cainiao-coupons.biggemedtech.com/en/coupons/thailand/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| TH | THONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/thailand/) | 200 / 是 / 有 / 3 / 2026-12-25 |
| TH | THONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TH | THONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/thailand/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [en-SG](https://cainiao-coupons.biggemedtech.com/en/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| SG | SG5BSE | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/singapore/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [en-TW](https://cainiao-coupons.biggemedtech.com/en/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| TW | TW8LLQ | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/taiwan/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [en-GB](https://cainiao-coupons.biggemedtech.com/en/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| GB | GBWX4G | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/united-kingdom/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [zh-CN](https://cainiao-coupons.biggemedtech.com/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ru-RU](https://cainiao-coupons.biggemedtech.com/ru/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [en-RU](https://cainiao-coupons.biggemedtech.com/en/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ja-JP](https://cainiao-coupons.biggemedtech.com/ja/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [th-TH](https://cainiao-coupons.biggemedtech.com/th/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [fr-CA](https://cainiao-coupons.biggemedtech.com/fr-ca/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [zh-TW](https://cainiao-coupons.biggemedtech.com/zh-tw/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [es](https://cainiao-coupons.biggemedtech.com/es/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ms-MY](https://cainiao-coupons.biggemedtech.com/ms/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ta](https://cainiao-coupons.biggemedtech.com/ta/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [pa](https://cainiao-coupons.biggemedtech.com/pa/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [vi](https://cainiao-coupons.biggemedtech.com/vi/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [fil](https://cainiao-coupons.biggemedtech.com/fil/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ar](https://cainiao-coupons.biggemedtech.com/ar/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ko](https://cainiao-coupons.biggemedtech.com/ko/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [pt](https://cainiao-coupons.biggemedtech.com/pt/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ur](https://cainiao-coupons.biggemedtech.com/ur/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [pl](https://cainiao-coupons.biggemedtech.com/pl/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [ro](https://cainiao-coupons.biggemedtech.com/ro/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [bn](https://cainiao-coupons.biggemedtech.com/bn/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [hi](https://cainiao-coupons.biggemedtech.com/hi/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [id](https://cainiao-coupons.biggemedtech.com/id/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [my](https://cainiao-coupons.biggemedtech.com/my/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |
| RU | RUONLY | [km](https://cainiao-coupons.biggemedtech.com/km/coupons/russia/) | 200 / 是 / 有 / 2 / 2026-12-25 |

## 工具核对与移动样本

seo-suite site_crawl 预算 15 页，统计 15 页、无 HTTP 错误，截断样本无法单独判定孤页；本报告的孤页结论取本地完整目录图。爬虫脚本把 /fil/ 的三字母 HTML lang 标成异常。HTML lang 按 BCP 47 核查，Google hreflang 另有支持范围；保留菲律宾语内容并用站长工具复核地区理解。[W3C 语言标记说明](https://www.w3.org/TR/international-specs/) · [Google 本地化版本](https://developers.google.com/search/docs/specialty/international/localized-versions)

2026-12-25 20:40 北京时间，Lighthouse 13.9.1 对首页实际执行 Chromium 移动实验。网络请求列表没有 4xx/5xx，可见 Cloudflare Web Analytics beacon 请求；此事实仅说明客户端加载，未取得看板的真实会话与复制事件。主线程清单最长一项约 935 ms，需在相同配置下复测并分解脚本与布局耗时。移动端实验尚未覆盖其他模板。

竞品表使用 按 CSV 中查询字段分组的公开检索与补充阅读口径，以结果顺序标记可见性，不代表本地排名。首轮按 10 目的地与 24 语言做代表性采样，未完成 240 个国家 × 站点语言的交叉本地 SERP。

## 依据与复测

- [站点历史 GSC 样本](../gsc-audit.md) · [历史本地重复内容复核](../index-value.md)
- [Google AI 搜索功能资格](https://developers.google.com/search/docs/appearance/ai-features) · [生成式 AI 效果报告](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- 优先级、影响范围、证据、验收及复测步骤见 [整改工单](06_网站整改任务清单.md)。
