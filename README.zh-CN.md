# cainiao集运 — 菜鸟集运优惠码与指南库（静态版）

网站使用纯静态 HTML、CSS 和 JavaScript。**24 种语言各有 184 个生成页面**，包括 39 个核心页、24 个国家专题和 121 篇长篇指南，共享十个目的地和优惠码数据；另有 16 个独立维护的简体中文专题指南（1 个索引和 15 篇文章），全站共 4,432 个内容页。每个生成页面都可直接切换到其他语言的同一主题，独立指南只声明实际存在的简中版本。详见[语言覆盖矩阵](reports/language-coverage.md)。

**站点定位：** 本站是发布者运营的专业菜鸟集运优惠码信息站，代码为结算时可尝试的参考码，整理记录不代表实际核销，记录见 `site-data.json` 的 `code_verification`。更换代码时需更新对应核验记录，具体折扣和订单适用性以结算为准。详见 `/about/`。内部编辑红线：不虚构价格、时效、评价、实测经历、平台政策或官方授权；本站不收集订单、不处理支付，所有交易均在菜鸟官方服务内完成。

站点地图索引 `sitemap.xml`：首页 24 页，指南 2,944 页（24 个指南中心、2,904 个生成指南和 16 个独立中文指南），工具 216 页，帮助 96 页，主题中心 72 页，优惠与关于 1,080 页（240 个国家优惠码页、240 个地区计算器、576 个专题和 24 个关于页），共 4,432 页。

### 每日运营

`npm run daily:review` 只读检查优惠码、临期资料、活动与当天轮换目的地。每个来源先查原文再更新；仅有复核提醒不构成更新依据。`npm run check:campaigns` 可在重建前检测过期内容。完成真实内容编辑或活动状态切换后运行 `npm run daily:verify`，通过后逐项检查差异再提交。脚本本身不会推送或更改凭据。单纯报告基准日变化不单独提交。上线后运行 `npm run check:images:live` 并检查受影响的公开页面。

### 优惠码与资料复核

- `npm run check:verification` 检查 `site-data.json` 中 `code_verification[目的地 slug]` 与当前代码是否一一对应。每条 `reviewedOn` 只记录编辑实际复核日。更换代码时同步更新该条记录，清除原代码的 `redemption` 与 `expiresOn`，重新确认后才能发布。`expiresOn` 是最后有效日，未知填 `null`；过期、待复核或停用状态会阻止新的构建，不会撤回已经发布的页面。
- 核销记录默认为 `null`。仅在实际核对订单抵扣后填写 `redemption`，只允许 `destination`、`code`、`redeemedOn` 和 `method: checkout_receipt_review`。保留 `status: reference`，历史一次抵扣不代表其他订单。不要提交订单号、截图或任何个人资料。
- `npm run check:sources` 扫描六份子地图的 HTML 外链，按 `content/sources.mjs` 登记日期生成 [来源复核队列](reports/source-review.md)。以亚洲上海时区自然日计算，提前七天提示。仅当重新阅读原文、核对相关页面后才更新来源 `checked`；扫描本身不访问外站或更新核验日期。新增来源时同步维护 `tools/audit-sources.mjs` 中的分类、市场和周期。
- 修改完成后执行 `npm run build:pages` 和 `npm run check`。复核日期只代表资料检查，不代替页面实质修改日期。直接运行首页生成器也需要 Node.js 执行相同的核验检查。

### 目的地决策模型

`content/market-profiles.json` 登记各目的地的决策问题、首选与延伸指南、算例核对数字。`site-data.json` 仍是代码与币种来源。`content/market-copy/<语言>.json` 的每个值是 `[问题, 算例和判断依据]`，简中使用 `market-examples.mjs`；加拿大简中、英语、法语及繁中使用 `canada-market.mjs` 独立成本对比。修改示例时同步检查输入、算式、单位和结果，数字覆盖校验不能代替母语和业务审核。

### 主题中心维护

