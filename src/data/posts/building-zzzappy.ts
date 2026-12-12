import type { BlogPost } from '../../types/blog'

export default {
  slug: 'building-zzzappy',
  date: '2026-03-15',
  updated: '2026-12-12',
  tags: ['development', 'zzzappy'],
  title: {
    en: 'Building Zzzappy: Protecting Developer Health',
    zh: '打造 Zzzappy：守护开发者的健康',
    ja: 'Zzzappy を作る：開発者の健康を守る',
  },
  excerpt: {
    en: 'Why we built reminders around the 20-20-20 rule, how we approached RSI prevention, and the trade-offs behind a calm, native Mac experience.',
    zh: '围绕 20-20-20 法则做提醒、RSI 预防的思路，以及在原生 Mac 体验上的取舍。',
    ja: '20-20-20ルール、RSI予防、落ち着いたネイティブMac体験のトレードオフについて。',
  },
  content: {
    en: `# Building Zzzappy: Protecting Developer Health

If you write code for a living, your wrists and eyes pay a quiet tax every day. **Zzzappy** exists because we wanted that tax to be smaller—without turning your workflow into a nagging mess.

The **20-20-20 rule** is a simple ophthalmologist-backed habit: every twenty minutes, look at something twenty feet away for twenty seconds. It sounds trivial until you realize how rarely we actually do it during deep work. Zzzappy makes the cue gentle: unobtrusive reminders that respect focus time, with snooze when you are in the zone but should not forget your eyes entirely.

**RSI prevention** is the other half of the story. Break reminders are not just about guilt; they are about varying posture and micro-movements before pain becomes chronic. We optimized for low friction: quick actions from the menu bar, sensible defaults, and no analytics calling home.

Technically, we leaned on **native macOS patterns**—menu bar apps should feel like part of the system, not a web view in disguise. That meant careful attention to energy use, startup time, and accessibility. The hardest part was balancing "helpful" versus "annoying": too few reminders and people ignore the app; too many and they uninstall.

![Zzzappy Smart Pause preferences for calls, video playback, calendar events and games on Mac](/images/screenshots/zzzappy/en/04_smart_pause.png "Smart Pause lets you choose which activities should put reminders on hold.")

Zzzappy is a living project. If you rely on your hands and eyes to build things, we built it for you.`,

    zh: `# 打造 Zzzappy：守护开发者的健康

如果你靠写代码谋生，手腕和眼睛每天都在默默付「健康税」。**Zzzappy** 的存在，就是想让这笔税小一点——同时又不把你的工作流变成无休止的打扰。

**20-20-20 法则** 很简单：每 20 分钟，看向约 6 米外 20 秒。听起来容易，真正专注时却很难做到。Zzzappy 用温和的提示把这件事拉回日常：不打断心流太久，也支持延后，让你在「别吵我」和「别忘眼睛」之间找到平衡。

**RSI（重复性劳损）预防** 是另一半叙事。休息提醒不是为了制造愧疚，而是在疼痛变成慢性之前，提醒你换姿势、做微小活动。我们尽量降低摩擦：菜单栏里快速操作、合理的默认设置、以及不把分析数据发往云端。

在实现上，我们坚持 **原生 macOS 体验**——菜单栏应用应该像系统的一部分，而不是套壳网页。这意味着关注能耗、启动速度与可访问性。最难的是把握「有用」与「烦人」的边界：提醒太少会被忽略，太多又会被卸载。

![Mac 版 Zzzappy 的智能暂停设置，包含会议、视频、日历和游戏等选项](/images/screenshots/zzzappy/zh/04_smart_pause.png "开会时先让计时器停一停。哪些场景需要安静，可以自己选。")

Zzzappy 会持续迭代。如果你也靠双手和眼睛创造东西，它就是为你而写的。`,

    ja: `# Zzzappy を作る：開発者の健康を守る

コードを書いて生計を立てているなら、手首と目は静かにコストを払い続けます。**Zzzappy** は、その負担を少しでも軽くしたい——しかしワークフローをしつこいノイズにしないためにあります。

**20-20-20ルール** は眼科でも推奨される習慣で、20分ごとに約6メートル先を20秒見る、というシンプルなものです。集中していると実行は難しい。Zzzappy は穏やかな合図にこだわり、フォーカスを尊重しつつ、スヌーズで「今は無理」を許容します。

**RSI予防** もう半分の物語です。休憩は罪悪感のためではなく、痛みが慢性化する前に姿勢と微動を変えるため。メニューバーからの素早い操作、妥当なデフォルト、そしてアナリティクスを送り返さない設計を優先しました。

技術的には **ネイティブなmacOSの作法** に寄せました。メニューバーアプリはシステムの一部のように感じられるべきで、Webビューの偽物ではあってはならない。省エネ、起動時間、アクセシビリティに気を配りました。最も難しかったのは「役に立つ」と「うるさい」の境界でした。

![Mac 版 Zzzappy で会議や動画、カレンダーの予定ごとにリマインダーを一時停止する設定画面](/images/screenshots/zzzappy/ja/04_smart_pause.png "会議や動画の再生中など、通知を休ませたい場面を自分で選べる。")

Zzzappy は育つプロジェクトです。手と目でものを作る人のために、作っています。`,
  },
} satisfies BlogPost
