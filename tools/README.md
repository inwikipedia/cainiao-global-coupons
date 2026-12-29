# 本地工具与运营工作台

本目录包含静态站点生成器、检查脚本、计算工具和本地运营工作台。所有命令均在**仓库根目录**执行，不要在 `tools/` 目录内执行。

## 启动本地运营工作台

推荐使用支持 `node:sqlite` 的 Node.js（项目以 Node.js 24 验证）。

```powershell
npm ci
npm start
```

启动后打开：<http://127.0.0.1:4175>

`npm run admin` 是等价的原有命令。工作台仅监听本机回环地址，不提供部署、发布或推送功能；文章草稿、数据库和凭据保存在仓库外。

如需修改端口：

```powershell
$env:CAINIAO_ADMIN_PORT=4176
npm start
```

停止服务：在运行命令的终端按 `Ctrl+C`。

工作区、草稿和 Agent 交接的完整说明见 [local-admin/README.md](local-admin/README.md)。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run daily:review` | 只读生成每日运营检查 |
| `npm run build:pages` | 重新生成静态 HTML、XML、TXT 和 Feed，不生成社交分享图 |
| `npm run check:source` | 修改内容源后先检查源数据 |
| `npm run check` | 执行完整静态站点检查和测试 |
| `npm run daily:verify` | 构建并执行发布前完整验收 |
| `npm run test:admin` | 测试本地运营工作台 |
| `npm run articles:list -- <slug>` | 查询已登记文章 |

## 预览静态网站

本地运营工作台与静态网站预览是两个不同入口。需要浏览公开站点页面时，在仓库根目录运行：

```powershell
python -m http.server 8080
```

然后打开 <http://localhost:8080/>。

## 主要入口

- `build-all.mjs`：串联全部构建步骤。
- `build.py`：生成多语言首页等基础页面。
- `build-guides.mjs`：生成指南、Sitemap、Feed 和 `llms.txt`。
- `validate-guides.mjs`：校验源数据与生成结果。
- `local-admin/server.mjs`：本地运营工作台服务。

生成器输出的 HTML 会在重建时覆盖；修改应写入对应内容源或模板，不要只修改生成结果。