`content/topic-hubs.json` 维护 24 种语言的标题、介绍和导航文案。`tools/build-topic-hubs.mjs` 复用同语言指南、目的地和工具，生成 `/destinations/`、`/customs/`、`/promotions/` 及 `sitemap-topics.xml`。调整某个中心的实质内容时，同步更新 `content/page-dates.json` 中对应语言路径的 `modifiedAt`；购物节日历不代表正在进行的活动。运行 `npm run build:pages` 后执行 `npm run check`，不要手改生成页。

### RSS、目的地图与独立内容分析

- 所有页面顶部和 `<head>` 指向 `/coupons.xml`，这是 24 种语言的目的地优惠码目录，不是全文文章更新流。RSS 阅读器可用站点域名加 `/coupons.xml` 订阅。
- 24 种语言首页和指南中心另外提供本语言的文章 RSS：简中 `/feed.xml`（含 15 篇独立专题），英文 `/en/feed.xml`，其他为 `/{语言路径}/feed.xml`。使用固定文章网址作为 GUID，按实质修改日倒序；`pubDate` 是首次发布日期，`atom:updated` 对应 Sitemap 修改日。只有日期的记录统一用 UTC 零点表示。
- 中文优惠码操作图：先核对 `public/` 源图中标题与输入框两处代码，维护 `content/coupon-images.json`，运行 `npm run build:images`（Python + Pillow），再执行 `npm run build:pages` 和 `npm run check`。发布时须包含 `assets/coupon-images/` 的 WebP。若更换代码，先替换图片和映射；错码图片不会插入页面，验收会提示缺图。
- `npm run report:index-value` 生成[独立内容复核报告](reports/index-value.md)。按同语言同类型分析正文，优先核对模板相同的目的地页。实际收录与 Google 选择的规范网址须另查 Search Console，不能按此报告自动设置 noindex 或合并国家页面。

### 图片搜索表现

- `npm run check:images` 检查图片尺寸、正文及图片 Sitemap。发布后用 `npm run check:images:live` 检查公网响应；可访问不等于实际收录。
- Search Console → 效果 → 搜索结果 → 搜索类型 **图片** → 网页。选单个时间段，导出 CSV 并解压。使用 `npm run report:images -- "D:/private/current/Pages.csv" "D:/private/previous/Pages.csv"` 比较两个相同长度、相同过滤条件的周期，第二个文件可省略。文件一般不包含搜索类型，请在导出前确认。
- 指标按 10 个简中落地页精确匹配，不是每个 WebP 的统计。`null` 表示缺行或指标不可算。原始导出应保存在仓库外，报告仅输出到本地控制台。

### Google 索引数据核对

- 在 Search Console 的「网页索引」中打开单个原因，解压导出文件后选择含 URL 的示例表：`npm run report:indexing -- --issues "D:/private/Table.csv"`。`issueSample` 为该原因的样本数，不代表全部异常。不要使用仅含趋势或总数的表。
- 有 URL Inspection API 响应时，保留每条请求的 `inspectionUrl` 和对应响应的 `inspectionResult`，用 JSON 数组或 JSONL 传给 `npm run report:indexing -- --inspection "D:/private/results.jsonl"`。按原始网址匹配六份 Sitemap；分别显示 PASS、FAIL、NEUTRAL、未提供结果、Google 规范网址差异和地图外 URL。每次只传一个快照，按语言和页面类型汇总。两种模式均不会推测未提供网址的索引状态。
- 导出内容放仓库外，不要提交授权凭证或含查询参数的私人数据。只在控制台显示分析，不生成公开报告。

### 内链、搜索意图与发布检查

- `npm run check:routes` 从每种语言的首页计算点击深度，排除语言菜单和页脚，检查站内路径、canonical 及 OG URL，并更新[路由覆盖报告](reports/route-coverage.md)。线上 HTTP 跳转需要单独检查。
- `npm run check:intents` 更新[搜索意图矩阵](reports/search-intents.md)。不把多语言共用分类当作编辑关键词。相似标题、跨国引用及缺少下一步操作的提示均需结合上下文复核；不是搜索引擎排名或关键词竞争的实测结论。
- `npm run check:publishing` 校验机器目录、HTML、RSS、llms.txt、站内搜索和发布组织标识。更换站点域名或名称后还需同步独立维护的 `zh-guides/` 页面，并重新构建和检查。

