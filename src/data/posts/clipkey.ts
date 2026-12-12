import type { BlogPost } from '../../types/blog'

export default {
  slug: 'clipkey-paste-stack-iphone-forms',
  date: '2026-12-12',
  tags: ['guide', 'clipkey'],
  title: {
    zh: '在 iPhone 上连填几张表，怎样少切几次 App？',
    en: 'Fill out iPhone forms in order with Clipkey’s Paste Stack',
    ja: 'iPhoneで何度も埋める申込欄を、Clipkeyで順番に貼り付ける',
  },
  excerpt: {
    zh: '用市集报名表演示 Clipkey 的钉板和粘贴堆栈。把常用文案拆成能独立粘贴的小段，再按每张表的顺序排好，跳过选填项时也能避免贴错位置。',
    en: 'Prepare a market stall application with reusable snippets, learn what Copy Next does, and handle optional fields without pasting the wrong answer.',
    ja: 'マルシェの出店申請を例に、ピンボードに残す文章の分け方、スタックの並べ方、任意の入力欄を飛ばすときの注意点を紹介します。',
  },
  content: {
    zh: `周末市集开放报名了。摊位名在社交账号主页，简介在上一次申请的邮件里，作品集链接藏在聊天记录里。手机上最费时间的，往往是刚回到表单，又发现下一栏的答案还在另一个 App。

打开 [贴心键盘 Clipkey](/zh/app/clipkey) 之前，先把报名表从头到尾读一遍。看清楚主办方到底把哪些内容拆成了单独的输入框，再决定每次复制多长的一段。

## 一次能粘贴完的内容，放在同一条

假设你经营一个叫「沿岸纸品」的摊位。在钉板上保存三条独立的内容，供以后反复使用。

- **摊位名**　沿岸纸品
- **一句话简介**　我们把沿海小镇的老招牌画成明信片，用两色孔版印刷。
- **作品集**　对外公开的作品集网址

把三个答案分别存好，粘贴时就不用删掉「摊位名」这样的提示词。碰到只收 20 个字的表格，可以另存一句短版「海边老招牌的双色明信片」。报名日期和这次要几张桌子，留到填表时再写。

![Clipkey 键盘出现在对话输入框下方，能切换历史记录和不同钉板](/images/screenshots/clipkey/iphone-02.jpg "键盘上的钉板适合随时取用单条内容。")

![Clipkey 粘贴堆栈里有三条按顺序编号的内容，底部有 Copy Next 按钮](/images/screenshots/clipkey/iphone-04.jpg "数字表示粘贴顺序，右侧的拖动柄可以调整位置。")

## 按眼前这张表重新排一次

这次的表格依次问摊位名、作品集网址、社交账号（选填）、简介。决定跳过社交账号，就让粘贴堆栈里只剩三个答案，顺序是 **摊位名 → 网址 → 简介**。

切到 Clipkey 键盘，逐栏输入堆栈内容。到选填项时，直接点下一栏。换一份表格，如果简介排在网址前面，先在堆栈中调整顺序。

## 点过「Copy Next」以后，内容去哪了？

在 Clipkey 的堆栈面板上点一次「Copy Next」，第一条会复制到剪贴板，同时从当前堆栈移除。此时就可以回到输入框执行粘贴。如果第一次没贴上，先试试再次粘贴。连点两次「Copy Next」，剪贴板里就已经是第二条了。

提交前，从最后一栏往回扫一遍。网址框里应该是网址，简介的第一句也该读得通。钉板上只留愿意长期保存的公开资料。接下来如果要处理私人证件，可以先暂停剪贴板收集。`,

    en: `Applications for the weekend market are open. Your stall name is on a social profile, the description is in last year’s confirmation email, and the link to your work is buried in a chat. On a phone, every trip back to the form seems to reveal another reason to leave it.

Before opening [Clipkey](/en/app/clipkey), read the application all the way through. The way the organizer has divided up the fields tells you how much text to copy at a time.

## Save one field’s worth of text

Imagine a stationery stall called Coast Paper. Three separate entries would earn their place on a pinboard.

- **Stall name** — Coast Paper
- **One-line description** — We draw shop signs from seaside towns and print them as two-color postcards.
- **Portfolio** — A public link to the collection

Save just the answers. That saves you deleting “Stall name” from the first field every time. For forms with a tight character limit, keep a second description handy, perhaps “Two-color postcards of seaside shop signs.” Details like the number of tables you need can wait until you know the venue.

![The Clipkey keyboard below a message field, with clipboard history and pinboards along the top](/images/screenshots/clipkey/iphone-02.jpg "Use a pinboard when you want to pick out a single saved reply.")

![Three numbered entries in the Clipkey stack with Copy Next at the bottom](/images/screenshots/clipkey/iphone-04.jpg "The numbers show the paste order. Drag the handles on the right to change it.")

## Let this form set the order

Today’s form asks for a stall name, a portfolio link, an optional social handle and a description. If you’re skipping the social handle, put three entries in the Paste Stack in this order.

**Stall name → Portfolio link → Description**

Switch to the Clipkey keyboard and insert the entries one field at a time. When you reach the optional field, tap straight into the description box. If the next market wants the description first, move it up in the stack before you start.

## Where did the first entry go?

Tap **Copy Next** in Clipkey’s stack panel and it copies the first entry to the clipboard, removing that entry from the current stack. Now you can paste into the form. If the paste didn’t take, try Paste again first. A second tap on Copy Next puts the second entry on the clipboard.

Before submitting, read the form from the bottom up. The link should be in the URL field and the description should begin with an actual sentence. Keep the pinboard for public information you’re happy to store. If your next task involves personal documents, you can pause clipboard collection first.`,

    ja: `週末のマルシェで出店の募集が始まった。屋号は SNS のプロフィールに、紹介文は前回の受付メールに、作品集の URL は知人とのチャットにある。スマホで申込フォームに戻るたび、次の欄を埋めるためにまた別のアプリを開くことになる。

[Clipkey](/ja/app/clipkey) を開く前に、まず申込フォームを最後まで読んでみよう。主催者がどこで入力欄を分けたかが、一度にコピーする文章の長さを決めるヒントになる。

## 一つの欄に入る単位で保存する

たとえば「海辺紙店」という名前で紙ものを販売するなら、ピンボードに次の三つを別々に用意しておく。

- **屋号**　海辺紙店
- **お店の紹介**　海辺の町で見つけた昔の看板を描き、二色刷りのポストカードに仕立てています。
- **作品集**　一般に公開している作品集の URL

保存するのは回答部分だけ。これなら貼り付けるたびに「屋号」という文字を消す手間が省ける。文字数の制限が厳しいときに備えて、「港町の看板を描いた二色刷りのはがき」という短い紹介文もあると便利だ。机の希望台数は会場に合わせてその都度決めればいい。

![メッセージ入力欄の下に表示された Clipkey キーボード。上部に履歴やピンボードの切り替えが並ぶ](/images/screenshots/clipkey/iphone-02.jpg "定型文を一つだけ使うなら、キーボードからピンボードを開く。")

![Clipkey のスタックに番号付きの項目が三つ並び、下に Copy Next ボタンがある](/images/screenshots/clipkey/iphone-04.jpg "数字が貼り付ける順番。右側の取っ手をドラッグして入れ替えられる。")

## 今回のフォームに合わせて順番を決める

今回の入力欄は、屋号、作品集の URL、SNS アカウント（任意）、お店の紹介の順に並んでいる。SNS を空欄にすると決めたら、スタックに入れるのは **屋号 → 作品集の URL → 紹介文** の三つ。

Clipkey キーボードに切り替えて、欄ごとに一つずつ入力する。任意の欄まで来たら、その先の紹介文の欄をタップする。次のマルシェで先に紹介文を求められたら、入力を始める前にスタックの順番を変えておこう。

## 「Copy Next」を押すと先頭の項目はどこへ行く？

Clipkey のスタック画面で「Copy Next」を押すと、先頭の項目がクリップボードにコピーされ、今のスタックから外れる。ここでフォームに戻ってペーストする。うまく入らなかったら、まずはもう一度ペーストを試そう。「Copy Next」をもう一度押すと、クリップボードの中身は二つ目の項目に変わる。

送信前に下の欄から順に見直してみる。URL の欄にリンクが入り、紹介文の書き出しが自然なら、途中で欄がずれた可能性は低い。ピンボードに残すのは長く保存してもよい公開情報に絞っておこう。次に本人確認書類などを扱うときは、クリップボードの収集を一時停止できる。`,
  },
} satisfies BlogPost
