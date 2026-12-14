import type { BlogPost } from '../../types/blog'

export default {
  slug: 'seamroll-stitch-iphone-screenshots',
  date: '2026-12-12',
  tags: ['guide', 'seamroll'],
  title: {
    zh: '四张 iPhone 截图，三处接缝，怎样拼才不漏掉一句话？',
    en: 'How to stitch iPhone screenshots without losing a line',
    ja: 'iPhoneのスクショをつなぐとき、一行も落とさない撮り方',
  },
  excerpt: {
    zh: '借 Seamroll 的徒步群聊示例，看看相邻截图要留多少重叠、哪种接缝需要重截，以及分享前容易漏掉的个人信息。',
    en: 'A hiking chat in the Seamroll screenshots shows how much overlap to keep, when to retake a screenshot and where to check for personal details.',
    ja: 'Seamroll の画面例にある登山のチャットを例に、画面を重ねる目安、撮り直しの判断、共有前の個人情報の確認を解説します。',
  },
  content: {
    zh: `把周末徒步的群聊发给新队友，最怕漏掉的可能只有一句话。上面有人问「车停在哪儿？」，下面有人回「收到」。如果中间那句「北门停车场，周末很早就满」刚好没截到，整张长图看上去依然很顺。

这是 [Seamroll](/zh/app/seamroll) 截图里的一段对话。用它做个练习，看看一张聊天长图从拍到发，哪几步值得多停一秒。

## 下一张截图从哪里开始

先截第一屏。在靠近底部的地方挑一个好认的细节，比如一整段停车说明，或一张照片和紧挨着它的那句话。向上滑，等这个细节到了屏幕上半部，停稳再截下一张。

两张图都要完整保留这个细节。聊天里连续出现几个「好」或相同的表情时，多留一点重叠，直到两张图里都能看见一句独特的话。一直停在顶端的群名没法帮你判断滚了多远。

![Seamroll 编辑器显示四张截图的三处接缝已匹配，底部是微调工具](/images/screenshots/seamroll/iphone-03.jpg "四张图有三处接缝。自动匹配后，仍值得逐处读一遍。")

![Seamroll 隐私工具将徒步聊天中的邮箱和部分电话号码打码](/images/screenshots/seamroll/iphone-05.jpg "留意换行的号码。示例里下一行还能看到末尾四位。")

## 拼好以后，从每处接缝的上一句读起

四张图拼在一起，有三处要检查。每次挑一处，从接缝上方的一条完整消息读到下方的一条，再跟两张原图对照。

- **同一句出现两次。** 先确认原本只发过一次。找到两张原图共有的那一行，拖动接缝，让成图只留一份。
- **字被横着切掉一半。** 轻点接缝微调，尽量把分界移到两个气泡之间的空白处。
- **问答之间少了一句。** 如果两张原图里都找不到那句话，就回到聊天里补截一张，让它同时搭上前后两张图。

## 认得这群人的读者，还能看出什么？

Seamroll 的隐私工具可以在本机识别并遮盖邮箱、电话和链接。看看上方第二张图，电话跨了两行，末尾的 0132 还在。处理完以后，放大导出的文件，再从头到尾检查一次，尤其留意换行处、头像和照片里的路牌。

最后再想想接收人要用它做什么。如果新队友只需要停车位置和集合时间，把这两句单独发过去就够了。其余对话可以留在群里。`,

    en: `“Can you send the parking info again?” A photo follows, then “Got it.” That exchange looks perfectly plausible in a long screenshot. A new hiker reading it could miss the one message that mattered, “North gate lot. It fills up early on weekends.”

Those lines come from the hiking chat in the screenshots for [Seamroll](/en/app/seamroll), an app for stitching screenshots. They make a useful test case for capturing a conversation that someone else will rely on.

## How much overlap do you need?

Take the first screenshot. Pick something distinctive near the bottom, such as the full parking instructions or a photo and the sentence just below it. Scroll until that detail is in the top half of the screen. Let the chat settle and take the next screenshot.

Keep the whole detail in both shots. If three people in a row replied “OK,” leave enough overlap to include a distinctive sentence as well. The group name stays pinned at the top, so matching that tells you very little about how far you scrolled.

![Seamroll’s editor shows three matched seams for four screenshots, with adjustment controls below](/images/screenshots/seamroll/iphone-03.jpg "Four screenshots give you three joins to read through after the automatic match.")

![The privacy tool covers an email address and part of a phone number in the hiking chat](/images/screenshots/seamroll/iphone-05.jpg "The phone number wraps onto a second line. Four digits are still visible.")

## Read across each join

For each of the three joins, start one complete message above the seam and read through one complete message below. Compare that little stretch with the two originals.

- **A sentence appears twice.** Check that the sender only wrote it once. Find the line both screenshots share and drag the seam until one copy remains.
- **A line of type is cut in half.** Tap the seam for fine adjustments. Aim for the gap between two message bubbles.
- **A reply is missing.** If neither original contains it, go back to the chat. Take one more screenshot that includes the missing reply and overlaps both its neighbors.

## What could someone who knows the group still recognize?

Seamroll’s privacy tool can detect and cover email addresses, phone numbers and links on the device. Look closely at the second screenshot above. The phone number wraps, leaving 0132 visible on the next line. Open the exported file at full size and check line breaks, profile pictures and even street signs in photos.

One last question before you send it. Does the new hiker need the whole conversation? If all they need is the meeting time and the parking instructions, sending those two lines keeps the rest of the chat in the group.`,

    ja: `週末の登山に参加する人に、グループのやり取りをスクショで送る。「駐車場はどこだっけ？」の下に写真があり、その下に「了解」と続く。自然な流れに見えるけれど、間にあった「北門の駐車場だよ。週末は朝早くに満車になるからね」が抜けていたら、初参加の人は困ってしまう。

これは [Seamroll](/ja/app/seamroll) の画面例にある会話だ。このやり取りを例に、撮影から共有までの手順をたどってみよう。

## どのくらい重ねて撮ればいい？

まず1枚撮り、画面の下のほうにある目印を一つ選ぶ。駐車場の説明が入った吹き出しや、写真とその直下の一文が使いやすい。目印が画面の上半分に来るまでスクロールし、画面が止まってから次の1枚を撮る。

目印は両方の画像に丸ごと入れておく。「了解」がいくつも続く場所なら、ほかと見分けのつく一文まで含めるように、重なる範囲を広げよう。上部に固定されたグループ名は、どのくらいスクロールしたかを判断する手掛かりにはならない。

![Seamroll の編集画面。4枚の画像の継ぎ目が3か所一致し、下に微調整の操作が並ぶ](/images/screenshots/seamroll/iphone-03.jpg "4枚つなぐと継ぎ目は3か所。自動で位置が合ったあとに前後を読み返す。")

![登山のチャットでメールアドレスと電話番号の一部を隠した画面](/images/screenshots/seamroll/iphone-05.jpg "電話番号が途中で折り返され、次の行に下4桁が見えている。")

## 継ぎ目をまたいで読んでみる

3か所それぞれで、継ぎ目の一つ前の発言から次の発言までを通して読み、元の2枚と照らし合わせる。

- **同じ文が2回出てくる。** 元の発言が1回だけだったかを確認する。両方の画像にある行を探し、一つだけ残るように継ぎ目をドラッグする。
- **文字が上下に切れている。** 継ぎ目をタップして微調整し、吹き出しと吹き出しの余白に合わせる。
- **返事が一つ抜けている。** 元の2枚のどちらにもなければ、チャットに戻ろう。抜けた返事とその前後が入るように、間をつなぐ1枚を追加で撮る。

## グループの知人が見たら何がわかる？

Seamroll のプライバシー機能は、端末上でメールアドレスや電話番号、リンクを検出して隠せる。上の2枚目をよく見ると、改行の先に電話番号の末尾「0132」が残っている。書き出した画像を拡大して、行の折り返しやプロフィール写真、写真に写り込んだ道路標識まで確認しておこう。

最後に、初参加の人が知りたいことを考えてみる。集合時刻と駐車場の案内で足りるなら、その2行を送れば、ほかの会話はグループの中にとどめておける。`,
  },
} satisfies BlogPost
