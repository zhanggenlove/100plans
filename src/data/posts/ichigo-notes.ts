import type { BlogPost } from '../../types/blog'

export default {
  slug: 'ichigo-notes-markdown-meeting-notes',
  date: '2026-12-12',
  tags: ['practice', 'ichigo-notes'],
  title: {
    zh: '为什么只印 80 份？给会议笔记留一句理由',
    en: 'Why 80 copies? A better way to write meeting notes',
    ja: 'なぜ80部に決めた？ 会議メモに残したい一行',
  },
  excerpt: {
    zh: '用一场小型展览的印刷决定，试试一期一记里的 Markdown 待办、双链和智能搜索。下次人数变了，打开笔记就能重新算一遍。',
    en: 'Use Markdown checkboxes, backlinks and smart search in Ichigo Notes to keep a print order, the reasoning behind it and the next step together.',
    ja: '小さな展示会の印刷発注を例に、Ichigo Notes の Markdown、バックリンク、スマート検索で、決めた理由と次の作業を一緒に残す方法を紹介します。',
  },
  content: {
    zh: `周五散会，笔记上写着「导览册印 80 份」。周一早上，报名人数从 64 涨到了 73。现在要改印量吗？

只看 80 这个数字，很难判断当时是怎么定的。可能是预算只够印 80 份，也可能是特意给临时到场的人留出了十几份。两种情况都说得通，周一该做的事却完全不同。

## 给决定补上一行算式

假设这次展览给现场观众预留了 12 份，另有 4 份要放在展桌上。用 [一期一记（Ichigo Notes）](/zh/app/ichigo-notes) 记下这次讨论时，可以把决定压缩到三行。

> **展览导览册 · 首印 80 份**
>
> 64 人已报名，每人一份。现场预留 12 份，展桌留样 4 份。
>
> 如果付印前报名人数增加，按最新人数重算。

最后一句尤其有用。它说明什么变化会让这个决定失效。到了周一，保留原来的两项预留，新的印量就是 73 + 12 + 4 = 89 份。

## 把要做的事写在算式下面

在下一行输入 \`- [ ]\`，接着写「周一中午核对报名表，把最终印量和 PDF 发给印厂」。一期一记会把 Markdown 渲染成可以勾选的待办。以后搜索 \`@todo\` 时，就能从含有待办的笔记回到这道算式。

![一期一记的 Markdown 清单里有已勾选和未勾选的项目，旁边显示优先级](/images/screenshots/ichigo-notes/iphone-02.jpg "复选框记完成情况，旁边的标记可以另记优先级。")

![一期一记在搜索栏输入 @todo 后列出多篇带有进度的笔记](/images/screenshots/ichigo-notes/iphone-04.jpg "搜索 @todo，回到写下任务的那篇笔记。")

给这篇笔记加上 \`#展览/印刷\`，就能把它和海报、邀请函的记录放在一起。如果已有一篇《展览预算》，还可以在算式下写 \`[[展览预算]]\`。月底核账，从预算页的反向链接就能找到这次改量的来由。

## 给原来的数字留个位置

付印后，把待办勾掉，再补一句「周一确认 73 人，已下单 89 份」。保留周五的 80 份。两笔记录放在一起，月底看到发票，差出的 9 份就有了解释。

下次散会前，挑一个你们刚定下来的数字，问一句「到时候，什么情况会让我们改主意？」答案往往就是最值得写下来的那一行。`,

    en: `Friday’s meeting notes say “Print 80 exhibition guides.” By Monday morning, registrations have climbed from 64 to 73. Should you change the order?

Eighty could be the most the budget allows. It could also include a generous allowance for people who turn up at the door. Both explanations fit Friday’s note. On Monday they give you very different jobs.

## Leave the arithmetic on the page

Suppose the team wants twelve guides for walk-ins and four display copies. A useful entry in [Ichigo Notes](/en/app/ichigo-notes) could fit in three lines.

> **Exhibition guide · First run of 80**
>
> One for each of 64 registered guests, 12 for walk-ins and 4 for the display tables.
>
> Recalculate if registrations change before the file goes to print.

That last sentence tells the next reader when to revisit the decision. On Monday you can hold the two allowances steady and do the sum again. With 73 guests, 12 walk-ins and 4 display copies, the new order comes to 89.

## Put the task just below the sum

Type \`- [ ]\` followed by “Check registrations at noon on Monday and send the printer the final quantity and PDF.” Ichigo Notes turns the Markdown into a working checkbox. Searching for \`@todo\` later brings up notes with tasks, so the calculation is there when you need it.

![A checklist in Ichigo Notes with completed and open items and colored priority labels](/images/screenshots/ichigo-notes/iphone-02.jpg "A checkbox tracks completion. The chip beside it can carry the priority.")

![The Ichigo Notes search field contains @todo above a list of notes with progress indicators](/images/screenshots/ichigo-notes/iphone-04.jpg "Search for @todo to return to the note where the task began.")

Add \`#exhibition/print\` if you want to find the guide alongside the poster and invitation notes. If you already have a note called Exhibition budget, type \`[[Exhibition budget]]\` under the calculation. When you’re reconciling costs, the backlink from the budget leads you back to the print decision.

## Keep Friday’s number

Once the printer has the file, tick the box and add “Monday, 73 confirmed. Ordered 89.” Leave the original 80 in place. The two entries explain exactly why the invoice has nine more copies than the first estimate.

Before your next meeting ends, pick one number people agreed on and ask what would make them change it. The answer is often the most useful line in the room.`,

    ja: `金曜の会議で「展示のガイドは80部印刷」とメモした。月曜の朝、来場の申し込みが64人から73人に増えている。印刷部数も増やしたほうがいいだろうか。

予算の上限が80部だったのかもしれない。当日参加の人を見込んで、少し多めに頼むことにしたのかもしれない。金曜のメモだけでは、月曜に何をすればいいか決められない。

## 計算の内訳を一行添える

今回は当日参加の人に12部、展示台の見本に4部を確保することになったとしよう。[Ichigo Notes](/ja/app/ichigo-notes) に残すなら、こんな三行で足りる。

> **展示ガイド・初回印刷は80部**
>
> 予約済みの64人に1部ずつ。当日参加用に12部、展示台に4部。
>
> 入稿前に予約人数が変わったら、部数を計算し直す。

最後の一行があると、いつ判断を見直せばいいかがわかる。月曜の朝は当日分と見本の数をそのままにして、73＋12＋4で89部と計算できる。

## 計算のすぐ下に作業を書く

次の行に \`- [ ]\` と入力し、「月曜の正午に予約表を確認して、最終部数と PDF を印刷所に送る」と続ける。Ichigo Notes では Markdown がその場でチェックボックスに変わる。あとで \`@todo\` と検索すると、やることを書いたメモが見つかる。開けば、すぐ上に計算の内訳もある。

![Ichigo Notes のチェックリスト。完了した項目と未完了の項目に優先度のラベルが付いている](/images/screenshots/ichigo-notes/iphone-02.jpg "完了したらチェックを入れる。優先度は横のチップに残せる。")

![Ichigo Notes の検索欄に @todo が入り、進捗が付いたメモが並ぶ画面](/images/screenshots/ichigo-notes/iphone-04.jpg "@todo で、作業を書き込んだメモに戻れる。")

ポスターや招待状のメモとまとめて見たいなら、\`#展示/印刷\` を付けておく。すでに「展示予算」というメモがあれば、計算の下に \`[[展示予算]]\` と書いておこう。精算のときは予算のメモにあるバックリンクから、部数を決めた経緯をたどれる。

## 金曜の80部も残しておく

入稿したらチェックを入れ、「月曜、予約73人で確定。89部発注」と書き足す。金曜の80部もそのままにしておく。月末に請求書を見たとき、見積もりより9部多い理由が二つの記録から読み取れる。

次の会議が終わる前に、決まった数字を一つ選んで「何が変わったら、この数字を見直す？」と聞いてみよう。その答えが、あとでいちばん役に立つ一行かもしれない。`,
  },
} satisfies BlogPost
