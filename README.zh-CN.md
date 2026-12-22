# cainiao集运 — 菜鸟集运优惠码与指南库（静态版）

网站使用纯静态 HTML、CSS 和 JavaScript。**24 种语言各有 181 个生成页面**，包括 36 个核心页、24 个国家专题和 121 篇长篇指南，共享十个目的地和优惠码数据；另有 6 个独立维护的简体中文专题指南（1 个索引和 5 篇文章），全站共 4,350 个内容页。每个生成页面都可直接切换到其他语言的同一主题，独立指南只声明实际存在的简中版本。详见[语言覆盖矩阵](reports/language-coverage.md)。

**站点定位：** 本站是发布者运营的专业菜鸟集运优惠码信息站，运营方已核验所有目的地优惠码长期有效，核验记录见 `site-data.json` 的 `code_verification`。更换代码时需更新对应核验记录，具体折扣和订单适用性以结算为准。详见 `/about/`。内部编辑红线：不虚构价格、时效、评价、实测经历、平台政策或官方授权；本站不收集订单、不处理支付，所有交易均在菜鸟官方服务内完成。

站点地图索引 `sitemap.xml`：首页 24 页，指南 2,934 页（24 个指南中心、2,904 个生成指南和 6 个独立中文指南），工具 216 页，帮助 96 页，优惠与关于 1,080 页（240 个国家优惠码页、240 个地区计算器、576 个专题和 24 个关于页），共 4,350 页。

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
| `npm run check:phase1` | 核心 9 种语言及独立中文指南 | 1,635 |
| `npm run check:phase2` | 核心和储备共 17 种语言及独立中文指南 | 3,083 |
| `npm run check:full` | 全部 24 种语言及独立中文指南 | 4,350 |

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
7. 正式域名上线后，检查 24 个语言首页、`/guides/`、`/en/guides/`、`/zh-guides/`、根 `sitemap.xml` 及其五个子地图，并在 [Google Search Console](https://search.google.com/search-console/about) 提交主索引 `sitemap.xml`，也可以提交到 Bing Webmaster Tools。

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
sitemap.xml                 # 站点地图索引，引用 5 个子地图
sitemap-home.xml            # 24 个语言首页
sitemap-guides.xml          # 24 个指南中心 + 2,904 个生成指南 + 6 个独立中文指南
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

生成物检查覆盖所有文章、24 个中心、24 个首页和 6 个独立中文指南，以及 canonical、OG、唯一 H1、原生成页面的完整 24 语言菜单及当前语言状态、独立页面的实际语言链接、hreflang 互惠、翻译关系、FAQ/Article 结构化数据、十代码、内部链接和锚点。最终要求：全部内容 URL 进入对应 sitemap，且所有原生成指南都在 `llms.txt` 中。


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
