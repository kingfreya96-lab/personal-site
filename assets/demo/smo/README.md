# 自媒体运营工作台 · 静态演示版

来源：`Social-Media-Operation-AI/web/dist` 构建产物（未修改）
访问：`http://127.0.0.1:8820/assets/demo/smo/`

## 结构
- `index.html` —— 入口，含静态 fetch shim（把 `/api/*` 映射到 `/assets/demo/smo-api/*.json`）
- `assets/index-FpjUDUgf.js` —— 原 bundle 副本，仅打了一处 basename 补丁
- `assets/index-D2NKbScC.css` —— 原 CSS 副本，逐字节一致
- `<route>/index.html` —— 12 个路由目录的入口副本（静态服务器无 SPA fallback，用于深链接刷新）

## 相对路径规则
- 根入口 `index.html`：`./assets/...`
- 路由目录入口 `<route>/index.html`：`../assets/...`

## API 映射（只读）
| 请求 | 实际文件 |
|---|---|
| `/api/config` | `/assets/demo/smo-api/config.json` |
| `/api/accounts` | `accounts.json` |
| `/api/stats` | `stats.json` |
| `/api/today` | `today.json` |
| `/api/analytics` | `analytics.json` |
| `/api/suggestions` | `suggestions.json`（支持 `?theme=` 过滤） |
| `/api/assets` | `assets.json` |
| `/api/comments` | `comments.json` |
| `/api/topics` | `topics.json` |
| `/api/topics/:id` | 读 `topics.json` 后按 id 过滤，未命中 404 |
| `/api/trending/:source` | `trending/<source>.json`，缺失返回 `[]` |
| 其他写操作 | 405 + JSON 错误说明 |
