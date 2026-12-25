# GSC-10：全站技术复查与样本分类

本次复查区分站内验收、线上响应和 Google 索引结果。原始附件、URL 检查数据及逐网址结果均不入库。

| 范围 | 结果 |
|---|---:|
| Sitemap 与生成页面 | 4,432 条路径，24 种语言，无一致性错误或全量缺译 |
| 正文价值筛查 | 高重复候选 0，正文不足候选 0 |
| 私人索引问题清单 | 85 个不同网址，全部匹配当前 Sitemap |
| 线上抽查 | 85/85 返回 HTTP 200、声明自身 canonical、有语言替代链接、未检测到 noindex |
| 站内修改日期晚于清单抓取日期 | 59：优先取得新抓取与索引结果 |
| 站内修改日期不晚于清单抓取日期 | 26：优先查排除原因和 Google 选择的 canonical |
| 清单未提供样本 | 4,347：没有数据，不视为已收录或未收录 |

```powershell
npm run check
npm run report:index-value
npm run report:indexing -- --issues D:/private/indexing.tsv --counts-only
```

复查时，Google 选择的规范网址和实际排除原因分别归 GSC-03、GSC-04。若检查返回不同规范网址，先查重定向、参数变体、canonical、站点地图与内容差异；若仍未发现，先查正文入口；若已抓取但未收录，比较该页独立解决的问题与同主题页面。通过技术检查的页面不做批量删页、不加 noindex，也不凭 Sitemap 数量或问题样本计算全站收录率。
