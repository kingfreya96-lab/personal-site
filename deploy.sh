#!/usr/bin/env bash
# 一键部署个人作品站到 GitHub Pages
# 用法：bash deploy.sh [仓库名]   默认仓库名 personal-site
set -euo pipefail

REPO="${1:-personal-site}"
USER="kingfreya96-lab"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

say() { printf '\033[1;34m==>\033[0m %s\n' "$1"; }
die() { printf '\033[1;31m✗ %s\033[0m\n' "$1" >&2; exit 1; }

say "检查环境"
command -v git >/dev/null || die "需要 git"
command -v gh  >/dev/null || die "需要 GitHub CLI（brew install gh）"
gh auth status >/dev/null 2>&1 || die "gh 未登录，请先运行：gh auth login --web"
say "gh 已登录：$(gh api user --jq .login)"

say "检查敏感内容（防止误提交）"
if grep -rIn -E "天元公学|东洲小学|胜利小学|富阳|浙能|萧山区|32B|千问" \
    --include="*.html" --include="*.js" . 2>/dev/null | grep -v "^./材料清单.md"; then
  die "检测到疑似未脱敏内容，请先处理后再部署"
fi
say "脱敏检查通过"

say "初始化 git"
[ -d .git ] || git init -q
git add -A
git commit -q -m "feat: 个人作品站 $(date +%Y-%m-%d)" || say "无新变更"

say "配置远程并推送"
git remote remove origin 2>/dev/null || true
git remote add origin "git@github.com:${USER}/${REPO}.git"
git branch -M main
git push -u origin main

say "开启 GitHub Pages"
if gh api "repos/${USER}/${REPO}/pages" >/dev/null 2>&1; then
  gh api -X PUT "repos/${USER}/${REPO}/pages" \
    -f source[branch]=main -f source[path]=/ -f build_type=legacy >/dev/null
  say "已更新 Pages 配置"
else
  gh api -X POST "repos/${USER}/${REPO}/pages" \
    -f source[branch]=main -f source[path]=/ >/dev/null
  say "已创建 Pages"
fi

URL="https://${USER}.github.io/${REPO}/"
say "部署完成"
echo
echo "  站点地址：${URL}"
echo "  （Pages 首次构建通常需要 1–3 分钟生效）"
echo
