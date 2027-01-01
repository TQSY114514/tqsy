# TQSY's Space

个人主页与轻量 Markdown 笔记站。纯 Astro 5 静态构建 + 原生 CSS/JS，无多余前端运行时，部署于 Cloudflare Pages。

## 目录结构

```text
public/
├── avatar.jpg               # 个人头像（非 MIT 素材，见版权说明）
├── cover.jpg                # 音乐封面（非 MIT 素材，见版权说明）
├── og-image.png             # 社交分享卡片图（1200×630）
├── THIRD-PARTY-NOTICES.txt  # 随站分发的字体版权声明与 SIL OFL 1.1 全文
└── projects/                # 主推作品双主题展示图（WebP）
src/
├── content.config.ts        # Astro 5 Content Layer 集合定义（blog）
├── content/blog/            # Markdown 笔记（如 colophon.md）
├── data/
│   ├── icons.ts             # SVG Symbol 图标字典
│   └── site.ts              # 个人资料、作品、外链与音频配置
├── layouts/
│   └── BaseLayout.astro     # 全局基础布局、ClientRouter、主题初始化与 SVG 精灵
├── components/
│   ├── Navbar.astro         # 固定顶栏、⌘K 入口、圆形扩散深浅色切换与移动端抽屉
│   ├── DotMatrixHero.astro  # 60fps 原生 Canvas 3D 点阵雕塑（Sphere / Wave / Ring）
│   ├── CommandPalette.astro # 光学毛玻璃快捷命令面板（⌘K / Ctrl+K）
│   ├── CustomCursor.astro   # 桌面端阻尼弹簧跟随圆点（springy-cursor 同款物理模型）
│   └── MusicPlayer.astro    # 分屏毛玻璃音频播放器（Dots / Lines / Glow，跨页不断歌）
├── pages/
│   ├── index.astro          # 主页（首屏 / 简介 / 作品展示与筛选 / 索引与联系）
│   ├── blog/index.astro     # 笔记归档与标签筛选
│   ├── blog/[...slug].astro # 文章详情页（含顶部阅读进度线）
│   └── 404.astro            # 404 页面
├── styles/
│   ├── tokens.css           # 深炭墨 / 暖纸配色与光学材质 Design Tokens
│   └── global.css           # 留白边栏网格、Prose 与交互基础样式
└── utils/
    ├── blog.ts              # 日期格式化与阅读时长估算
    └── github.ts            # 构建期拉取 GitHub 仓库 Star 与最近更新时间
```

## 内容维护

- **更新作品或外链**：编辑 `src/data/site.ts`。
- **新增笔记**：在 `src/content/blog/` 下新建 `.md` 文件，包含 `title`、`description`、`pubDate` 与 `tags`。

## 命令

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 构建产物到 dist/
npm run preview  # 本地预览 dist/
```

## 致谢

- **框架与脚手架**：[Astro 5](https://astro.build/)、[`astro-micro`](https://github.com/trevortylerlee/astro-micro)（MIT License，部分原样文件保留，详见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)）。
- **开源字体**：通过 [Fontsource](https://fontsource.org/) 自托管以下字体（均为 SIL Open Font License 1.1）：
  - `Instrument Serif`（英文展示标题）
  - `Noto Serif SC`（中文衬线标题）
  - `Inter`（正文与界面无衬线）
  - `IBM Plex Mono`（技术参数、日期与快捷键等宽字体）
- **交互物理模型**：页面内的跟随圆点与首屏 3D 点阵涟漪模型源自自身仓库 [`springy-cursor`](https://github.com/TQSY114514/springy-cursor)。
- **设计工程参考**：光学材质、微交互与细节打磨参考了开源社区的设计工程实践（如 `jakubkrehel/skills`、`awesome-design-md` 等思路），全部以原生 Canvas / CSS 重新实现。

## 许可与版权说明

- **源代码**：除下方单独列出的第三方模板与非开源素材外，本项目源代码采用 [MIT License](./LICENSE)。
- **音乐与视觉素材（不适用 MIT 许可）**：
  - 背景音乐：**《橙交差点》** — `marasy feat. 初音ミク`（收录于专辑《空想メモライズ》）
  - 专辑封面：`public/cover.jpg`
  - 个人头像：`public/avatar.jpg`

上述音乐、封面及头像的版权均归原作者与相关权利方所有，本站仅作个人非商业展示与欣赏用途，不纳入本仓库 MIT 授权范围。如有版权问题，请通过站点邮箱联系（`tqishengyan@gmail.com`），收到后将尽快移除。完整声明见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。
