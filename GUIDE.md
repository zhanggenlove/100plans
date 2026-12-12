# 100Plans 网站运维指南

## 项目架构

```
src/
├── data/              # 数据源（产品、博客、政策）
│   ├── products.ts    # 所有产品数据
│   ├── blog.ts        # 博客目录和阅读顺序
│   ├── posts/         # 每篇文章的中英日三语正文
│   ├── policies/      # 各产品的隐私协议和服务条款
│   ├── policy-loader.ts   # 政策懒加载器
│   └── site-legal.ts  # 网站自身的隐私政策和使用条款
├── locales/           # 国际化文案 (en.ts, zh.ts, ja.ts)
├── types/             # TypeScript 类型定义
├── views/             # 页面组件
├── components/        # 复用组件
├── composables/       # 组合式函数
└── router/            # 路由配置
scripts/
├── fetch-appstore.ts  # 构建时拉取 App Store 数据
├── generate-og.ts     # 产品和三语文章的 OG 分享图
└── generate-route-pages.ts  # 为各语言的路由生成静态 HTML
```

## 部署流程

```
git push origin main
       │
       ├──> GitHub Actions 构建 → 推送 dist 到 zhanggenlove.github.io
       │                           → https://zhanggenlove.github.io/
       │
       └──> Vercel 自动构建部署
                                    → https://100plans.vercel.app/
```

**你只需要 `git push`，两个平台会自动构建和部署。**

构建过程会自动执行：
1. `prebuild`: 从 iTunes API 拉取 App Store 评分/版本/评论，生成 OG 图片
2. `build` 检查 TypeScript 类型，使用 Vite 打包，随后生成各路由的静态入口

## 视觉与交互

全站颜色、深色主题、内容宽度和动效缓动曲线在 `src/style.css` 中维护。字体随构建打包。首页的[插画生成记录](docs/studio-illustration.md)包含原始提示词和动效图层说明。

应用集、搜索和详情页的翻页顺序共用 `src/data/products.ts` 导出的 `products`。已发布应用中，`featured` 列出的项目排在最前，其余按源数据顺序排列。标为 `coming-soon` 的应用排在最后，且不会出现在随机推荐中。

### 节日主题

按访客当地时间，在节日所在周的周一零点开启，次周一零点恢复。网页跨夜打开或从后台返回时也会重新检查日期。浅色、深色和跟随系统的偏好独立保留。

