# 2027jichangtuijian.vip｜2027机场推荐 — 交付总报告 V1.0

- **域名**：`https://2027jichangtuijian.vip`
- **中文品牌**：2027机场推荐（英文标识：`2027 AIRPORT GUIDE`）
- **定位**：2027 年度机场推荐与评测研究中心
- **核验日期**：`2026-12-21`
- **技术栈**：VitePress 1.6.4 + Vue 3 + TypeScript + Pagefind 1.6.0 + 自动 Sitemap/RSS/JSON-LD + Apache `.htaccess`

---

## 1. 品牌定位与核心目标

本站以“可核验、透明披露、无虚构测速”为差异化核心，同时承载四大价值：
1. **资料价值**：12 家独立机场品牌档案库（真实 Logo、官方注册入口、支持客户端、核验状态）。
2. **知识价值**：IPLC/IEPL、BGP、流量倍率、协议基础、防伪清单及 8 篇从购买到排障的教程。
3. **比较价值**：6 大独立排行榜 + 交互式 2–4 家品牌横向对比工具 + 每 GB 成本测算器。
4. **商业决策价值**：以 **边缘节点（EdgeNova）** 为唯一重点商业主推合作方，透明拆分“限时体验月付（15元/月）”与“年付优惠套餐（每月45GB，用券折算约5.9元/月）”，不编造优惠码与虚构测速。

---

## 2. Site DNA 与视觉设计说明

独立视觉原型：**Glacier Research Observatory × Annual Index Magazine（深海冰川研究院 × 现代数字杂志）**

- **主色**：深海蓝（`#0B1F3A` / `#061326`）、冰川白（`#F6F9FC` / `#FFFFFF`）
- **辅色**：钴蓝（`#1D5EF0`）、银灰（`#64748B`）、克制紫蓝光晕（`rgba(99,102,241,0.14)`）
- **构图**：首页采用非对称双栏 Hero（左侧标题/定位/双 CTA + 右侧毛玻璃数据观测面板与边缘节点重点入口），紧随 14 个完整门户模块
- **排版**：清晰中文阅读列宽（`860px–980px`）、表格数字对齐（`tabular-nums`）、圆角卡片（`16px–24px`）、柔和阴影、克制分割线
- **暗黑模式**：内置 VitePress 双主题适配

---

## 3. 网站导航与目录结构

顶栏精简 6 项主导航 + Pagefind 全站检索（`Ctrl+K`）：
- `2027排行榜` (`/ranking/2027/`)
- `品牌档案` (`/brands/`)
- `套餐价格库` (`/pricing/`)
- `年度专题` (`/annual/`)
- `客户端与AI` (`/clients/`)
- `科普与教程` (`/tutorials/`)

源码目录：
- `data/`：`site.ts`、`brands.ts`、`tools.ts`、`faq.ts`（全站唯一数据源）
- `src/styles/`：`tokens.css`、`layout.css`
- `src/components/`：`PortalHome.vue`、`RankingTable.vue`、`BrandArchiveHeader.vue`、`BrandCompare.vue`、`BrandGrid.vue`、`CostCalculator.vue`、`ToolDirectory.vue`、`SearchModal.vue`、`SiteFooter.vue`
- `docs/`：75 篇独立 Markdown 页面（9 大栏目 + 首页 + 治理披露页）
- `public/logos/`：33 个本地归档真实 Logo（12 品牌 + 10 客户端 + 11 AI 工具）
- `scripts/`：`generate-content.mjs`、`build-seo.mjs`、`audit-site.mjs`

---

## 4. 12 家品牌资料库与推广参数核验

