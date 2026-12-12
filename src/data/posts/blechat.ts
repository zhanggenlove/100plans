import type { BlogPost } from '../../types/blog'

export default {
  slug: 'offline-bluetooth-chat-at-festivals',
  date: '2026-12-12',
  tags: ['design', 'blechat'],
  title: {
    zh: '音乐节没信号，蓝牙聊天能帮你找到朋友吗？',
    en: 'Can offline Bluetooth chat help you meet up at a festival?',
    ja: 'フェスで圏外になったら、Bluetooth チャットで合流できる？',
  },
  excerpt: {
    zh: 'BLEChat 预览里的「附近」会显示信号格和跳数。看看两者各自意味着什么，什么消息适合公开发，以及为什么还要提前约个见面地点。',
    en: 'Read the signal bars and hop counts in the BLEChat preview, choose between public and private messages and agree on a fallback meeting point.',
    ja: 'BLEChat のプレビューで「近くの人」の電波表示とホップ数を読み解きます。公開チャットと個別メッセージの使い分け、連絡が途切れたときの備えも紹介します。',
  },
  content: {
    zh: `「我在大树下。」舞台散场，手机终于收到朋友的消息。你抬头一看，广场上有三棵大树。

散场时几千人同时掏出手机，消息发出去得等，收到了还得猜。朋友说的是哪棵树？等你读到这句话，他还在原地吗？

## 「附近」能告诉你多近？

[BLEChat](/zh/app/blechat) 的设计思路是让附近运行应用的设备通过蓝牙直接通信，不用 Wi-Fi、移动数据或 SIM 卡。两台手机够不着的时候，沿途其他运行 BLEChat 的手机可以帮忙转发消息。

看看预览图。Maya 旁边有绿色信号格，Sofia 旁边则写着「2 hops」。后者描述的是消息经过的路径。假设你能连到朋友甲，甲又能连到乙，消息从你到甲，再从甲到乙，正好两跳。

![BLEChat 附近页面，部分用户旁显示信号格，另两位标有两跳和三跳](/images/screenshots/blechat/iphone-02.jpg "跳数说的是消息经过几段连接。头像的位置不能用来判断朋友在哪个方向。")

![BLEChat 的加密私聊预览，两个人正商量在大树旁会合](/images/screenshots/blechat/iphone-03.jpg "「大树旁」只有在双方知道是哪棵树时才管用。再加一个固定地标和时间会更明确。")

两跳有多远？单凭这个数字算不出来。中间那部手机的主人去排队买水，刚才的路径就可能断掉。语音通话还需要两部手机直接连接。能通过接力收到一条文字消息，也可能暂时打不通电话。

## 哪些话可以让周围的人都听见？

公开频道很适合问「二号舞台后面的饮水点开了吗？」附近其他人也能看到消息，消息还可能被转发到更远的地方。开启共享时，附近设备也能看到你填写的昵称、头像和状态等资料。活动结束后可以关闭共享，已经送到别人手机上的内容会留在对方那里。

具体行程适合发给已经确认过身份的朋友。BLEChat 的私信使用端到端加密，接力的设备无法读取内容。下面这条消息，即使晚几分钟收到，朋友也知道下一步怎么走。

> 我在北门场内侧、蓝色问讯牌旁的大树下，等到 19:20。到时没碰上，就按原计划 20:00 在寄存柜 A 区见。

## 把最后一句留到进场前说

趁大家还站在一起，先走到寄存柜前，确认每个人都知道 A 区怎么找。约好时间，再核对彼此在应用里的昵称和头像，试发一条私信。这样即使临时改约的消息没有送到，大家也知道该去哪儿等。`,
    en: `“I’m by the big tree.” Your friend’s message finally comes through as the crowd spills out from the stage. You look up. There are three big trees.

Getting a message through a crowded festival is half the problem. Your friend also needs to know which tree you mean and whether you’ll still be there when they read it.

## How near is Nearby?

[BLEChat](/en/app/blechat) is designed to let nearby devices running the app talk directly over Bluetooth, without Wi-Fi, cellular data or a SIM. When two phones are out of direct reach, other phones running BLEChat can relay messages along the way.

Take a look at the preview. Maya has green signal bars beside her name. Sofia has a label that reads “2 hops.” A hop is one leg of a message’s journey. If your phone can reach Maya’s, and Maya’s can reach Sofia’s, that’s a two-hop path to Sofia.

![The BLEChat Nearby screen with signal bars for some people and two or three hops for others](/images/screenshots/blechat/iphone-02.jpg "The hop count describes a route through phones. The positions of the avatars won’t tell you which way to walk.")

![A private encrypted conversation in BLEChat about meeting friends at a big tree](/images/screenshots/blechat/iphone-03.jpg "The big tree works if you both know the tree. Add a fixed landmark and a time to remove the guesswork.")

How far is two hops? You can’t work that out from the number. If the person in the middle walks off to buy water, the path may disappear. Voice calls need a direct connection between the two phones, so you might get a relayed text even when a call won’t connect.

## Would you say it to everyone in earshot?

“Has the water station behind stage two opened yet?” is a good question for Public. Anyone nearby can read public messages, and relays can carry them farther. While Sharing is on, nearby devices can also see profile details such as your name, avatar and status. You can switch Sharing off after the show. Messages already received stay on the recipients’ devices.

Save your plans for a private chat with a friend whose profile you’ve confirmed. BLEChat encrypts private messages end to end, so phones passing them along can’t read them. Here’s a message that still makes sense if it arrives a few minutes late.

> I’m just inside the north gate, under the tree by the blue information sign. I’ll wait until 7:20. If we miss each other, let’s stick to our original plan and meet at locker bank A at 8.

## Agree on that last line before the show

While everyone’s together, walk over to the lockers and make sure you all know where bank A is. Pick a time, compare names and avatars on your screens, and try sending a private message. Even if a last-minute change of plan never gets through, you’ll all know where to go.`,
    ja: `「大きな木の下にいるよ」。ライブが終わって人の波が動き始めたころ、ようやく友達のメッセージが届きました。顔を上げると、広場には大きな木が3本あります。

混み合うフェス会場では、連絡がついても、すぐに合流できるとは限りません。どの木のことなのか。メッセージを読んだころに、相手はまだそこにいるのか。知りたいことがもう少しあります。

## 「近くの人」はどのくらい近い？

[BLEChat](/ja/app/blechat) は、アプリを使っている人同士が Bluetooth で直接やりとりできるように設計されています。Wi-Fi やモバイル通信、SIM カードは不要です。直接は届かない距離でも、間に BLEChat を使っている人がいれば、そのスマホがメッセージを中継できます。

プレビューを見ると、Maya の名前の横には緑色のアンテナマーク、Sofia の横には「2 hops」とあります。ホップは、メッセージが隣の端末に渡るたびにひとつと数えます。自分のスマホから Maya のスマホへ、そこから Sofia のスマホへと届けば、合計2ホップです。

![BLEChat で周囲の利用者を表示した画面。電波の強さが表示される人と、2ホップや3ホップと表示される人がいる](/images/screenshots/blechat/iphone-02.jpg "ホップ数はメッセージの通り道を示します。アイコンの位置から相手のいる方角は分かりません。")

![BLEChat の暗号化された個別チャットで、大きな木のそばに集まる相談をしている様子](/images/screenshots/blechat/iphone-03.jpg "どの木か迷いそうなときは、動かない目印をもうひとつと、何時まで待つかを書き添えます。")

では、2ホップは何メートルでしょうか。この数字だけでは距離は分かりません。間にいる人が水を買いに行けば、さっきまでの経路が途切れることもあります。また、音声通話には2台のスマホが直接つながる必要があります。中継でメッセージが届いても、電話はつながらない場合があります。

## 周りの人に聞こえてもいい話？

「第2ステージ裏の給水所、もう開きましたか？」という質問なら、公開チャットが便利です。周囲の人が読めるうえ、中継でもっと遠くまで届くことがあります。共有をオンにしている間は、名前やアイコン、ステータスなどのプロフィールも近くの端末から見えます。終演後に共有をオフにしても、相手に届いたメッセージはその端末に残ります。

待ち合わせの詳細は、本人だと確認した相手との個別チャットへ。エンドツーエンドで暗号化されるため、中継する端末には内容が読めません。例えばこんな書き方なら、少し遅れて届いても次にどうするかが分かります。

> 北ゲートを入ってすぐ、青い案内板の横の木の下にいるよ。19時20分まで待ってるね。会えなかったら予定どおり20時にコインロッカーの A ブロックで。

## 最後の一文は、開演前に決めておく

全員がそろっているうちに、一度ロッカーの前まで行って A ブロックの場所を確かめます。集合時間を決めたら、お互いの画面で名前とアイコンを見比べ、個別メッセージを試しておきましょう。急な予定変更が伝わらなくても、みんなの帰ってくる場所が決まっています。`,
  },
} satisfies BlogPost
