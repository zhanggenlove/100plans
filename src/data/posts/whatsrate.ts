import type { BlogPost } from '../../types/blog'

export default {
  slug: 'whatsrate-travel-budget-card-charges',
  date: '2026-12-12',
  tags: ['practice', 'whatsrate', 'coin-focus'],
  title: {
    zh: '价签上写着 50 欧元，旅行账本该记多少？',
    en: 'From a €50 price tag to the final charge on your card',
    ja: '値札は50ユーロ。旅の家計簿には何円と書く？',
  },
  excerpt: {
    zh: '用 WhatsRate 折算里斯本一家小店的价签，再用 Coin Focus 核对旅行预算。算清汇率差、单列手续费和最终入账金额，避免同一笔购物记两次。',
    en: 'Use WhatsRate to estimate a souvenir’s price, then reconcile it in Coin Focus. A worked example separates exchange rate differences from card fees.',
    ja: 'リスボンでのお土産選びを例に、WhatsRate での概算から Coin Focus での家計簿の見直しまで。換算レートの差とカードの手数料を分けて計算します。',
  },
  content: {
    zh: `在里斯本的小店里，你看中了一对手绘瓷砖。价签上写着 50 欧元，给亲友买礼物的预算还剩 500 元人民币。现在想知道的是，买下瓷砖，还够不够给朋友带一盒沙丁鱼罐头？

先在店里算一遍，等卡账单出来再核一次。**下文的汇率、手续费和交易都是虚构的教学示例**，实际金额以收据和发卡机构的最终账单为准。

## 在货架前，把两个单位看清楚

用 [WhatsRate 极简汇率](/zh/app/whatsrate) 对准价签，确认识别到的是 50 欧元，目标货币是人民币。再看一眼旁边的小字，50 欧元是一对的价格还是单价？如果价签上还印着折扣前的原价，手动输入收银台确认的总额更稳妥。

假设两块合计 50 欧元，按每欧元 8 元估算，约合 400 元。礼物预算暂时还剩 100 元。离线时也能换算，但手头的参考汇率可能已经有些时间了。若下一件礼物折算下来恰好 100 元，这个估算还不足以判断两件加起来能否控制在预算内。

## 账单多出的 10.04 元从哪里来？

先看收据上的结算币种。如果刷卡机已经换算成人民币并按人民币收款，就从收据上的人民币金额开始核对，避免再换算一次。

这次假设商家按欧元收款。等交易正式入账，账单采用的汇率是每欧元 8.04 元，另列一笔按折算金额 2% 收取的手续费。

| 项目 | 算法 | 人民币 |
| --- | --- | ---: |
| 店内估价 | 50 × 8.00 | 400.00 元 |
| 账单折算金额 | 50 × 8.04 | 402.00 元 |
| 单列手续费 | 402 × 2% | 8.04 元 |
| 实际总支出 | 402 + 8.04 | **410.04 元** |

差额里有 2 元来自两次换算采用的汇率不同，另外 8.04 元才是这张账单列出的手续费。实际交易的换算时间、汇率来源和收费方式会有差异。如果账单只显示一笔含费总额，记下总额就够了，别再套用表里的 2%。

## 回到账本，只算一次

在 [Coin Focus](/zh/app/coin-focus) 里用人民币管理这个月的开销时，购物当天可以先手动记下约 400 元，保留 50 欧元的收据。等交易从待处理变为正式入账，把这条估算改成 410.04 元。想单独看手续费，也可以分记 402 元购物和 8.04 元手续费，同时去掉原来的估算。

这样，礼物预算就剩 **89.96 元**。如果那盒罐头最终也花了整整 100 元，两件礼物合起来就超出了 10.04 元。回头要找这笔交易，先用收据上的日期、商家和 50 欧元去匹配明细。用今天的汇率重算上周的瓷砖，得到的只会是另一个估价。

如果你也常常在旅途中先记个大概，回家再核账，可以读读 [Coin Focus 的开发故事](/zh/blog/coin-focus-story)。`,

    en: `A pair of hand-painted tiles catches your eye in Lisbon. The tag says €50. There’s $75 left in your gift budget, and you still want to bring a friend a tin of Portuguese sardines. How much room would the tiles leave?

It helps to do the arithmetic twice, once in the shop and once when the card charge posts. **The transaction, rates and fee below are fictional.** Your receipt and final card statement supply the figures for a real purchase.

## Read the small print beside the price

Point [WhatsRate](/en/app/whatsrate) at the tag. Check that it picked up 50 euros and that the result is in US dollars. Then look at the unit on the label. Is €50 the price of the pair or of each tile? If the old price is still printed beside a sale sticker, you can enter the total the cashier confirms by hand.

Say the pair costs €50 and the reference rate is $1.10 per euro. That puts the tiles at about $55 and leaves roughly $20 for gifts. WhatsRate can also convert offline, though the rate on hand may be older. If the tin works out to exactly $20, the estimate is too close to tell whether both will fit.

## Where did the extra $1.61 come from?

Check the transaction currency on the receipt first. If the terminal converted the price and charged your card in US dollars, start with that dollar amount to avoid converting it twice.

In this example the shop charged your card in euros. When the transaction posts, the statement uses $1.11 per euro and lists a separate 2% fee on the converted amount.

| Item | Calculation | USD |
| --- | --- | ---: |
| In-store estimate | 50 × 1.10 | $55.00 |
| Posted purchase | 50 × 1.11 | $55.50 |
| Separate fee | 55.50 × 2% | $1.11 |
| Total spent | 55.50 + 1.11 | **$56.61** |

Fifty cents of the difference comes from using two different rates. The other $1.11 is the fee identified on this statement. Conversion dates, rate sources and fee arrangements vary. If the statement gives you a single amount with fees included, use that amount and leave the example’s 2% out of the calculation.

## Count the purchase once

If you track monthly expenses in dollars in [Coin Focus](/en/app/coin-focus), you can enter the $55 estimate by hand on the day and keep the €50 receipt. Once the pending charge settles, replace the estimate with $56.61. If you prefer to track fees separately, replace it with two entries, $55.50 for the tiles and $1.11 for the fee.

That leaves **$18.39** in the gift budget. If the tin of sardines came to exactly $20, the two gifts together would put you $1.61 over. To find the transaction later, match the merchant, date and original €50 amount on the receipt to the card details. Converting last week’s tiles at today’s rate will just give you another estimate.

For a little background on keeping those first entries quick, read [the story behind Coin Focus](/en/blog/coin-focus-story).`,

    ja: `リスボンの小さなお店で、手描きのタイルを2枚見つけた。値札には50ユーロ。お土産の予算はあと1万円で、友人にはイワシの缶詰も買って帰りたい。タイルを買ったら、缶詰にいくら使えるだろう。

店先で一度計算して、カードの請求額が確定したらもう一度確かめてみよう。**以下の取引、為替レート、手数料はすべて説明用の架空の例です。** 実際の金額はレシートとカード会社の確定明細で確認できます。

## 値札の小さな文字まで読む

[WhatsRate](/ja/app/whatsrate) で値札を撮影し、読み取った金額が50ユーロ、換算先が日本円になっていることを確認する。次に確かめたいのは、50ユーロが2枚セットの値段か、1枚あたりの値段か。セールのシールの横に元の価格も残っていたら、レジで確認した合計額を手入力する方法もある。

2枚で50ユーロ、参考レートが1ユーロ165円なら、タイルはおよそ8,250円。予算の残りは約1,750円だ。WhatsRate はオフラインでも換算できるが、そのときのレートは少し前のものかもしれない。缶詰がちょうど1,750円相当なら、予算内に収まるかどうかはまだわからない。

## 明細で増えた216円の内訳

まずレシートの決済通貨を確認する。お店の端末ですでに円に換算して日本円で決済した場合は、二重に換算しないよう、レシートの円表示から照合を始めよう。

今回はユーロで支払ったとする。後日確定したカード明細では、換算レートが1ユーロ166円になり、円換算額の2％が手数料として別に記載されていた。

| 項目 | 計算 | 円換算額 |
| --- | --- | ---: |
| 店頭での概算 | 50 × 165 | 8,250円 |
| 明細の商品代 | 50 × 166 | 8,300円 |
| 別記の手数料 | 8,300 × 2％ | 166円 |
| 支払総額 | 8,300 + 166 | **8,466円** |

差額のうち50円は換算レートの違いから生じた分で、明細に記載された手数料は残りの166円。実際に適用されるレートや換算日、手数料の扱いは契約によって異なる。手数料込みの金額が一つだけ記載されている場合は、その金額を使う。この例の2％を重ねて足す必要はない。

## 家計簿で二重に数えないために

[Coin Focus](/ja/app/coin-focus) で毎月の支出を円で管理しているなら、買った日は概算の8,250円を手入力して、50ユーロのレシートを取っておく。請求額が確定したら、仮の記録を8,466円に置き換える。手数料を別に集計したい場合は、仮の記録を消して、商品代8,300円と手数料166円の2件に分けてもいい。

これでお土産の予算は残り **1,534円**。イワシの缶詰の支払額がちょうど1,750円なら、二つ合わせて216円の予算オーバーだ。あとから明細を探すときは、レシートの日付、店名、現地で支払った50ユーロを手掛かりにしよう。先週買ったタイルを今日のレートで換算すると、また別の概算が出てくる。

旅先でもさっと支出を記録できるようにした背景は、[Coin Focus の開発ストーリー](/ja/blog/coin-focus-story) にまとめている。`,
  },
} satisfies BlogPost
