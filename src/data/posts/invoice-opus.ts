import type { BlogPost } from '../../types/blog'

export default {
  slug: 'freelance-estimate-to-invoice',
  date: '2026-12-12',
  tags: ['practice', 'invoice-opus'],
  title: {
    zh: '从报价到收尾款，一笔设计费该怎么记？',
    en: 'From estimate to final payment on a freelance design job',
    ja: '見積書から入金確認まで、デザイン料の残額をどう管理する？',
  },
  excerpt: {
    zh: '拿 InvoiceOpus 预览里的品牌设计项目算一笔账。核对报价、预付款和商业发票，写一封让客户能直接转给财务的尾款提醒。',
    en: 'Work through a $3,618 design invoice in the InvoiceOpus preview, account for a deposit and write a payment reminder the client can forward.',
    ja: 'InvoiceOpus のサンプルを使い、見積内容と請求額を照合。前受金を差し引き、残額と支払期日が伝わるメールを書いてみます。',
  },
  content: {
    zh: `客户回了一句「这笔我们付过了」。你翻开银行流水，确实有一笔 1,200 美元的入账。可项目总额是 3,618 美元。接下来这封邮件要写清楚三件事，双方约定了什么、已经收到多少、还差多少。

我们用 [InvoiceOpus](/zh/app/invoice-opus) 预览里的品牌设计单据，再假设客户已经付了一笔预付款，走一遍从报价到对账的过程。拿普通表格也能跟着算。

## 报价单上，把交付内容拆成两行

示例里的项目叫「品牌形象更新」。客户最终拿到两样东西，一套标志设计和一本品牌使用指南。报价时把它们分开写，后面即使客户决定把指南推到下个月做，也能一眼看出需要重新确认的金额。

| 项目 | 金额（美元） |
| --- | ---: |
| 图形标志与标准字设计 | 2,400.00 |
| 品牌使用指南 | 950.00 |
| 小计 | 3,350.00 |
| 示例税额（8%） | 268.00 |
| 合计 | 3,618.00 |

这里的 8% 取自样例，仅用于演算。实际开单时，税率与单据要求要按业务所在地和交易情况确认。InvoiceOpus 用于制作商业发票等业务单据，**不能开具中国增值税发票**。

## 客户点头后，保留他确认的那一版

留好客户确认过的报价单和对应邮件。用 InvoiceOpus 把报价转成商业发票后，拿着确认稿再对一遍项目、币种和总额，补上付款期限。尤其注意开单日和付款截止日，这两个日期很容易抄混。

![InvoiceOpus 的三款商业发票模板，都列出标志设计与品牌指南两项费用](/images/screenshots/invoice-opus/duo-03.jpg "三种版式用的是同一张 00009 号单据。开单日为 12 月 9 日，付款期限为 12 月 23 日。")

## 预付款到账后，提醒客户付多少？

假设 12 月 10 日到账的 1,200 美元属于这个项目。先核对汇款人、附言和项目号，再把实际到账日期、金额和银行流水编号记在这笔业务下面。这个例子里没有其他收款或调整，所以**待收金额为 3,618 − 1,200 = 2,418 美元**。

预览里的已发单据列表可以按付款状态和到期时间核对。到期提醒响起时，先看一眼最新流水。若余款仍未到账，可以把下面这段发给客户。

> 关于品牌形象更新项目的 00009 号商业发票，12 月 10 日已收到预付款 1,200 美元，谢谢！余款 2,418 美元于 12 月 23 日到期。烦请在汇款附言中写上 00009，方便我们核对。

这封邮件就算直接转给财务，对方也知道该找哪张单、付多少钱。尾款实际到账后，再登记第二笔收款，确认余额归零，把收款确认单发给客户。`,
    en: `“We’ve already paid this one.” You check the bank statement and there it is, a $1,200 transfer. The project total is $3,618. Your next email needs to make three things clear. What did you agree to deliver? How much came in? What’s left to pay?

Let’s take a brand design job from the [InvoiceOpus](/en/app/invoice-opus) preview and add a hypothetical deposit. You can follow the same calculation in a spreadsheet.

## Give each deliverable a line on the estimate

The project is called “Brand identity refresh.” The client gets a logo and a guide to using it. Price those separately and, if the client asks to push the guide to next month, you can both see exactly which part of the estimate needs another look.

| Item | Amount in USD |
| --- | ---: |
| Logo and wordmark design | 2,400.00 |
| Brand guidelines | 950.00 |
| Subtotal | 3,350.00 |
| Sample tax at 8% | 268.00 |
| Total | 3,618.00 |

The 8% rate comes from the sample. Check the tax and document requirements for your own transaction. InvoiceOpus prepares commercial documents and cannot issue Chinese VAT invoices.

## Keep the version the client approved

Save the accepted estimate with the email approving it. InvoiceOpus lets you convert an estimate into an invoice. Compare the line items, currency and total with that saved copy before you send the PDF. Then check the payment terms. The issue date and the due date are easy to swap.

![Three InvoiceOpus layouts for an invoice covering logo design and brand guidelines](/images/screenshots/invoice-opus/duo-03.jpg "All three layouts show invoice 00009, issued December 9 and due December 23.")

## How much should the reminder ask for?

Suppose the $1,200 transfer cleared on December 10. Match the sender and payment reference to this job, then record the date, amount and bank reference against the invoice. With no other payments or adjustments, **$3,618 less $1,200 leaves $2,418 due**.

In the preview, the sent invoices list shows payment status and time to the due date. When a reminder comes up, check the latest bank activity before writing to the client. If the balance is still open, here’s a note they can forward to accounts payable.

> Thanks for the $1,200 deposit we received on December 10 for the brand identity refresh. The remaining $2,418 on invoice 00009 is due December 23. Please include 00009 in the transfer reference so we can match the payment.

The person making the payment now has the invoice number, the amount and the date in one place. When the balance clears, record the second payment, check that the amount due is zero and send a receipt.`,
    ja: `「その分はもう振り込みましたよ」と取引先から返信が来ました。銀行の明細を見ると、確かに1,200ドルの入金があります。ところが、今回の制作費は合計3,618ドル。次のメールでは、合意した作業内容、入金済みの金額、残額の3点を相手と共有したいところです。

[InvoiceOpus](/ja/app/invoice-opus) のプレビューに登場するブランドデザインの請求書を例に、一部を前払いで受け取ったと仮定して計算してみます。手元の表計算ソフトでも同じように確認できます。

## 見積書は納品物ごとに行を分ける

案件名は「ブランドイメージの刷新」。納品するのはロゴと、その使い方をまとめたガイドラインです。金額を分けて書いておけば、「ガイドラインだけ来月に回したい」と言われたとき、どの部分の金額を見直せばよいか、双方に伝わります。

| 項目 | 金額（米ドル） |
| --- | ---: |
| ロゴとロゴタイプのデザイン | 2,400.00 |
| ブランドガイドライン | 950.00 |
| 小計 | 3,350.00 |
| サンプルの税額（8%） | 268.00 |
| 合計 | 3,618.00 |

8%はサンプルの計算に使われている税率です。実際の税率や必要な書類は取引ごとに確認してください。InvoiceOpus は商取引用の書類を作成するアプリで、中国の増値税発票の発行には対応していません。

## 先方が承認した見積書を手元に残す

承認のメールと、そのときの見積書を一緒に保管します。InvoiceOpus では見積書から請求書を作成できます。PDF を送る前に、保管しておいた見積書と品目、通貨、合計金額を照合します。発行日と支払期日の取り違えにも気を付けたいところです。

![ロゴ制作とブランドガイドラインの料金を記載した InvoiceOpus の請求書テンプレート3種類](/images/screenshots/invoice-opus/duo-03.jpg "3種類とも請求書番号は 00009。発行日は12月9日、支払期日は12月23日です。")

## 支払いのお願いには、いくらと書く？

12月10日に入金された1,200ドルが、この案件の前受金だったとします。振込名義と摘要を照合し、実際の入金日、金額、取引番号を請求書と紐付けて記録します。ほかに入金や金額の変更がなければ、**3,618ドルから1,200ドルを引いて、残額は2,418ドル**です。

プレビューの発行済み請求書一覧では、入金状況と支払期日を確認できます。期日の通知が届いたら、まず最新の入出金明細を確認しましょう。残額がまだ入っていなければ、例えばこんなメールを送れます。

> ブランドデザインの制作費につきまして、12月10日に着手金1,200米ドルのご入金を確認いたしました。ありがとうございます。請求書番号 00009 の残額は2,418米ドル、お支払期日は12月23日です。お振り込みの際は、摘要欄に 00009 とご記入いただけますと幸いです。

そのまま経理担当者に転送しても、どの請求書に対して、いつまでにいくら支払うのかが伝わります。残りの入金を確認できたら、2回目の入金を記録し、未収額がゼロになったことを確かめて領収書を送ります。`,
  },
} satisfies BlogPost