### 页面日期与活动归档

- `content/article-schedule.json` 保留 2,904 篇生成指南原有的首发日期。它是旧排期的迁移记录，不能作为实际上线日期的独立证明。新增文章按实际发布记录填写；不再按全年天数重新分配。`--write` 已禁用。
- `content/page-dates.json` 按完整 URL 路径维护。常规指南未发生后续修改时以原日期作为修改日；有实质修改时只增加对应 URL 的 `modifiedAt`。独立中文专题另有 `publishedAt`。可选 `reviewedAt` 仅表示复核，不更新 `lastmod`。未记录首次发布日期的非文章页面不推测首发日。每种语言按实际修改范围单独更新。所有日期用 `YYYY-MM-DD`，不得晚于运营日。
- `content/campaigns.json` 只登记已有各语言页面的主题，`path` 是不含语言前缀的路径。`calendar` 是当月核价指南；`campaign` 需提供 `verified: true`、`verifiedOn` 和 HTTPS `source`。`startsOn`、`endsOn` 按 `timeZone` 当地日期计算，含截止日；`withdrawnOn` 当日开始撤回。活动资料有其他实质变更时也要同步该专题及活动中心的页面日期。
- 每日可运行 `npm run check:campaigns` 检查本地页面是否已过期。状态在构建时计算，跨日后需重新 `npm run build:pages`、`npm run check` 并发布，线上静态文件才会变更。`npm run check:dates` 独立校验六份站点地图、页面结构化数据与文章 OG 日期。

### V3.0 语言与市场

`content/languages.json` 是语言注册表。第一阶段 9 种核心语言，第二阶段 8 种储备语言，第三阶段 7 种市场观察语言（不代表已验证需求）。24 个首页均包含十个目的地、搜索、复制、折扣试算及使用说明。每种语言均有 8 个工具及物流、异常、限寄帮助，新语言的帮助内容为精简版；菜单优先跳到真实译文，缺少译文时返回对应语言首页或指南中心。

- `site-data.json` 统一维护目的地、优惠码与折扣。译名按目的地 slug 关联，不依赖数组顺序。`ms` 是马来语，`my` 是缅甸语。
- 英文按目的地复用 `en-US`、`en-CA`、`en-AU`、`en-GB` 等国家专题。西班牙语优先美国，葡语预留 `pt-BR`、`pt-PT`。旁遮普语使用古木基文，预留 `pa-Arab`；阿拉伯语、乌尔都语使用 RTL，波斯语仅预留排版能力。
- `tools/article-art.mjs` 按 `content/art/recipes.mjs` 匹配插图，新增攻略没有专属配置时按主题回退。`tools/guide-diagram.mjs` 生成正文示例。Tabler 源文件和许可见 `content/art/tabler/` 与 `THIRD_PARTY_NOTICES.md`。

### 完整性审计与翻译范围

先运行 `npm ci` 安装离线生成依赖，执行 `npm run build:pages` 和 `npm run check`。`npm run check:coverage` 可单独生成 [语言覆盖矩阵](reports/language-coverage.md)，按每个相对路径列出译文和缺口。`--strict` 对核心和国家专题缺页、站点地图和链接等一致性错误返回非零；`npm run check:full` 也会对任何未译长文返回非零，缺译数独立列出，不能用测试通过代替翻译完成。

- `content/global-ui.json`、`content/locales/`、`content/local-tools/`、`content/local-help/` 管理页面翻译；`content/global-coupons.mjs` 只补尚无人工专题的目的地。
- `content/zh-originals-*.mjs` 是 20 篇英文原创的简中译文。繁体通过 `tools/traditional.mjs` 使用 OpenCC 在本地构建，保留品牌、代码、引用与图片。`content/start/` 是其余 21 种语言的完整入门指南。
- 不按语言批量克隆其他文章。只有真实同主题版本才互列到文章 hreflang 中。新增语言文本上线前仍需母语编辑审校。

