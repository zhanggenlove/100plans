import type { BlogPost } from '../../types/blog'

export default {
  slug: 'extract-one-file-from-zip-iphone',
  date: '2026-12-12',
  tags: ['guide', 'unzipgo-pro'],
  title: {
    zh: 'iPhone 收到一个 ZIP，怎么只解压其中一份文件？',
    en: 'How to extract just one file from a ZIP on iPhone',
    ja: 'iPhone で ZIP の中から必要なファイルだけを取り出す方法',
  },
  excerpt: {
    zh: '旅行照片和行程单装在同一个压缩包里。用 UnzipGo Pro 先看目录，单独取出行程单，再判断哪些文件值得重新打包。',
    en: 'Find a tiny itinerary among holiday photos in UnzipGo Pro, extract it on its own and decide what to keep together when you share files.',
    ja: '旅行の写真に紛れた日程表を UnzipGo Pro で探して、1件だけ解凍します。資料をまとめて取り出すほうがよい場合も紹介します。',
  },
  content: {
    zh: `「车站哪个出口见？」「我把行程放压缩包里了。」

点开对方发来的 Holiday Photos.zip，前八个文件全叫 IMG 加一串数字。一直滑到最后，才看到一个只有 48 字节的 Itinerary.txt。现在要做的事很简单，把这个小文件取出来，等上了车再慢慢看照片。

## 先在压缩包里找

用 [UnzipGo Pro](/zh/app/unzipgo-pro) 打开 ZIP。预览页会列出包里的文件，界面底部有「全部解压」，右上角还有一个容易错过的「选择」。

1. 找到 Itinerary.txt。名字相近时，看看扩展名、大小和修改时间。
2. 点「选择」，只勾选这份文本。确认选中的是一项，再执行解压。
3. 把它放到旅程文件夹里，直接在应用内打开，确认里面写的是这次出行的集合地点。

![UnzipGo Pro 在 iPhone 上列出八张 JPG 和最后一份 Itinerary.txt，右上角有选择按钮](/images/screenshots/unzipgo-pro/iphone-02.jpg "看最后一行。行程单只有 48 字节，和八张照片装在同一个 ZIP 里。")

![UnzipGo Pro 的文件管理页面，顶部有按文件类型分类的选项，下方是文件夹和可多选的文件](/images/screenshots/unzipgo-pro/iphone-04.jpg "解压后可以按类型找文档，也可以把行程单移进已有的旅行文件夹。")

行程单要用好几天的话，顺手把它改名为「12月13日 京都站集合.txt」。保留末尾的 .txt，让别的应用也能认出文件类型。等朋友又发来一份 Itinerary.txt，你就能分清哪份是哪天的了。

## 有些文件，单独拿出来就少了东西

PDF 车票、纯文本行程单、一张照片，通常可以独立打开。要是压缩包里有一份 index.html，旁边还跟着 images 和 styles 两个文件夹，就值得把它们一起解压到一个新目录。网页可能会按原来的相对路径找图片和样式，单拎出 HTML 就容易缺图。

还有一种看起来很像的情况。文件名连续以 .7z.001、.7z.002、.7z.003 结尾，通常意味着**一个压缩包被分成了几卷**。先向发送人确认共有几卷，收齐后放在同一目录，保留原名。第二卷和压缩包目录里的第二个文件是两回事。

## 转发前，再看一眼收件人要什么

赶来会合的朋友只问了哪个出口。直接把行程单里的那一行发过去，他连解压软件都用不上。需要把车票和酒店确认单一起交给同行人保管时，再把这两份单独选出来创建 ZIP，就能把私人照片留在自己手机里。`,
    en: `“Which exit are we meeting at?” “It’s in the ZIP I sent you.”

The file is called Holiday Photos.zip. Its first eight entries are JPGs with names like IMG_2401. At the very bottom sits Itinerary.txt, all 48 bytes of it. You can get that one file now and leave the photos for the train ride.

## Look inside the archive first

Open the ZIP in [UnzipGo Pro](/en/app/unzipgo-pro). The preview lists the files inside. The big button at the bottom extracts everything. The smaller control you want is **Select** at the top right.

1. Find Itinerary.txt. If two names look similar, compare the extensions, sizes and modification dates.
2. Tap Select and mark just the text file. Check that you have one item selected, then extract it.
3. Save it in your trip folder and open it in the app. Check that the meeting point is for this trip.

![UnzipGo Pro showing eight JPG files followed by Itinerary.txt inside a ZIP, with Select in the upper right](/images/screenshots/unzipgo-pro/iphone-02.jpg "The last row is a 48-byte itinerary packed alongside eight photos.")

![The UnzipGo Pro file manager showing file type filters, folders and multiple selected files](/images/screenshots/unzipgo-pro/iphone-04.jpg "After extraction you can filter by document type or move the itinerary into a trip folder.")

If you’ll need it all weekend, rename it “Dec 13 Kyoto Station meetup.txt.” You’ll be glad of the date when somebody sends a second Itinerary.txt. Keep the .txt extension so other apps can tell what kind of file it is.

## When one file needs its neighbors

A PDF ticket, a plain text itinerary or a single photo can usually travel alone. If you see index.html next to folders called images and styles, extract the set into a new folder and keep the layout intact. The page may look for its pictures at specific paths relative to the HTML file.

Then there’s the case of a download in several pieces. Files ending in .7z.001, .7z.002 and .7z.003 are typically **volumes of a single archive**. Ask the sender how many parts to expect, collect them in the same folder and keep their names intact. Part two can contain a slice of the same file that began in part one.

## What does the next person need?

The friend on the way to the station only asked for the exit. Copying that one line into a message saves them the trouble of opening an archive at all. If a travel companion needs copies of the tickets and hotel confirmation, select those two documents and create a fresh ZIP. The holiday photos stay on your phone.`,
    ja: `「駅の何口で待ち合わせだっけ？」「さっき送った ZIP に日程表を入れたよ」

届いたのは Holiday Photos.zip。開くと IMG_2401 のような名前の写真が8枚並び、いちばん下にわずか48バイトの Itinerary.txt があります。今はこの1件だけ取り出して、写真は電車に乗ってからゆっくり見ましょう。

## まずは ZIP の中身を一覧で見る

[UnzipGo Pro](/ja/app/unzipgo-pro) で ZIP を開くと、中に入っているファイルの一覧が表示されます。画面下の大きなボタンを押すと、すべて解凍されます。今回使うのは右上の「選択」です。

1. Itinerary.txt を探します。似た名前が並んでいたら、拡張子、サイズ、更新日時も手がかりになります。
2. 「選択」をタップして日程表にだけチェックを入れます。選択したのが1件であることを確かめ、解凍します。
3. 旅行用のフォルダに保存して、アプリ内で開きます。今回の集合場所が書かれていれば、これでひと安心です。

![UnzipGo Pro の ZIP 一覧。右上に選択ボタンがあり、8枚の JPG の下に Itinerary.txt が並ぶ](/images/screenshots/unzipgo-pro/iphone-02.jpg "いちばん下の48バイトのファイルが、写真と一緒に届いた日程表です。")

![種類別の絞り込みやフォルダ、複数のファイルを選択した状態が見えるファイル管理画面](/images/screenshots/unzipgo-pro/iphone-04.jpg "解凍した日程表は書類に絞って探したり、旅行用のフォルダに移したりできます。")

何度も見返すなら「12月13日 京都駅集合.txt」のように名前を付けておくと、別の日の Itinerary.txt が届いても区別がつきます。ほかのアプリでもファイルの種類が分かるように、末尾の .txt は残しておきます。

## まとめて取り出したほうがいいもの

PDF の乗車券、テキスト形式の日程表、写真1枚なら、たいていは単独で開けます。一方、index.html の隣に images や styles というフォルダがあれば、新しいフォルダを作り、元の構成のまま一緒に解凍するのがおすすめです。HTML から見た画像の位置が変わると、写真が表示されなくなることがあります。

もうひとつ迷いやすいのが、ファイル名の末尾に .7z.001、.7z.002、.7z.003 と連番が付く場合です。これは**ひとつの圧縮ファイルを分割したもの**と考えられます。ひとつの写真のデータが複数のパートにまたがることもあります。全部で何個あるかを送り主に聞き、ファイル名を変えずに同じフォルダにそろえましょう。

## 次の人に渡すときは

駅に向かっている友人が知りたいのは、待ち合わせの出口だけ。該当する一行をメッセージで送れば、相手は ZIP を開かずに済みます。同行者に乗車券とホテルの予約確認書を預けたいときは、その2件を選んで新しい ZIP に。旅行の写真は手元に残せます。`,
  },
} satisfies BlogPost
