import type { PlatformIconId } from "./icons";

export interface FactRow {
  label: string;
  value: string;
}

export type ProjectCategory = "ai" | "plugin" | "creative";

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  specCode: string;
  index: string;
  name: string;
  repoSlug: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  stars?: number;
  summary: string;
  specs: ProjectSpec[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface HonorItem {
  id: string;
  period: string;
  event: string;
  award: string;
  note?: string;
}

export interface NavLinkItem {
  name: string;
  url: string;
  icon: PlatformIconId;
}

export interface NavGroup {
  category: string;
  items: NavLinkItem[];
}

export interface EmailItem {
  user: string;
  host: string;
  label: string;
}

export const siteConfig = {
  title: "TQSY's Space",
  handle: "TQSY",
  altNames: ["天气圣盐", "Weather Holy Salt", "tqishengyan"],
  siteUrl: "https://tqsy.pages.dev",
  repoUrl: "https://github.com/TQSY114514/tqsy",
  avatar: "https://files.catbox.moe/vui2ub.jpg",
  description:
    "AI 工具重度用户；缺什么，就自己造。初三学生，写本地优先桌面工具、插件与程序化代码 PV；写代码之外，弹钢琴。",
  mastheadLeft: "TQSY-114514 · REV.2026",
  mastheadRight: "天气圣盐 / WEATHER HOLY SALT",
  heroLead: "AI 工具重度用户；缺什么，就自己造。",
  heroBio: "初三学生。写本地优先的桌面工具、插件与程序化代码 PV；写代码之外，弹钢琴。",
  keywords:
    "TQSY, Weather Holy Salt, tqishengyan, 天气圣盐, 个人主页, Aether, dsh-ui-appearance, 初音未来",
} as const;

export const aboutFacts: FactRow[] = [
  { label: "方向", value: "本地优先 AI 工作台、宿主扩展插件、程序化代码 PV" },
  { label: "技术栈", value: "TypeScript · React · Electron · Python · SQLite · Canvas" },
  { label: "平时", value: "钢琴 · 初音未来 · 明日方舟 / 终末地 · ACG" },
  { label: "原则", value: "做减法 · 数据本地化 · 不造无需求的工具" },
];

export const projects: ProjectItem[] = [
  {
    id: "dsh-ui-appearance",
    specCode: "MOD-01",
    index: "01",
    name: "dsh-ui-appearance",
    repoSlug: "TQSY114514/dsh-ui-appearance",
    category: "plugin",
    categoryLabel: "插件",
    featured: true,
    stars: 36,
    summary:
      "DeepSeek Harness 官方扩展点外观插件。浅/深色各存一套 6 色调色盘，支持图片与视频三层背景、独立毛玻璃与 JSON 配色分享，卸载即自动还原。",
    specs: [
      { label: "TARGET", value: "DeepSeek Harness" },
      { label: "PALETTE", value: "2 × 6 色调色盘" },
    ],
    stack: ["TypeScript", "React", "Plugin API"],
    repoUrl: "https://github.com/TQSY114514/dsh-ui-appearance",
    demoUrl: "https://www.npmjs.com/package/dsh-ui-appearance",
    demoLabel: "npm",
  },
  {
    id: "aether",
    specCode: "MOD-02",
    index: "02",
    name: "Aether",
    repoSlug: "TQSY114514/Aether",
    category: "ai",
    categoryLabel: "AI 工具",
    featured: true,
    stars: 6,
    summary:
      "桌面端本地优先 AI 工程工作台。Arena 2.0 多模型并发盲评与本地 ELO、Plan/Act 二元门禁配写前快照回滚、CodeMirror 6 与 LSP 语义雷达，零外部遥测。",
    specs: [
      { label: "ARCH", value: "Electron + SQLite" },
      { label: "TELEMETRY", value: "0 (Local-first)" },
    ],
    stack: ["Electron", "React", "TypeScript", "MCP"],
    repoUrl: "https://github.com/TQSY114514/Aether",
    demoUrl: "https://github.com/TQSY114514/Aether/releases/latest",
    demoLabel: "Releases",
  },
  {
    id: "nao-patchwork-staccato-pv",
    specCode: "MOD-03",
    index: "03",
    name: "nao-patchwork-staccato-pv",
    repoSlug: "TQSY114514/nao-patchwork-staccato-pv",
    category: "creative",
    categoryLabel: "创意编码",
    featured: false,
    summary:
      "Remotion 4 + React 19 编写的 1080p 60fps 叙事歌词 PV 引擎，纯代码驱动 3D 舞台、缝合转场与矢量动态图形。",
    specs: [
      { label: "FRAMES", value: "14,802 @ 60fps" },
      { label: "ENGINE", value: "Remotion 4 / React 19" },
    ],
    stack: ["Remotion 4", "React 19", "TypeScript", "FFmpeg"],
    repoUrl: "https://github.com/TQSY114514/nao-patchwork-staccato-pv",
    demoUrl: "https://www.bilibili.com/video/BV1bgywzJER1/",
    demoLabel: "B站成片",
  },
  {
    id: "world-execute-me-mv",
    specCode: "MOD-04",
    index: "04",
    name: "world-execute-me-mv",
    repoSlug: "TQSY114514/world-execute-me-mv",
    category: "creative",
    categoryLabel: "创意编码",
    featured: false,
    summary:
      "HTML5 Canvas 全代码绘制的 3:32 《world.execute(me);》MV。零外部视频与图片贴图，每帧皆为歌曲时间的纯函数。",
    specs: [
      { label: "SIZE", value: "~425 KB 单文件" },
      { label: "DURATION", value: "03:32 · 纯 Canvas" },
    ],
    stack: ["HTML5 Canvas", "JavaScript"],
    repoUrl: "https://github.com/TQSY114514/world-execute-me-mv",
  },
  {
    id: "springy-cursor",
    specCode: "MOD-05",
    index: "05",
    name: "springy-cursor",
    repoSlug: "TQSY114514/springy-cursor",
    category: "plugin",
    categoryLabel: "插件",
    featured: false,
    summary: "把 Neovide 风格的物理弹簧光标拖尾搬进 VS Code，本页光标即采用同款阻尼弹簧模型。",
    specs: [
      { label: "HOST", value: "VS Code Extension" },
      { label: "MODEL", value: "Damped Spring" },
    ],
    stack: ["VS Code Extension", "JavaScript"],
    repoUrl: "https://github.com/TQSY114514/springy-cursor",
  },
  {
    id: "baidu-search-plugin",
    specCode: "MOD-06",
    index: "06",
    name: "baidu-search-plugin",
    repoSlug: "TQSY114514/baidu-search-plugin",
    category: "ai",
    categoryLabel: "AI 工具",
    featured: false,
    summary: "OpenClaw web_search 的百度千帆 v2/ai_search Provider，输出结构化中文检索结果。",
    specs: [
      { label: "HOST", value: "OpenClaw" },
      { label: "PROVIDER", value: "千帆 v2 / ai_search" },
    ],
    stack: ["OpenClaw", "JavaScript", "Search API"],
    repoUrl: "https://github.com/TQSY114514/baidu-search-plugin",
  },
];

// 如需新增 CSP-J / GESP 等奖项，按以下格式追加即可：
// {
//   id: "csp-j-2025",
//   period: "2025",
//   event: "CCF CSP-J 非专业级软件能力认证",
//   award: "入门级 · ...",
// }
export const honors: HonorItem[] = [
  {
    id: "lanqiao-15",
    period: "2024.08",
    event: "第十五届蓝桥杯全国软件和信息技术专业人才大赛青少年省赛",
    award: "Python 中级创意编程组 · 优秀奖",
  },
  {
    id: "ycl-python-7",
    period: "2024.04",
    event: "YCL 青少年人工智能编程水平测试",
    award: "Python 七级",
    note: "2022 四级 → 2023 六级 → 2024 七级",
  },
  {
    id: "noc-2024",
    period: "2023–2024",
    event: "NOC 全国中小学信息技术创新与实践大赛",
    award: "AI 创新编程 · 复赛二等奖",
  },
  {
    id: "noc-2023",
    period: "2022–2023",
    event: "NOC 全国中小学信息技术创新与实践大赛",
    award: "创新思维编程 · 复赛三等奖",
  },
];

export const honorsNote = "另有 CSP-J、GESP 等市级及以上获奖记录，后续陆续补全。";

export const navGroups: NavGroup[] = [
  {
    category: "01 / CODE & DEV",
    items: [
      { name: "GitHub", url: "https://github.com/TQSY114514", icon: "github" },
      { name: "Juejin", url: "https://juejin.cn/user/322599780621963", icon: "juejin" },
      { name: "NodeSeek", url: "https://www.nodeseek.com/space/69761#/general", icon: "nodeseek" },
      { name: "Luogu", url: "https://luogu.com.cn/user/1849345", icon: "luogu" },
    ],
  },
  {
    category: "02 / GAMING",
    items: [
      { name: "Steam", url: "https://steamcommunity.com/profiles/76561199885694539/", icon: "steam" },
      { name: "Epic Games", url: "https://store.epicgames.com/u/534df435083b40dbb61f5d929ed60353", icon: "epic" },
      { name: "Xbox", url: "https://www.xbox.com/en-SG/play/user/TQSY9851", icon: "xbox" },
    ],
  },
  {
    category: "03 / MEDIA & ACG",
    items: [
      { name: "Bilibili", url: "https://space.bilibili.com/1180124107", icon: "bilibili" },
      { name: "Bangumi", url: "https://bangumi.tv/user/tqsy114514", icon: "bangumi" },
      { name: "Zhihu", url: "https://www.zhihu.com/people/3gldbm", icon: "zhihu" },
      { name: "X (Twitter)", url: "https://x.com/TQSY114514", icon: "x" },
    ],
  },
];

export const emails: EmailItem[] = [
  { user: "tqishengyan", host: "gmail.com", label: "Gmail" },
  { user: "3635316905", host: "qq.com", label: "QQ" },
  { user: "tianqishengyan_zhj", host: "163.com", label: "163" },
  { user: "tianqishengyan_zhj", host: "outlook.com", label: "Outlook" },
];

export const musicTrack = {
  title: "橙交差点",
  artist: "初音ミク",
  album: "Miku Symphony",
  cover: "https://files.catbox.moe/vui2ub.jpg",
  src: "https://videotourl.com/audio/1775904309738-ed28bd2b-7261-4bb9-8cab-1ed6c1b5b0c9.mp3",
} as const;
