import type { BlogPost } from '../../types/blog'

export default {
  slug: 'playlist-transfer-live-studio-versions',
  date: '2026-12-12',
  tags: ['design', 'music-switch'],
  title: {
    zh: '迁移歌单后，前奏里的掌声去哪了？',
    en: 'Where did the applause go when I moved my playlist?',
    ja: 'プレイリストを移したら、イントロの拍手が消えた',
  },
  excerpt: {
    zh: '从 Apple Music 搬到 YouTube Music，歌名和歌手都对，现场版却变成了录音室版。看看 Music Switch 怎么用 ISRC 找歌，哪些匹配值得亲耳听一遍。',
    en: 'A live track can turn into a studio cut between Apple Music and YouTube Music. How Music Switch uses ISRCs and which matches deserve a listen.',
    ja: 'Apple Music から YouTube Music へ。曲名も歌手も合っているのに音源が違うとき、Music Switch が使う ISRC と耳で確かめたいポイントを紹介します。',
  },
  content: {
    zh: `想象一张散步歌单。第三首开头有几秒钟掌声，歌手笑了一下，吉他才进来。换了音乐平台再听，第三首一上来就是吉他。仔细看，曲名、歌手、封面，甚至歌单里的总曲数都对。

你惦记的是台上那一声笑。对歌单迁移工具来说，最难的恰好是分清**同一首歌的不同录音**。

## 先找那一次演出

假设原来的曲目叫《北行列车（现场版）》，长 4 分 18 秒。换到另一家曲库，搜索结果里有这么三条。这里借一首虚构的歌举例。

| 候选曲目 | 时长 | 值得留意的细节 |
| --- | --- | --- |
| 北行列车 | 3:51 | 收录在首张录音室专辑 |
| 北行列车 (Live) | 4:18 | 专辑封面不同，演出年份相同 |
| 北行列车 (Live) | 4:19 | 同一轮巡演，另一座城市 |

第二条值得先听。现场录音后来被收进精选集，封面可能会换。第三条只差一秒，却可能连开场白都不一样。

[Music Switch](/zh/app/music-switch) 优先尝试用 ISRC 匹配。这个国际标准录音编码标识的是一份具体的录音。一份录音可以随不同专辑发行，沿用同一个编码。歌手第二晚再唱一遍，哪怕编曲丝毫没变，也有了另一份录音。

## 给模糊匹配留一个停顿

平台提供的信息有时缺少编码，或把演出场次写在了专辑名里。Music Switch 还会组合多个关键词搜索，并可用 AI 辅助匹配。到了审核页，结果会分成精确匹配、模糊匹配和未找到。

从 Apple Music 迁到 YouTube Music，或在网易云音乐、QQ 音乐之间搬家，都可以先挑一张短歌单试试。审核时，把时间花在这几个地方。

- **模糊匹配**里先找 Live、Acoustic、Remix 之类的字样。到目标平台试听开头和结尾，留意观众声、独白或淡出。
- **未找到**的曲目，先用歌手和主标题搜索，再加巡演年份或城市。换一个关键词往往比反复粘贴完整标题更有用。
- **精确匹配**里也挑一首最在意的歌听听。遇到版本不对的，可以在审核页手动搜索替换，再创建目标歌单。

如果目标曲库暂时没有那场演出，先留下原歌单和演出信息。等有一天又听见那声笑，你会知道自己找对了。`,

    en: `The third song on your walking playlist opens with applause. The singer laughs, then the guitar comes in. You switch music services and now the track starts on the first chord. The title, artist, artwork and even the number of songs in the playlist all look right.

It turns out you were quite attached to that laugh. Moving a playlist means finding **the particular recording** you saved.

## One song, three plausible matches

Imagine a fictional track called “Northbound Train (Live)” that runs for 4 minutes and 18 seconds. A search in the new catalog turns up three promising results.

| Track | Length | A clue in the album details |
| --- | --- | --- |
| Northbound Train | 3:51 | Debut studio album |
| Northbound Train (Live) | 4:18 | Different artwork, same concert year |
| Northbound Train (Live) | 4:19 | Same tour, different city |

Start with the second. A live recording can reappear on a compilation with different cover art. The third is just a second longer, but the singer might have told an entirely different joke that night.

[Music Switch](/en/app/music-switch) tries to match by ISRC first. An International Standard Recording Code identifies an individual recording. The same audio can keep its code across several releases. Play the same arrangement on the second night of a tour and you have another recording.

## Where a listening pass pays off

One service might leave the code out, or put the concert date in the album title. Music Switch also searches combinations of keywords and offers AI assistance. The review screen groups the results into exact matches, fuzzy matches and tracks it couldn’t find.

Try a short playlist first, whether you’re moving from Apple Music to YouTube Music or switching between NetEase Cloud Music and QQ Music. Here’s where to spend your time.

- **Fuzzy matches.** Look for words like Live, Acoustic and Remix. Play the opening and ending on the destination service. A bit of crowd noise, a spoken intro or a fade can settle a close call.
- **Missing tracks.** Search for the artist and the core title, then add a year or city. Pasting the whole title again can keep bringing up the same dead ends.
- **Exact matches.** Give one favorite a listen. If a version sounds wrong, you can search manually and replace a match on the review screen before creating the new playlist.

If the destination catalog doesn’t have that show, keep the original playlist and jot down the concert details. One day you might hear that laugh again. You’ll know you found it.`,

    ja: `散歩用のプレイリストの3曲目。拍手が数秒続き、ボーカルがふっと笑ってからギターが入る。音楽サービスを乗り換えたら、いきなりギターで始まるようになった。曲名も歌手もジャケットも、プレイリストの曲数まで合っている。

あの笑い声も好きだったのだ。プレイリストを移すときに探しているのは、**あの日の演奏を収めた音源**だ。

## 同じ曲に、候補が三つ

架空の曲「北行き列車（ライブ版）」を例にしよう。長さは4分18秒。移行先のサービスで検索すると、次の3曲が見つかった。

| 曲名 | 長さ | アルバムからわかること |
| --- | --- | --- |
| 北行き列車 | 3:51 | デビュー作のスタジオ録音 |
| 北行き列車 (Live) | 4:18 | ジャケットは違うが公演年は同じ |
| 北行き列車 (Live) | 4:19 | 同じツアーの別会場 |

まずは2曲目を聴いてみたい。ライブ音源が後からベスト盤に収録されると、ジャケットは変わる。3曲目はたった1秒の違いでも、冒頭のひと言がまるで違うかもしれない。

[Music Switch](/ja/app/music-switch) は、まず ISRC という国際標準レコーディングコードで照合する。個々の録音を識別するためのコードで、同じ音源なら複数のアルバムに収録されても同じコードを使える。翌日の公演で同じアレンジを演奏すれば、別の録音になる。

## 確認画面で少し耳を貸す

サービスによってはコードが取得できず、公演名がアルバム名にしか入っていないこともある。Music Switch では複数のキーワードを組み合わせて探し、AI による照合も利用できる。確認画面には完全一致、あいまい一致、見つからなかった曲が分かれて並ぶ。

Apple Music から YouTube Music へ移すときも、NetEase Cloud Music と QQ Music の間で移すときも、まずは短いプレイリストで試してみよう。

- **あいまい一致**では、Live、Acoustic、Remix といった表記を探す。移行先で冒頭と最後を聴いてみる。歓声や曲紹介、音の消え方が手掛かりになる。
- **見つからなかった曲**は、歌手名と曲名だけで検索してから、公演年や地名を加える。長いタイトルを何度も貼り付けるより、違う候補が見つかりやすい。
- **完全一致**でも、大好きな1曲だけは聴いておきたい。違う音源なら、プレイリストを作成する前に確認画面で手動検索して差し替えられる。

移行先であの公演が配信されていなければ、元のリストを残し、公演日と会場をメモしておこう。いつか、あの笑い声が聞こえたら、それが探していた一曲だ。`,
  },
} satisfies BlogPost
