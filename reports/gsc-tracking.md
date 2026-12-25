# GSC-09 · 重点网址检查快照

离线比较两次 URL Inspection 结果，不请求 Google。优先清单、导出、快照和比较结果均保存在仓库外的私人目录。以下路径和日期仅演示命令，请换成实际文件和检查日期。

1. 在已有私人目录准备 `priority.txt`：每行一个完整的 Sitemap URL，不重复。每次检查单独导出 JSON 数组或 JSONL，每条包含请求的 `inspectionUrl` 和响应的 `inspectionResult.indexStatusResult.verdict`。不接受索引问题示例 CSV。
2. 每次检查后保存到新文件，已有文件不会被覆盖。只保留优先清单及其匹配结果的状态、原因、Google 规范网址、Google 报告的页面声明规范网址、上次抓取时间和快照保存时的本地 Sitemap 修改日期。没有匹配结果时不保存。

```powershell
node tools/gsc-tracking.mjs save 2026-12-01 D:/private/priority.txt D:/private/first.jsonl D:/private/first.snapshot.json
node tools/gsc-tracking.mjs save 2026-12-08 D:/private/priority.txt D:/private/second.jsonl D:/private/second.snapshot.json
node tools/gsc-tracking.mjs compare D:/private/first.snapshot.json D:/private/second.snapshot.json
```

按日期从早到晚比较，JSON 输出到终端。按请求网址匹配，不按规范网址合并。`statusChanged` 只统计两次都有结果的 `comparable` 网址；`changes` 另列原因、规范网址和抓取时间的变化；`sitemapRevision` 并排保留两次对应的本地修改日期，不把本地改版当成 Google 已复抓。`added`、`removed` 指清单增删；`incomplete` 指至少一次缺少结果。缺失的记录显示为 `null`，不代表已收录或未收录，也不同于收到未知判定 `unknown`。

独立测试：`node --test tools/test-gsc-tracking.mjs`（仅使用临时测试数据）。