### 分阶段验收

按 `content/languages.json` 中的 `phase` 分组。每次运行 `npm run build:pages`、`npm run check`，后者已包含 `npm run check:full`，任一语言缺页都会导致检查失败。阶段验收命令保留用于单独排查，累计覆盖前面的阶段，不把只有入口的页面当作全文。

| 命令 | 验收范围 | 目标页面数 |
|---|---|---:|
| `npm run check:phase1` | 核心 9 种语言及独立中文指南 | 1,672 |
| `npm run check:phase2` | 核心和储备共 17 种语言及独立中文指南 | 3,144 |
| `npm run check:full` | 全部 24 种语言及独立中文指南 | 4,432 |

### 添加完整文章译文

1. `node tools/edition.mjs list` 查看英文稿编号、slug 和去重后的文本段数。`node tools/edition.mjs read 105` 按顺序导出英文稿。每行译一条，保留代码、数字、`{{guide:...}}` 及其他占位符。
2. `node tools/edition.mjs write 105 es path/to/translation.txt` 写入 `content/editions/es/`。构建时按英文原稿规范还原表格、步骤、问答及内链。翻译的原稿指纹变化会阻止静默错配。`content/start/` 中的完整入门稿单独维护。
3. 运行 `npm run build:pages` 和 `npm run check`，检查唯一标题、目录、搜索索引、站点地图及页面链接。`npm run check:full` 为全量发布门槛。

### 站内搜索、插图与本地记录

运行 `npm run build:pages` 生成静态搜索索引、24 种语言的工具及帮助页。首页步骤配图来自 `tools/build.py`，其他主题插图来自 `tools/illustrations.mjs`，构建时编码为 Base64 SVG。浏览器仅在本地记住目的地和用户主动保存的工具输入，每种工具最多 5 条，可删除。查物流跳转官方服务，本站不读取运单数据。

### 搜索接口验收（独立于发布检查）

`npm run check:search` 查询站点公开的 `/.well-known/search`。先检查 `shipping` 是否指向本站，再查询全部目的地代码。`OTHER_HOST` 代表匹配结果只来自其他主机，`EMPTY` 表示没有结果；`DESTINATION_MATCH` 与 `DIRECTORY_MATCH` 分别表示本站的目的地页或其他页面摘要命中。命中不足时退出码为 1。这个测试不替代 Google、Bing 或其他平台的索引报告，也不在普通构建期间调用远程服务。

## 最快上线（GitHub Pages 直接发布）

### 1. 配置域名

当前仓库已在 `site-data.json` 中配置为 `https://cainiao-coupons.biggemedtech.com`，`canonical`、`hreflang`、分享链接、站点地图和 `llms.txt` 都使用该域名。如需更换，在项目文件夹打开 PowerShell 执行（需要 Python 3）：

```powershell
python tools/set_domain.py https://deals.example.com
```

将 `deals.example.com` 替换成你的域名。脚本会更新 `site-data.json`、24 个语言首页和 `sitemap.xml`，然后自动调用 `node tools/build-guides.mjs` 同步 多语言指南的 canonical 与 `sitemap-guides.xml`。如果本机没有 Node.js，脚本会提示稍后手动执行。

### 2. 上传 GitHub

1. 新建 GitHub 仓库，例如 `cainiao-global-coupons`。
2. 将全部内容上传到仓库根目录——**根目录就是网站根目录**，注意保留各级文件夹结构。
3. 可在 GitHub 网页通过 Add file → Upload files 上传，也可以执行 Git 命令：

```powershell
git init
git add .
git commit -m "Initial static coupon site"
git branch -M master
git remote add origin https://github.com/你的用户名/cainiao-global-coupons.git
git push -u origin master
```

### 3. GitHub Pages 部署（无需构建）

