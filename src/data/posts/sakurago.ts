import type { BlogPost } from '../../types/blog'

export default {
  slug: 'japanese-vocabulary-fsrs-aku-hiraku',
  date: '2026-12-12',
  tags: ['practice', 'sakurago'],
  title: {
    zh: '同一个「開く」，为什么读了十遍还会念错？',
    en: 'One kanji, two readings. How would you say 開く?',
    ja: '「開く」は「あく」？「ひらく」？ 例文で覚える日本語',
  },
  excerpt: {
    zh: '试着读两句日语，再用桜語的例句、语音复习和 FSRS 间隔重复，给容易混淆的「あく」与「ひらく」各留一个能想起来的场景。',
    en: 'Practice あく and ひらく with two short sentences. Use Sakurago’s audio review, Markdown notes and FSRS spaced repetition to revisit tricky readings.',
    ja: '「開く」の読み方を二つの短い文で練習。桜語の音声、Markdown ノート、FSRS の間隔反復を使い、場面ごとに思い出せるようにします。',
  },
  content: {
    zh: `先别往下滑。假设你在车站，广播响了。试着把下面两句话读出声来。

> まもなくドアが開きます。
>
> 駅前で小さな古本市を開きます。

第一句，车门马上要开了。第二句，我们要在站前办一场小小的旧书市集。两句末尾写得一模一样，念出来却不一样。

## 把汉字前面的几个字留住

电车的广播里，常听到「ドアが**あきます**」。说到举办市集，就读「古本市を**ひらきます**」。如果复习卡片的正面只剩下「開く」，哪一种读音都可能合理。

有个容易踩的坑。刚发现这里一个用「が」、另一个用「を」，就想把助词当成开关。试试「花が開く」。说花瓣舒展开来，常读「はなが**ひらく**」。门也可以用「ひらく」。助词能提供线索，最后还是得听一句话在说什么。

在 [桜語](/zh/app/sakurago) 里，可以从 JLPT 词库挑出正在学的词，用例句和 Markdown 笔记给它留两条很短的提示。

- **车厢里**　门开了，我要下车。ドアがあく。
- **站前广场**　这周日，我们办旧书市集。古本市をひらく。

如果用 AI 生成例句，挑一句你能想象自己说出口的。遇到不确定的多音字，先查词典或听可靠的原声，再留下来。

## 到下一次复习，先给自己两秒钟

桜語用 FSRS v4.5 根据复习记录安排下次见面的时间。它知道你上次怎么评价自己的回忆，却不知道你是看着「開く」想起了读音，还是听到语音之后才觉得耳熟。

![桜語网页版首页下方分别列出今日已复习、待复习、记忆强度和经验值](/images/screenshots/sakurago-web-01.png "桜語首页示例中，今天已复习 23 个词，还有 8 个待复习。先在这 8 个词里试试。")

看见例句，停两秒，先自己念一遍，再听语音。多音字也可能被合成语音读错，和词典有出入时先核对。这一轮只想起意思却没读出来，就在笔记里把卡住的半句话标出来。下次打开它，先遮住假名试一遍。

最后一题，把地点换了。

> 来月、図書館で写真展を開きます。

下个月在图书馆办摄影展。要是你脑海里浮现出站前那场旧书市集，嘴里念出了「ひらきます」，那两条笔记就派上用场了。`,

    en: `Before you scroll, try reading these two sentences aloud. Imagine you’re at a railway station.

> まもなくドアが開きます。
>
> 駅前で小さな古本市を開きます。

The doors are about to open. We’re holding a small secondhand book fair outside the station. Both sentences end with the same four written characters. They sound different.

## Keep a few words to the left

On a train you’ll often hear ドアが**あきます**. When someone announces the fair, it’s 古本市を**ひらきます**. Put only 開く on the front of a flashcard and either reading could be reasonable.

Tempted to let the particles が and を decide for you? Try 花が開く. When petals unfurl, you’ll often hear はなが**ひらく**. Even a door can take ひらく. The particle helps, but the scene matters too.

In [Sakurago](/en/app/sakurago), take a word from the JLPT deck you’re working through. Keep two short cues in a Markdown note alongside your example sentences.

- **On the train.** The doors open at my stop. ドアがあく。
- **Outside the station.** We’re holding a used book fair on Sunday. 古本市をひらく。

If you generate examples with AI, keep one you can imagine saying out loud. Check an unfamiliar reading against a dictionary or a reliable recording before you save it.

## Give yourself two seconds at the next review

Sakurago uses FSRS v4.5 to schedule reviews from your history. It can work with the rating you gave your last attempt. It can’t tell whether you recalled a reading on sight or recognized it after hearing it.

![The Sakurago web page shows words reviewed today, pending reviews, memory strength and XP](/images/screenshots/sakurago-web-01.png "The example on Sakurago’s home page shows 23 words reviewed and eight left. Try the exercise with one of those eight.")

Read the sentence silently, pause, then say it before you listen to the audio. Speech synthesis can stumble over ambiguous readings too, so check anything unexpected. If you knew the meaning but couldn’t say the word, mark just the phrase that tripped you up. Cover the kana next time.

One last try, in a different place.

> 来月、図書館で写真展を開きます。

We’re holding a photo exhibition at the library next month. If the book fair came to mind and you said ひらきます, those two lines in your notebook just earned their keep.`,

    ja: `駅にいるつもりで、次の二つの文を声に出して読んでみてほしい。

> まもなくドアが開きます。
>
> 駅前で小さな古本市を開きます。

どちらも最後の四文字は「開きます」。でも、車内アナウンスと古本市のお知らせでは、聞こえてくる音が違う。

## 漢字の手前を少し残す

電車では「ドアが**あきます**」とよく耳にする。古本市を開催するなら「古本市を**ひらきます**」だ。単語カードに「開く」とだけ書いてあったら、どちらを答えてもおかしくない。

「が」の後なら「あく」、「を」の後なら「ひらく」と覚えたくなる。そこで「花が開く」を読んでみよう。花びらが広がる様子なら「はなが**ひらく**」が自然だ。ドアにも「ひらく」を使うことがある。助詞を手掛かりにしながら、場面まで思い浮かべたい。

[桜語](/ja/app/sakurago) の JLPT 単語帳で、今勉強している語を一つ選んでみよう。例文と一緒に Markdown ノートに残すのは、こんな短いメモでいい。

- **車内**　降りる駅に着いた。ドアがあく。
- **駅前広場**　今度の日曜、古本市をひらく。

AI で例文を作るなら、自分でも口にしそうなものを一つ選ぶ。読み方に迷ったら、辞書や実際の音声で確かめてから書き留めよう。

## 次の復習で、二秒待つ

桜語では FSRS v4.5 が復習の履歴をもとに次の復習時期を決める。前回の自己評価は記録に残る。でも、文字を見て自分で読めたのか、音声を聞いて思い出したのかは、自分にしかわからない。

![桜語のウェブページ。今日の復習数、復習待ち、記憶の強さ、経験値が並ぶ](/images/screenshots/sakurago-web-01.png "トップページの例では、今日復習したのは23語、残りは8語。そのうちの一つで試してみよう。")

例文を見て二秒待つ。自分で声に出してから音声を聞く。合成音声も読み分けを間違えることがあるので、気になったら辞書で確かめたい。意味はわかったのに読めなかったら、つまずいた箇所だけノートに印をつける。次回はふりがなを隠して読んでみよう。

最後に、場所を変えてもう一問。

> 来月、図書館で写真展を開きます。

駅前の古本市が頭に浮かんで「ひらきます」と読めたら、あの二行のメモが役に立ったことになる。`,
  },
} satisfies BlogPost
