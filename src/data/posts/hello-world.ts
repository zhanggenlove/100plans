import type { BlogPost } from '../../types/blog'

export default {
  slug: 'hello-world',
  date: '2026-03-20',
  updated: '2026-12-12',
  tags: ['announcement'],
  title: {
    en: 'Hello World — 100Plans is Here',
    zh: 'Hello World — 100Plans 来了',
    ja: 'Hello World — 100Plans が始動します',
  },
  excerpt: {
    en: 'A look back at the launch of 100Plans, our first eight apps and why we chose to build small, focused tools.',
    zh: '100Plans 上线时有八款应用。回到最初，聊聊为什么想做这些只专心解决一个问题的小工具。',
    ja: '公開当初の100Plansには8本のアプリがありました。小さな道具を作り始めたきっかけを振り返ります。',
  },
  content: {
    en: `# Hello World — 100Plans is Here

Welcome to **100Plans**, a small independent studio building software that respects your time, your eyes, and your privacy. This site is our home on the web: a place to share what we ship, why we build it, and what we learn along the way.

Our mission is simple: **craft focused apps** that solve everyday problems without turning you into the product. We care about thoughtful defaults, native-feeling interfaces, and long-term maintainability over growth hacks.

Today the lineup spans **eight apps** across Mac, iOS, and the web—from tools that protect your health at the desk, to finance helpers that keep data on your device, to creative utilities that make your desktop feel alive. Each project starts from a real frustration we have felt ourselves, then grows through feedback from people who use the software every day.

100Plans is not chasing infinite scale. We are here to ship useful things, tell honest stories, and iterate in public when it helps. If that resonates, bookmark this blog: we will post announcements, deep dives, and lessons from the road.

Thank you for stopping by. The best is yet to come.`,

    zh: `# Hello World — 100Plans 来了

欢迎来到 **100Plans**：一个独立小团队，做尊重你时间、眼睛与隐私的软件。这个网站是我们在网上的家——分享我们发布什么、为什么做，以及一路走来的体会。

我们的目标很朴素：**做专注好用的应用**，解决日常问题，而不是把你当成产品去变现。我们更在意合理的默认设置、原生的交互质感，以及可持续的维护，而不是短期增长套路。

目前我们已有 **八款应用**，覆盖 Mac、iOS 与 Web——从保护久坐与视力的桌面健康工具，到把数据留在本地的理财助手，再到让桌面更有生命力的创意工具。每个项目都始于我们自己遇到的真实痛点，再在使用者的反馈里慢慢长大。

100Plans 不追求无限扩张。我们只想把有用的东西做出来，讲真实的故事，并在对大家有帮助时公开迭代过程。

若你也有同感，欢迎收藏这个博客：这里会有公告、技术向长文与路上的教训。

感谢你的到访。更好的还在后面。`,

    ja: `# Hello World — 100Plans が始動します

**100Plans** へようこそ。時間・目・プライバシーを大切にするソフトを作る、小さなインディースタジオです。このサイトは私たちのウェブ上の拠点であり、リリースするもの、作る理由、そして学びを共有する場所です。

ミッションはシンプルです。**目的に絞ったアプリ**を届け、ユーザーを「商品」にしない。思いやりのあるデフォルト、ネイティブに近い体験、そして短期的な伸びより長く続く保守性を重視します。

現在のラインアップは **8本のアプリ** で、Mac・iOS・Webにまたがります。デスクでの健康を守るツールから、データを端末に置いたままの家計支援、デスクトップを彩るクリエイティブ系まで。どのプロジェクトも、まず自分たちの不満から始まり、毎日使う人たちのフィードバックで育っていきます。

100Plans は無限スケールを追いません。役に立つものを届け、正直なストーリーを語り、役に立つなら公開で改善します。

共感してくれたら、このブログをブックマークしてください。お知らせ、深掘り記事、道のりでの学びを書いていきます。

訪れてくれてありがとうございます。これからが本番です。`,
  },
} satisfies BlogPost
