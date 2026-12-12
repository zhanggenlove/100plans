import type { BlogPost } from '../../types/blog'

export default {
  slug: 'scan-lease-searchable-pdf-iphone',
  date: '2026-12-12',
  tags: ['guide', 'opus-scanner'],
  title: {
    zh: '退租时，怎么在 iPhone 上搜到租约里的押金条款？',
    en: 'How to scan a lease into a searchable PDF on iPhone',
    ja: '敷金の条項、どこだっけ？ iPhone で賃貸契約書を検索できる PDF に',
  },
  excerpt: {
    zh: '用一份英文租约演示 Opus Scanner 的本地文字识别。扫描时检查小字，导出后试搜关键词，再为需要确认的条款单独留一份批注。',
    en: 'Use on-device OCR in Opus Scanner to find the deposit clause, check the numbers against the page and prepare a marked copy for a question.',
    ja: 'Opus Scanner で契約書を取り込み、端末内の文字認識で敷金の条項を探します。金額の照合から、確認したい一文に印を付けて共有するまでの手順です。',
  },
  content: {
    zh: `钥匙交回去了，押金哪天退？这时你大概还记得「押金」两个字，却很难记得签约那天拍的十几张照片里，哪一张写着退款期限。

拿下面这份英文租约为例。扫描完，不妨当场试一次。**关掉文件，重新打开，再搜 deposit，能找到那一行吗？**

## 扫完先看最小的一行字

在 [Opus Scanner](/zh/app/opus-scanner) 里连续扫描各页。把纸铺平，尤其留意装订线旁的阴影。应用会识别边缘、自动拍摄并校正透视。拍完一页，先放大看页脚的小字，再看数字旁边的逗号和小数点。纸张如果在折痕处翘起来，换个角度把那页重拍一次。

收起纸质原件前，对一下页码。碰到背面也有条款的纸，别漏扫。可以在应用里调整顺序，把最后签字的那页放回它该在的位置。

## 让搜索替你翻页，自己核对数字

Opus Scanner 在设备上做文字识别。导出可搜索的 PDF 后，用能搜索正文的阅读器重新打开，输入合同上实际印着的词。下面这份租约用的是英文，搜 **deposit**。如果没有结果，换一个较短的词试试，比如 rent。再对着原图看看折痕上有没有漏掉的字。

![Opus Scanner 中的英文租约，月租一行用黄色标出，押金返还条款被红圈圈起](/images/screenshots/opus-scanner/duo-02.jpg "第三条给出月租，第四条用月租的倍数写押金。两行放在一起才算得出金额。")

这份样例里，月租是 2,400 美元，押金写的是两个月租金。合起来算，押金是 4,800 美元。只搜「4800」很可能什么也找不到，因为纸上压根没印这个数。

## 给要发出去的那份留个问题

先保存一份干净的扫描件，文件名可以用「2027-01 起租｜港湾路 402｜租约」。在副本上圈出「租期结束后 30 天内返还」，写下要问的那句话。

> 我周五交钥匙，合同月底到期。请问这 30 天从哪天开始算？

如果只需确认这一条，先看看对方需要哪几页。分享前检查副本上的联系方式和证件号码，按需打码，再打开导出的文件复查。下次要找的，可能就是这句问话和对方的答复。把答复和租约放进同一个文件夹，退租时就能一起翻到了。`,
    en: `You’ve handed the keys back. When is the deposit due? You probably remember the word “deposit” more clearly than you remember which of the dozen photos in your camera roll has the answer.

Here’s a useful test for a scanned lease. **Close the file, open it again and search for “deposit.”** Can you get back to the sentence you need?

## Start with the smallest print

Use [Opus Scanner](/en/app/opus-scanner) to scan the pages in one session. Lay the paper flat and watch for a shadow along the binding. The app finds the edges, takes the shot and straightens the page. Zoom in on the fine print at the bottom, then check the decimal points in a row of figures. If a fold obscures them, flatten it and retake that page while the paper is still handy.

Check the page numbers before you put the lease away. Look on the back of each sheet, too. You can reorder the scans to put a stray signature page back where it belongs.

## Search for the words the writer used

Opus Scanner recognizes text on the device. Export a searchable PDF, open it in a reader with text search and try “deposit.” If the search comes up empty, try a shorter word like “rent.” Compare the recognized text with the image, especially where a line crosses a crease.

![An annotated lease in Opus Scanner with rent highlighted in yellow and the deposit clause circled in red](/images/screenshots/opus-scanner/duo-02.jpg "Section 3 gives the monthly rent. Section 4 expresses the deposit in months. You need both lines to work out the amount.")

In this sample, rent is $2,400 a month and the deposit is two months’ rent. That comes to $4,800. A perfectly accurate scan could still return zero results for “4,800” because the figure never appears on the page.

## Give the marked copy one job

Save the clean scan under a name you’ll recognize, such as “Harbor Lane 402 — Lease starting Jan 2027.” On a separate copy, circle the words “within 30 days after the term ends” and add the question you want answered.

> I’m returning the keys on Friday and the lease ends at the end of the month. Which date starts the 30 days?

Check which pages the recipient needs. Redact any unnecessary contact details or ID numbers and reopen the exported copy for a final look before sending it. A few months from now, the answer may matter as much as the clause. Save the reply alongside the lease.`,
    ja: `鍵はもう返した。敷金が戻ってくるのはいつだろう。契約書に「敷金」と書いてあったのは覚えていても、契約の日に撮った十数枚の写真のどれに返金の期限が載っていたか、思い出すのはなかなか大変です。

そこで、書類を取り込んだら一度閉じて、**あとで使いそうな言葉で検索してみます**。今回は英語の賃貸契約書が例なので、探すのは「deposit」です。

## 撮影したら、いちばん小さな文字を拡大する

[Opus Scanner](/ja/app/opus-scanner) で複数のページを続けてスキャンします。紙を平らなところに置き、綴じ目に影が落ちていないか確認しましょう。アプリが輪郭を検出して自動で撮影し、ゆがみを補正します。

撮り終えたら、ページ下部の細かな文字を拡大します。金額の桁区切りや小数点も見ておきましょう。折り目に数字がかかっていたら、紙が手元にあるうちにそのページだけ撮り直せます。裏面の条項も忘れずに。最後にページ番号を見ながら順番を整えます。

## 金額よりも、契約書に書かれた言葉で探す

文字認識は端末内で行われます。検索できる PDF に書き出し、本文を検索できるビューアで開いて「deposit」と入力します。見つからなければ「rent」のような短い単語も試してみてください。折り目にかかる部分は、認識結果と元の画像を見比べます。

![Opus Scanner で英文の賃貸契約書を開き、家賃に黄色のマーカーを引き、敷金の条項を赤い線で囲んだ画面](/images/screenshots/opus-scanner/duo-02.jpg "第3項には月額の家賃、第4項には敷金が家賃何か月分かが書かれています。")

この例では月々の家賃が2,400ドルで、敷金は家賃の2か月分。計算すると4,800ドルです。ところが「4,800」と検索しても見つかりません。そもそも紙の上にその数字が登場しないからです。

## 質問を書き込むのはコピーに

まず「港通り402号室・2027年1月入居・賃貸契約書」のように、あとで思い出せる名前を付けて保管します。次にコピーを用意し、「契約期間の終了後30日以内に返金」の部分を囲んで、気になる点を書き添えます。

> 鍵の返却は金曜日、契約満了は月末です。30日間はどちらの日から数えますか？

送る前に、相手が必要とするページを確認します。不要な連絡先や証明書番号はマスキングし、書き出したものを開いてもう一度確認しましょう。返事が来たら契約書と同じフォルダへ。退去のときには、その返事も一緒に読み返せます。`,
  },
} satisfies BlogPost