| # | 品牌 | 分级 | 注册参数核验 | 价格/套餐状态 |
| --- | --- | --- | --- | --- |
| 01 | 边缘节点 EdgeNova ★ | S | `WWiIvxL9` | 限时体验月付 **15元/月**；年付优惠套餐 **每月45GB（用券折算约5.9元/月，优惠码待提供）** |
| 02 | 极连云 | S | `Uc4Y2yl5` | 待核验 |
| 03 | 光年梯 | S | `MGibKzrz` | 待核验 |
| 04 | 速界 SpeedWorld | A | `HOJbbjuY` | 待核验 |
| 05 | 快狸 | A | `531W9eSU` | 待核验 |
| 06 | 可信云 | A | `R2ekQaIx` | 待核验 |
| 07 | 云界线 | A | `XSJTV7XT` | 待核验 |
| 08 | 大佬云 | A | `LqIwc3Nf` | 待核验 |
| 09 | 环球梯 | B | `1T3PsUTF` | 待核验 |
| 10 | 闪电鼠 | B | `EfJpujr9` | 待核验 |
| 11 | 榴莲云 | B | `cFwn3C3v` | 待核验 |
| 12 | 神行加速 | B | `5L345JjO` | 待核验 |

全部注册链接均已标注 `rel="sponsored noopener noreferrer"`。

---

## 5. SEO 与跨站差异化审计结果

已实际调用并执行本地安装的 `bing-blog-seo` 技能脚本与自建审计脚本：

- **构建规模**：75 篇内容页 + 1 个 404 页 = **76 个 HTML 文件**
- **bing-blog-seo `check.mjs`**：`html=75`, `reachable=75`, `xmlFiles=1`, `mappedFiles=75`, **`findings=0`**
- **自建 `audit-site.mjs`**：
  - Canonical：`75/75`
  - JSON-LD（`Organization`/`WebSite`/`BreadcrumbList`/`Article`/`ItemList`/`FAQPage`）：`75/75`
  - 重复 Title：`0`
  - 重复 Description：`0`
  - 缺失图片 Alt：`0`
  - 本地断裂资源：`0`
  - 12 家推广参数：`12/12`
  - **跨站隔离检查（严禁前台出现参考站域名）**：`0` 命中
  - 站点文件：`sitemap.xml` / `robots.txt` / `rss.xml` / `.htaccess` / `pagefind/` 全部齐全
- **bing-blog-seo `overlap.mjs`**：`duplicateTitles=[]`；仅识别到刻意统一的商业透明披露声明与安全下载提示语，无机械换标题同文。
- **Pagefind 全文检索**：索引 **75 页 / 5,878 中文词**，构建耗时 0.15s。
- **说明**：`FAQPage` 结构化数据仅作语义描述匹配页面可见 FAQ（注：Google 已于 2026 年 5 月退役 FAQ 富媒体摘要展示）。

---

## 6. 常用命令与 Apache 部署说明

```bash
# 本地开发预览
npm run dev

# 完整生产构建（VitePress + Sitemap/RSS/.htaccess + Pagefind 索引）
npm run build

# TypeScript 类型检查
npm run typecheck

# SEO 与资产审计
npm run audit:seo
npm run audit:bing
npm run audit:overlap
```

**Apache 静态部署步骤**：
1. 执行 `npm run build` 生成 `docs/.vitepress/dist/`。
2. 将 `docs/.vitepress/dist/` 目录内全部文件（含隐藏文件 `.htaccess`）上传至站点根目录（例如 `/var/www/2027jichangtuijian.vip/`）。
3. 确保 Apache 开启 `mod_rewrite`、`mod_deflate`、`mod_expires` 并允许 `.htaccess`（`AllowOverride All`）。
4. HTTPS 证书就绪后，取消 `.htaccess` 中 `RewriteRule` 强制 HTTPS 的注释。
5. 上线后在 Bing Webmaster Tools 与 Google Search Console 提交 `https://2027jichangtuijian.vip/sitemap.xml`。

---

## 7. 后续内容更新规范

- 新增或修改任何品牌价格、优惠码或测速证据时，统一先更新 `data/brands.ts`，再同步对应 Markdown 与 `lastVerified` 日期。
- 每次批量新增文章后，运行 `npm run audit:overlap` 检查重复标题与段落，并重新生成 `CONTENT_INDEX.json`。
- 未取得实际可复核证据前，绝不填入估算测速、在线率或虚构优惠码。
