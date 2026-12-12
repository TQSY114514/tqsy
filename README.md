# TQSY's Space

个人主页与轻量 Markdown 笔记站。纯 Astro 5 静态构建 + 原生 CSS，无多余前端运行时，部署于 Cloudflare Pages。

## 目录结构

```text
src/
├── content.config.ts        # Astro 5 Content Layer 集合定义（blog）
├── content/blog/            # Markdown 笔记（如 colophon.md）
├── data/
│   ├── icons.ts             # SVG Symbol 图标字典
│   └── site.ts              # 个人资料、作品、荣誉、外链与音频配置
├── layouts/
│   └── BaseLayout.astro     # 全局基础布局、主题初始化与 SVG 精灵
├── components/
│   ├── Navbar.astro         # 固定顶栏、深浅色切换与移动端抽屉
│   ├── CustomCursor.astro   # 桌面端阻尼弹簧物理指针（springy-cursor 同款模型 & 大标题反色）
│   └── MusicPlayer.astro    # 右下角精简音频条（橙交差点）
├── pages/
│   ├── index.astro          # 主页（Masthead 仪器标题 / 简介 / 作品规格表 / 荣誉 / 索引）
│   ├── blog/index.astro     # 笔记归档与标签筛选
│   ├── blog/[...slug].astro # 文章详情页
│   └── 404.astro            # 404 页面
├── styles/
│   ├── tokens.css           # 炭黑 / 棉纸配色的 Design Tokens
│   └── global.css           # 瑞士留白边栏网格、Prose 与指针样式
└── utils/
    ├── blog.ts              # 日期格式化与阅读时长估算
    └── github.ts            # 构建期拉取 GitHub 仓库 Star 与最近更新时间
```

## 内容维护

- **更新作品、奖项或外链**：编辑 `src/data/site.ts`。
- **新增笔记**：在 `src/content/blog/` 下新建 `.md` 文件，包含 `title`、`description`、`pubDate` 与 `tags`。

## 命令

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 构建产物到 dist/
npm run preview  # 本地预览 dist/
```
