import type { BlogPost } from '../../types/blog'

export default {
  slug: 'coin-focus-story',
  date: '2026-03-10',
  tags: ['development', 'coin-focus'],
  title: {
    en: 'Why I Built Coin Focus from Scratch',
    zh: '为什么我从零开始做了 Coin Focus',
    ja: 'Coin Focus を一から作った理由',
  },
  excerpt: {
    en: 'A finance app born from distrust of bloated dashboards and cloud-first ledgers—and why SwiftUI was the right bet for a privacy-first wallet.',
    zh: '源于对臃肿面板与「先上云」记账的不信任；以及为何用 SwiftUI 做隐私优先的钱包。',
    ja: '肥大化したダッシュボードとクラウド優先の家計簿への違和感から。プライバシー第一の財布にSwiftUIが合った理由。',
  },
  content: {
    en: `# Why I Built Coin Focus from Scratch

Personal finance apps often ask for trust they have not earned: sync everything, sign up for another account, accept another privacy policy written for lawyers. **Coin Focus** started from the opposite instinct—**your numbers stay with you**, period.

Existing solutions were not bad at charts. They were bad at *boundaries*. Too many features compete for attention; too many flows assume you want the cloud as the source of truth. I wanted something calmer: fast entry, clear balances, and a UI that does not feel like a spreadsheet cosplaying as a product.

Building **from scratch in SwiftUI** let us align interaction with that philosophy. Native performance, offline-first mental model, and system integrations without a wrapper tax. The trade-off is velocity: SwiftUI has sharp edges, and finance UIs demand precision. We invested time in accessibility, dynamic type, and predictable navigation because money is stressful enough without the app fighting you.

Coin Focus is not trying to be the most powerful ledger on earth. It tries to be the one you trust when you open it late at night to answer a simple question: *where did this month go?*

If that sounds like your bar, we built it with you in mind.`,

    zh: `# 为什么我从零开始做了 Coin Focus

很多个人理财应用还没赢得信任，就先要求你：全量同步、再注册一个账号、再同意一份给律师写的隐私政策。**Coin Focus** 的起点相反——**数字尽量留在你这边**。

市面上的产品不是不会做图表，而是不擅长**边界感**。功能互相抢注意力，流程默认「云端即真理」。我想要更安静的东西：录入快、余额清楚、界面不像披着产品外衣的电子表格。

用 **SwiftUI 从零实现**，是为了让交互与这种哲学一致：原生性能、离线优先的心智模型、以及不必为套壳付税的系统整合。代价是节奏：SwiftUI 仍有锋利之处，而财务界面要求精确。我们在无障碍、动态字体与可预测的导航上花了时间——管钱已经够焦虑了，应用不该再添乱。

Coin Focus 不想成为地球上功能最全的账本。它只想成为你在深夜打开、想弄清「这个月钱去哪了」时，**愿意相信**的那一个。

若这正是你的标准，我们便是为你而做。`,

    ja: `# Coin Focus を一から作った理由

個人向け家計アプリは、まだ信頼を積み上げていないのに、同期やアカウント、長いプライバシーポリシーを求めがちです。**Coin Focus** の出発点は逆で、**数字はできるだけ手元に**という考え方です。

既存のソリューションはグラフが下手というより、*境界*が曖昧でした。機能が視線を奪い合い、クラウドを正とする前提のフローが多い。もっと静かなものが欲しかった：入力が速く、残高が明瞭で、スプレッドシートのコスプレのようなUIではないもの。

**SwiftUIで一から**作ることで、その哲学に沿った体験を狙いました。ネイティブの性能、オフライン優先の考え方、ラッパー代なしのシステム連携。代償は速度です。SwiftUIには難所があり、お金のUIは精度を要します。アクセシビリティ、ダイナミックタイプ、予測できるナビに時間をかけました。お金の不安はもう十分なのに、アプリが邪魔してはいけません。

Coin Focus は地球上で最強の台帳を目指していません。夜遅く開いて「今月どこに消えた？」と聞くとき、**信じられる**存在でありたい、という話です。

それがあなたの基準なら、そのために作りました。`,
  },
} satisfies BlogPost