| 主题 | 日期 | 本地预览 | 配乐 |
| --- | --- | --- | --- |
| 万圣节 | 10 月 31 日 | [打开万圣节主题](http://127.0.0.1:5173/zh?holiday=halloween) | 《午夜猫须》原创器乐曲 |
| 圣诞节 | 12 月 25 日 | [打开圣诞节主题](http://127.0.0.1:5173/zh?holiday=christmas) | 《铃儿响叮当》本站编曲，原曲由 James Lord Pierpont 于 1857 年发表 |
| 元旦 | 1 月 1 日 | [打开元旦主题](http://127.0.0.1:5173/zh?holiday=newyear) | 《友谊地久天长》苏格兰传统旋律，本站编曲 |
| 中国春节 | 农历正月初一 | [打开春节主题](http://127.0.0.1:5173/zh?holiday=spring) | 《醒狮迎春》原创器乐曲 |
| 六一儿童节 | 6 月 1 日 | [打开儿童节主题](http://127.0.0.1:5173/zh?holiday=children) | 《云朵游乐园》原创器乐曲 |
| 情人节 | 2 月 14 日 | [打开情人节主题](http://127.0.0.1:5173/zh?holiday=valentine) | 《寄往春天的信》原创圆舞曲 |
| 樱花祭 / 花见 | 3 月 27 日（さくらの日） | [打开樱花祭主题](http://127.0.0.1:5173/zh?holiday=hanami) | 《樱吹雪》取材于日本传统民谣《さくらさくら》，本站编曲 |

元旦周接在圣诞周之后。12 月打开元旦主题的首页会显示跨年倒计时，在访客当地零点换成祝福并播放闹钟动画。点击礼花筒可切换三款新年明信片，在浏览器内保存为 1440 × 1680 的 PNG。

春节以正月初一的公历日期确定所在周。为避免浏览器农历换算差异，`src/stores/springCalendar.ts` 收录了按[香港天文台公历与农历对照表](https://www.hko.gov.hk/en/gts/time/conversion.htm)核对的 2020 至 2049 年日期，其余年份使用浏览器的中国农历日历。节后预览会显示下一次春节的干支和生肖。首页红包随机展示四种祝福，只在点击「复制祝福」时写入剪贴板。

儿童节在所有语言版本中都按 6 月 1 日所在周启用。在首页点击飞机可让小猫加速，点击笑脸泡泡或「戳泡泡」进入贴纸铺。每轮六枚贴纸的位置随机，集齐后可以在浏览器里保存为 1920 × 1280 的透明 PNG。点击页脚的小火车可以看它绕场一周。

情人节与春节同周时，仅 2 月 14 日当天启用情人节主题。若这天恰逢正月初一，则仍显示春节，情人节可以从外观菜单手动开启。首页点击小猫邮差旁的信封进入「玫瑰邮局」，可以编辑称呼、正文和署名，盖上邮戳后保存为 1440 × 1644 的 PNG。文字只在当前页面内存中处理，离开首页或刷新后清空，无需填写邮箱。

日本各地的花期不同，网站以 3 月 27 日「さくらの日」所在周作为花见周。点击首页和伞下的小黑猫，和它一起尝花见团子。点击「做个御守」可选樱花纹、青海波、麻叶纹或七宝纹，搭配四种心愿，共有 16 种组合。系上绳结后可在浏览器里保存为 1200 × 1640 的透明 PNG。点击页脚的小船，可以看小白猫提灯泛舟、锦鲤跃出水面。

也可以从导航栏的外观菜单切换节日。手动选择在站内跳转时保留，重新加载不带预览参数的网址或跨过节日边界后恢复自动判断。星光、雪花、礼花筒、铜钱、泡泡、玫瑰和风按钮分别控制萤火虫、飘雪、彩纸、金箔、漂浮的泡泡、玫瑰花瓣和落樱。系统开启「减少动态效果」时会隐藏这些效果及按钮。

音符按钮单独控制配乐。首次点击才加载音频并循环播放，暂停后可从原处继续。站内跳转保留进度，切换或关闭节日主题时停止播放并释放音频。

- 日期判断在 `src/stores/season.ts`，运行 `node --import tsx --test tests/*.test.ts` 检查节日周的起止边界和情书自动换行。
- 插画和音轨入口在 `src/components/holiday/scenes.ts`，播放器逻辑在 `src/composables/useHolidayMusic.ts`。节日配色在 `src/` 下以节日标识命名的 CSS 文件中，如 `src/valentine.css`。

---

## 一、新增产品

### 步骤 1：准备 icon

将产品图标放到 `public/images/apps/` 目录：
- 格式：PNG 或 SVG
- 建议尺寸：512x512
- 命名：`your-app.png`（与 slug 保持一致）

### 步骤 2：在 `src/data/products.ts` 添加产品

在 `catalog` 数组中添加一个新对象。

```typescript
{
  id: 'your-app',
  slug: 'your-app',          // URL 中使用的标识，如 /en/app/your-app
  name: 'Your App',          // 显示名称
  subtitle: {
    en: 'English subtitle',
    zh: '中文副标题',
    ja: '日本語サブタイトル',
  },
  description: {
    en: 'English description...',
    zh: '中文描述...',
    ja: '日本語説明...',
  },
  icon: '/images/apps/your-app.png',
  platforms: ['iOS'],         // 可选: 'iOS' | 'iPadOS' | 'macOS' | 'Web'
  category: { en: 'Utilities', zh: '工具', ja: 'ユーティリティ' },
  status: 'released',         // 'released' 或 'coming-soon'
  appStoreUrl: 'https://apps.apple.com/...',   // 可选
  websiteUrl: 'https://...',                   // 可选，Web 产品用
  screenshots: [
    { url: 'https://...screenshot.jpg', type: 'iphone' },
    // type: 'iphone' | 'ipad' | 'mac' | 'web'
  ],
  features: [
    {
      icon: 'Zap',            // Lucide 图标名
      title: { en: '...', zh: '...', ja: '...' },
      description: { en: '...', zh: '...', ja: '...' },
    },
    // 添加 3-4 个功能
  ],
  pricing: {
    type: 'free',             // 'free' 或 'freemium'
    items: [                  // freemium 时填写内购项
      { name: { en: 'Premium', zh: '高级版', ja: 'プレミアム' }, price: '¥6.00' },
    ],
  },
  meta: {
    size: '10 MB',
    requirements: 'iOS 16.0+',
    languages: ['简体中文', 'English', '日本語'],
    rating: '—',
  },
},
```

> **注意**：`features` 中的 `icon` 使用 Lucide 图标名。如果用了新的图标，需要在 `src/components/product/FeatureSection.vue` 中添加对应的 import。

### 步骤 3：添加隐私协议和服务条款

1. 创建 `src/data/policies/your-app.ts`：

```typescript
import type { LocalizedString } from '@/types/product'

interface ProductPolicy {
  privacy: LocalizedString
  terms: LocalizedString
}

export const yourAppPolicy: ProductPolicy = {
  privacy: {
    en: `## Privacy Policy — Your App\n\n**Last updated: ...**\n\n...Markdown 内容...`,
    zh: `## 隐私协议 — Your App\n\n**最后更新：...**\n\n...Markdown 内容...`,
    ja: `## プライバシーポリシー — Your App\n\n**最終更新：...**\n\n...Markdown 内容...`,
  },
  terms: {
    en: `## Terms of Service — Your App\n\n...`,
    zh: `## 服务条款 — Your App\n\n...`,
    ja: `## 利用規約 — Your App\n\n...`,
  },
}
```

2. 在 `src/data/policies/index.ts` 添加导出：

```typescript
export { yourAppPolicy } from './your-app'
```

3. 在 `src/data/policy-loader.ts` 的 `loaders` 中注册：

```typescript
'your-app': async () => (await import('./policies/your-app')).yourAppPolicy,
```

### 步骤 4（如果是 App Store 产品）：注册到预构建脚本

编辑 `scripts/fetch-appstore.ts`，在 `APP_MAP` 和 `APP_NAMES` 中添加：

```typescript
const APP_MAP: Record<string, string> = {
  // ...已有的
  'your-app': '123456789',    // App Store ID
}

const APP_NAMES: Record<string, string> = {
  // ...已有的
  'your-app': 'Your App',
}
```

### 步骤 5（可选）：定制应用集插图

在 `src/components/home/CoverArt.vue` 的 `covers` 中配置底色、线条色和左右两幅线稿。未配置的产品会显示默认插图。分享图由 `scripts/generate-og.ts` 自动生成。

```typescript
'your-app': ['#f9e4d4', '#bb5c2f', 'pencil', 'notes'],
```

### 步骤 6（可选）：更新 Cmd+K 搜索

搜索功能会自动读取 `products` 数组，**无需额外配置**。

### 步骤 7：检查搜索结果与收录

在 `src/data/product-search.ts` 为产品写中、英、日三种语言的搜索标题和简介。标题包含产品名和一个主要用途，简介给出真实使用场景。预告产品上架时，同步更新 `status` 和三语文案。参考[选词与页面分工](docs/seo-keywords.md)。

运行 `npm run build`，构建会从公开路由生成 `dist/sitemap.xml`，检查正文、规范网址、语言版本和站内链接。旧名称、缺少正文的政策页和节日预览均不单独收录。添加政策后会自动加入对应的隐私与条款网址。

### 步骤 8：提交并发布

```bash
git add -A
git commit -m "feat: add Your App product page"
```

正式站按第八节发布。向 GitHub 的 main 分支推送会触发旧站工作流。

---

## 二、新增博客文章

在 `src/data/posts/` 新建一个 TypeScript 文件。每篇文章用一个稳定的英文 slug，三种语言共用。下面是最小示例。

```typescript
import type { BlogPost } from '../../types/blog'

export default {
  slug: 'my-new-post',
  date: '2026-12-12',
  tags: ['guide', 'ichigo-notes'],
  title: {
    en: 'My New Blog Post',
    zh: '我的新博客文章',
    ja: '新しいブログ記事',
  },
  excerpt: {
    en: 'A brief summary...',
    zh: '简要摘要...',
    ja: '概要...',
  },
  content: {
    en: 'Write your **Markdown** content here.',
    zh: '在这里写 **Markdown** 内容。',
    ja: 'ここに **Markdown** コンテンツを書きます。',
  },
} satisfies BlogPost
```

在 `src/data/blog.ts` 中导入新文章，放入 `blogPosts` 数组。数组决定列表、上一篇和下一篇的顺序。日期使用真实发布日期。

- 主题可选 `guide`、`practice`、`design`、`development` 和 `announcement`。后面按顺序填写关联产品的 slug。第一个产品提供封面图标。
- 页面会用 `title` 生成唯一的一级标题，正文小节从 `##` 开始。站内链接应使用对应语言的路径，例如 `/zh/app/ichigo-notes`。
- 截图单独成段，例如 `![搜索栏内输入 @todo](/images/screenshots/ichigo-notes/iphone-04.jpg "搜索待办并跳回原始笔记。")`。连续两张截图之间空一行即可并排显示，每种语言都要写替代文字和图注。
- 站内搜索自动收录标题、摘要和标签。`npm run build` 生成三语静态正文、结构化数据和 `public/og/blog/<语言>/<slug>.png`，并将博客网址加到 `dist/sitemap.xml`。标签含产品 slug 时，产品页与文章会互相链接。

---

## 三、更新产品信息

直接修改 `src/data/products.ts` 中对应产品的字段即可。常见场景：

| 场景 | 修改位置 |
|------|----------|
| 更新描述/副标题 | `description` / `subtitle` 字段 |
| 添加新功能 | `features` 数组中追加 |
| 更新截图 | `screenshots` 数组 |
| 修改价格 | `pricing.items` |
| 产品上架 | `status: 'released'`，添加 `appStoreUrl` |
| 更新技术信息 | `meta` 字段（大小、系统要求等） |

---

## 四、更新隐私协议/服务条款

- **产品级别**：编辑 `src/data/policies/<slug>.ts` 中的 Markdown 内容
- **网站级别**：编辑 `src/data/site-legal.ts`

内容使用 Markdown 格式，支持标题、列表、加粗、链接等。

---

## 五、更新国际化文案

编辑 `src/locales/` 下的三个文件，保持 key 一致：

- `en.ts` — 英文
- `zh.ts` — 中文
- `ja.ts` — 日文

只有 UI 文案（导航、按钮等）放在 locales 里。产品数据、博客内容的多语言直接写在各自的数据文件中。

---

## 六、新增 Lucide 图标

产品功能 (`features`) 使用 Lucide 图标。如果用了新图标：

1. 在 https://lucide.dev/icons 查找图标名
2. 编辑 `src/components/product/FeatureSection.vue`，添加 import：

```typescript
import { YourNewIcon } from 'lucide-vue-next'
```

并在文件中的 `iconMap` 或动态组件映射中注册。

---

## 七、本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（http://localhost:5173）
npm run dev

# 构建生产版本（含 prebuild 拉取数据 + 生成 OG 图）
npm run build

# 预览构建结果
npm run preview
```

---

## 八、部署相关

### 正式站 100plans.app

正式站在 Cloudflare Workers 的 `100plans` 项目。发布 `dist` 时使用 `drop-trailing-slash` 和 `404-page`，保留生成的 `404.html`，把 `_redirects` 作为静态资源的跳转规则。发布后检查 [sitemap.xml](https://100plans.app/sitemap.xml) 和 [robots.txt](https://100plans.app/robots.txt)。下面两个旧站的 Git 推送流程独立运行。

### GitHub Pages (zhanggenlove.github.io)

- 自动触发：每次 `git push origin main`
- 工作流文件：`.github/workflows/deploy.yml`
- 构建产物推送到 `zhanggenlove/zhanggenlove.github.io` 仓库的 `master` 分支
- 手动触发：GitHub 仓库 → Actions → "Build & Deploy to GitHub Pages" → Run workflow

### Vercel (100plans.vercel.app)

- 自动触发：每次 `git push origin main`
- 配置文件：`vercel.json`
- 管理面板：https://vercel.com/zhanggens-projects/100plans
- 支持预览部署：推送到非 main 分支会生成预览 URL

### 自定义域名

- **GitHub Pages**：在 `zhanggenlove.github.io` 仓库 Settings → Pages → Custom domain 设置
- **Vercel**：在 Vercel 项目 Settings → Domains 添加

---

## 九、检查清单（新增产品完整流程）

- [ ] `public/images/apps/<slug>.png` — 产品图标
- [ ] `src/data/products.ts` — 产品数据
- [ ] `src/data/policies/<slug>.ts` — 隐私协议和服务条款
- [ ] `src/data/policies/index.ts` — 导出新政策
- [ ] `src/data/policy-loader.ts` — 注册懒加载
- [ ] `scripts/fetch-appstore.ts` — App Store 产品注册 ID
- [ ] 核对应用集插图与构建生成的 `public/og/<slug>.png`
- [ ] `src/data/product-search.ts` — 产品标题、简介和发布状态
- [ ] `npm run build` — 生成静态页并验证站点地图与链接
- [ ] `src/components/product/FeatureSection.vue` — 新 Lucide 图标（如有）
- [ ] 将构建产物发布到正式站，检查产品网址与政策页
