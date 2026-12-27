# 运维期文章目录

每个登记的主题使用 `<slug>/article.json`（一致的 slug、分类 pillar、状态 published）、`zh.json` 和 `en.json`（语言正文）。首个试点 `what-is-consolidated-shipping` 保留原顺序、链接和首发日期。`registry.json` 是显式准入名单，不扫描文件夹自动发布。未登记的文件也不能放到仓库里当私人草稿：仓库根目录是静态站点。

- 草稿在本地工作台的专用数据库保存。登记前必须审阅，不能把模型生成的代码写成 `.mjs` 执行。
- 旧版正文模块仍可读。新目录的中英文共用原有校验、翻译与构建流程。其他语种仍依赖 `content/editions/` 或 `content/start/`；繁中保留简转繁。来源、日期、插图和语言登记仍使用站内共享数据，不在语言稿重复设置。
- 不要只把 slug 加入注册表就发布。新增主题仍需准备完整语言版本、插图配方、关键词、相关文章、来源、文章清单、各语种首发登记。运行 `npm run check:source`、`npm run build:pages`、`npm run check` 验收。