1. 打开仓库 → **Settings → Pages**。
2. **Build and deployment → Source** 选择 **Deploy from a branch**。
3. 分支选 `master`（或 `main`），目录选 **`/ (root)`**，点击 **Save**。
4. 等待发布，检查 `/en/`、`/ja/` 等子页面。
5. `.nojekyll` 会关闭 Jekyll 处理，`_headers` 等文件原样发布。
6. 内部链接与资源使用相对路径，github.io 子路径和自定义域名均可访问；canonical、hreflang、站点地图使用绝对地址，正式上线前应绑定与 `site-data.json` 一致的自定义域名。
7. 正式域名上线后，检查 24 个语言首页、`/guides/`、`/en/guides/`、`/zh-guides/`、根 `sitemap.xml` 及其六个子地图，并在 [Google Search Console](https://search.google.com/search-console/about) 提交主索引 `sitemap.xml`，也可以提交到 Bing Webmaster Tools。

以后向该分支推送更新，GitHub Pages 会自动重新部署。发布平台不会运行生成器，**生成后的 HTML、XML 和 TXT 必须与源码一并提交**。

也可以使用 Cloudflare Pages：框架预设选 **None**，构建命令填 `exit 0`（或留空），输出目录填 `/`（仓库根目录），再在 Pages 项目中绑定自定义域名。

## 修改优惠码与内容

- 统一维护优惠码、国家名称、更新日期、官方服务链接和域名：编辑 `site-data.json`，执行 `npm run build` 一键重新生成（自动探测可用 Python，等价于依次运行 `python tools/build.py`、`node tools/build-guides.mjs` 和 `python tools/make_social_card.py`；`npm run build:pages` 跳过可选的社交分享图）。
- 新增目的地时在 `site-data.json` 填写币种等信息，再在 `content/coupons.mjs` 和对应市场模块中补齐路线建议和语言版本。新文章分别维护 `published` 与 `updated`，历史文章用 `content/guide-dates.json` 记录首次进入 Git 的日期和后续内容修订日期。
- 可用构建令牌：`{{dest_count}}`、`{{names:zh}}`、`{{names:en}}`、`{{codes:zh}}`、`{{codes:en}}`、`{{code_list:en}}`、`{{code_prefixes}}`、`{{code_for:en}}`；`codeTable: { caption }` 会自动渲染完整目的地/代码表格。
- 三张带手工点评的国家表格仍需分别补行：`content/zh-reverse.mjs` 与 `content/en-reverse.mjs` 的地址格式表，以及 `content/en-cost.mjs` 的 "what to check first" 表。
- 首页文案：原有六种语言在 `tools/build.py` 的 `T` 字典，其余 18 种在 `content/locales/`。运费试算标签见 `content/quick-savings.json`。
- 修改指南：编辑 `content/` 下对应模块，先运行 `node tools/validate-guides.mjs --source-only`，再运行生成器和完整验证。文章总数与各分类基线位于 `content/guide-manifest.json`；增删文章时需同步更新该文件、相关链接和中心页文案。
- `tools/build.py` 负责24 个首页、`sitemap.xml` 和 `robots.txt`；`tools/build-guides.mjs` 负责指南页、24 个指南中心、`sitemap-guides.xml`、`llms.txt` 和 robots 中的指南站点地图声明。`build.py` 不会覆盖 `llms.txt`。
- **静态资源缓存版本号：** 每次修改 `style.css` 或 `guide.css`，必须同步调大 `tools/build.py` 和 `tools/build-guides.mjs` 中的 `ASSET_VER` 再重新生成。页面会输出 `*.css?v=版本号`，让浏览器和 Cloudflare 获取新样式。
- 生成器输出的 HTML 会在重建时被覆盖，应将修改同步到内容源或模板。`zh-guides/` 的 6 个页面是独立维护的静态内容，不属于原多语言生成器输出，可直接编辑对应 HTML，并保留现有 URL、真实修订日期和披露内容。
- 可选本地预览：在仓库根目录执行 `python -m http.server 8080`，浏览器打开 `http://localhost:8080/`。

## 项目目录

```text
（仓库根目录即网站根目录）
index.html                  # 中文首页（/）
en/index.html               # 英文首页
ja/index.html               # 日文首页
th/index.html               # 泰文首页
ru/index.html               # 俄文首页
fr-ca/index.html            # 加拿大法文首页
guides/index.html           # 中文指南中心，121 篇
guides/<slug>/              # 121 篇中文文章
en/guides/index.html        # 英文指南中心，121 篇
en/guides/<slug>/           # 101 篇英文译文 + 20 篇英文原创
zh-guides/                  # 独立简中专题索引及 5 篇 .html 文章
content/
  zh-unboxing.mjs           # 20 篇中文开箱 VLOG 脚本
  zh-compare.mjs            # 18 篇中文集运对比
  zh-reverse.mjs            # 22 篇中文反向海淘攻略
  zh-tutorial.mjs           # 20 篇中文集运教程
  zh-blackfriday.mjs        # 10 篇中文黑色星期五专题
  en-unboxing.mjs           # 20 篇英文开箱译文
  en-compare.mjs            # 18 篇英文对比译文
  en-reverse.mjs            # 22 篇英文反向海淘译文
  en-tutorial.mjs           # 20 篇英文教程译文
  en-blackfriday.mjs        # 10 篇英文黑五译文
  en-cost.mjs               # 20 篇英文原创，覆盖五个分类
  festivals/                # 11组市场/全球节日日历与年度日期管理双语文章
  index.mjs                 # 双语内容统一聚合入口
  sources.mjs               # 已核查官方来源与文章映射
  guide-manifest.json       # 总数、语言数和分类数
assets/guide.css            # 指南页、表格、目录、译文切换与来源样式
sitemap.xml                 # 站点地图索引，引用 6 个子地图
sitemap-home.xml            # 24 个语言首页
sitemap-guides.xml          # 24 个指南中心 + 2,904 个生成指南 + 16 个独立中文指南
sitemap-topics.xml          # 每种语言 3 个主题中心，共 72 页
robots.txt                  # 搜索爬虫规则
llms.txt                    # AI 可读的站点摘要和完整指南索引
_headers                    # 静态 HTTP 响应头
.nojekyll                   # 关闭 GitHub Pages 的 Jekyll 处理
site-data.json              # 网站信息与优惠码
tools/build-all.mjs         # 一键构建：自动定位 Python 并串联全部生成器
tools/build.py              # 生成24 个语言首页
tools/build-guides.mjs      # 生成 多语言指南及配套索引
tools/validate-guides.mjs   # 源数据与生成物 SEO/链接验证
tools/set_domain.py         # 修改部署域名并重新生成
package.json                # npm run build / check 快捷脚本（Node 18+，无依赖）
```

## 双语指南架构与编辑规则

- 中文文章走 `/guides/<slug>/`，英文文章走 `/en/guides/<slug>/`，每个 URL 独立可索引并保留 self-canonical。
- 121 组译文共享 slug，输出全站24 语言菜单、文章内直接语言切换、互惠的 head `hreflang`、站点地图 `xhtml:link` alternate，以及 Article JSON-LD 的 `translationOf` / `workTranslation`。
- `content/festivals/` 收录11组双语文章：9个市场完整日历、25个节点的全球索引和年度日期管理规则；固定日期、星期规则、农历或宗教历法与商业活动均单独保留。
- 20 篇英文原创与对应简体译文、繁体版本共用相同 slug。
- 每篇包含目录、要点、正文、表格或步骤、FAQ、同语言相关阅读与十目的地优惠码色条，并输出 `Article`、`BreadcrumbList`、`FAQPage`；教程按内容输出 `HowTo`。
- `{{guide:slug}}` 和 related 均按当前语言解析。每篇英文至少有 2 个正文内链和 3 个去重、非自身的同语言 related。
- 每篇英文设置一个全站唯一的主要 `keyword` 和 2–4 个支持性 `keywords`。主要词和支持词必须自然出现在标题、首段、小节、表格或 FAQ 的可见文案中，并写入 Article JSON-LD；不新增 `meta keywords`，不机械堆词。
- GEO 术语保持语义一致：`Cainiao consolidated shipping`、`parcel consolidation`、`consolidation warehouse`、`pre-register an inbound parcel`、`volumetric weight`、`chargeable weight`、`volumetric divisor`、`landed cost`、`restricted goods`、`buying from Chinese marketplaces for delivery overseas`、`unboxing vlog script`。按文章搜索意图自然使用，不把整份词表塞进每篇文章。
- 事实敏感内容使用 `content/sources.mjs` 中实际核查的官方 HTTPS 来源；文章正文显示参考链接，并生成对应的 Article `citation`。清关、税费、禁限运、食品、化妆品和地址内容优先引用海关、税务、邮政或平台一手资料。
- 开箱内容是可照着拍摄的脚本，不冒充作者本人购买、收货或实测；竞品比较不编造报价、故障、时效或口碑。
- 关税与税务内容不写死可能变化的规则，保留查询适用条件与主管机关最新说明的路径。

## 构建与验证

Node.js 18+；仅构建阶段使用 opencc-js：

```powershell
npm ci
npm run check:source   # 源数据校验
npm run build          # 一键跑全部生成器（自动探测 Python）
npm run check          # 生成物全站校验
git diff --check
```

也可直接调用原始命令（`node tools/build-guides.mjs`、`python tools/build.py`；PATH 上没有可用 Python 时用 `PYTHON` 环境变量指定完整路径）。所有生成器都会跳过内容未变化的文件，常规重建只会重写真正有差异的文件，diff 保持精简。

源数据检查覆盖 242/121/121/121/20 数量、各分类数量、同语言 slug 唯一、121 组结构对应、描述长度、英文关键词可见性、英文实质词数、正文内链、related、官方来源和模板令牌。

生成物检查覆盖所有文章、24 个中心、24 个首页和 16 个独立中文指南，以及 canonical、OG、唯一 H1、原生成页面的完整 24 语言菜单及当前语言状态、独立页面的实际语言链接、hreflang 互惠、翻译关系、FAQ/Article 结构化数据、十代码、内部链接和锚点。最终要求：全部内容 URL 进入对应 sitemap，且所有原生成指南都在 `llms.txt` 中。


## GEO / SEO 的边界

结构化数据、hreflang、站点地图、FAQ、可见证据和 `llms.txt` 帮助搜索与 AI 系统发现和理解内容，但不等于承诺引用或排名。持续增长依赖具体使用条件、操作截图、可复核的一手来源、差异化搜索意图和持续更新，而不是批量重复近似关键词页。

本项目不包含统计脚本、跟踪像素或第三方 SDK。如以后增加统计、广告、联盟追踪或用户表单，应补充相应告知和隐私政策。

### 全球检索与引用检查

- `npm run check`：离线验证静态页面、语言映射、站点地图、RSS、可见优惠码和访问策略测试用例。
- `npm run check:live`：部署后比对全部线上页面与资源。
- `npm run check:discovery`：用明确标注 synthetic 的请求，检查站点对不同爬虫产品标识的响应。仅检查 `robots.txt` 和马来西亚优惠页，不代表真实爬虫到访、搜索排名或第三方 AI 引用。遇到挑战或限流不会尝试绕过。
- `npm run check:search`：核对公开 Cloudflare Search for Agents 是否能检索到每个代码。这不是 Google、Bing 或其他独立平台的收录报告。
- 自动发现入口：`/sitemap.xml`、`/coupons.xml`（多语言 RSS）、`/coupon-directory.json`、`/llms.txt`。保留通用 `User-agent: *`，避免只允许少数已知爬虫。
- 发布者可在已验证的各搜索站长工具中提交 `/sitemap.xml`。记录实际查询词、国家、日期、引用 URL 和原文是否支持答案；不要把 HTTP 200 或 IndexNow 回执记为已引用。
