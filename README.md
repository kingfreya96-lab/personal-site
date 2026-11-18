# 金芳芳 · 个人作品站

静态站点，无构建步骤、无依赖。纯 HTML + CSS + 一个数据文件。

## 目录结构

```
Personal-Site/
├── index.html          首页（Hero / 作品 / 履历 / 方法论 / 联系）
├── work.html           作品详情页（?id=xxx 读取 assets/works.js）
├── resume.html         简历页（已做 A4 打印样式，浏览器直接「打印 → 存为 PDF」）
├── assets/
│   ├── works.js        ★ 唯一数据源：作品、履历、统计、方法论
│   ├── site.css        全站样式
│   └── resume.css      简历页 + 打印样式
├── screenshots/        验收截图
├── 材料清单.md          取证底稿 + 待你确认项
└── deploy.sh           一键部署到 GitHub Pages
```

## 怎么加一条作品

只改 `assets/works.js`，在 `window.WORKS` 数组里加一项：

```js
{
  id: "your-id",           // URL 用，work.html?id=your-id
  order: 10,              // 排序
  title: "作品名",
  subtitle: "一句话副标题",
  tag: "自有产品",         // 标签
  tagType: "own",         // own=紫色(自有) / job=青色(前雇主)
  period: "2026",
  stage: "当前阶段描述",
  summary: "背景段落",
  highlights: ["我做了什么1", "我做了什么2"],
  metrics: [{ value: "85%", label: "指标名" }],
  evidence: [{ label: "证据名", note: "证据说明" }],
  confidentiality: "可公开 / 需脱敏 / 待确认",
  source: "内部取证路径（仅内部可见的溯源信息）",
  tags: ["标签1", "标签2"],
}
```

改完刷新浏览器即可，首页卡片、详情页、上一条/下一条导航自动更新。

## 本地预览

```bash
cd ~/Documents/Personal-Site
python3 -m http.server 8899
# 浏览器打开 http://127.0.0.1:8899/index.html
```

> 也可以直接双击 `index.html` 打开（数据文件是普通 script，不是 ES module，无 CORS 问题）。

## 部署到 GitHub Pages

### 一次性准备

```bash
# 1. 登录（会给你一个设备码，去浏览器输入）
gh auth login --web

# 2. 在 Personal-Site 下建仓库并推送
cd ~/Documents/Personal-Site
git init -q
git add .
git commit -m "feat: 个人作品站 v1"
git remote add origin git@github.com:kingfreya96-lab/personal-site.git
git push -u origin main
```

### 开启 Pages

```bash
gh api -X POST repos/kingfreya96-lab/personal-site/pages \
  -f source[branch]=main -f source[path]=/ 2>/dev/null \
  || gh api -X PUT repos/kingfreya96-lab/personal-site/pages \
  -f source[branch]=main -f source[path]=/ -f build_type=legacy
```

启用后访问：`https://kingfreya96-lab.github.io/personal-site/`

### 或者直接跑脚本

```bash
bash deploy.sh          # 交互式：建仓库 → 推 → 开 Pages → 打印 URL
```

## 换成自己的域名（可选）

1. 域名服务商加 CNAME 记录 → `kingfreya96-lab.github.io`
2. 仓库里加 `CNAME` 文件，内容写你的域名
3. 在 GitHub 仓库 Settings → Pages → Custom domain 填同一个域名，勾选 Enforce HTTPS

## 内容边界（重要）

- 本站所有对外内容已完成脱敏：客户校名、企业名、模型参数均已替换为泛称
- 每条作品都带「保密状态」标签，标注为「可公开 / 已脱敏 / 待确认」
- **新增内容前请先过一遍 `材料清单.md` 里的 P1 授权清单**
- 不要把 `材料清单.md` 部署到线上（它在仓库里，如需排除见 `.gitignore`）

## 浏览器支持

现代浏览器（Chrome / Safari / Edge 最近两个大版本）。用了 `backdrop-filter`、`text-wrap: pretty`、CSS Grid，低版本浏览器会优雅降级。
