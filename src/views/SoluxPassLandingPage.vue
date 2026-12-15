<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, ArrowUpRight, ChevronDown, Mail } from 'lucide-vue-next'
import ProductNav from '@/components/product/ProductNav.vue'
import ScreenshotGallery from '@/components/product/ScreenshotGallery.vue'
import { useProductSeo } from '@/composables/useProductSeo'
import { soluxImages, soluxMacScreenshots, soluxPass as app, soluxScreenshots } from '@/data/solux-pass'
import type { Locale } from '@/types/product'

useProductSeo(() => app)
const { t, locale } = useI18n()
const lang = computed(() => locale.value as Locale)
const shots = computed(() => soluxScreenshots(lang.value))
const macShots = computed(() => soluxMacScreenshots(lang.value))
const path = computed(() => '/' + lang.value + '/app/' + app.slug)
const art: Record<string, string> = { Lock: 'codes', Eye: 'dice', Cloud: 'cloud' }
const text = computed(() => ({
  en: {
    intro: 'A password manager for iPhone and iPad',
    explore: 'See the app',
    preview: 'Inside the iPhone app',
    mac: {
      link: 'Mac preview',
      status: 'Mac app in testing · macOS 15+',
      title: 'Save a login as you sign up',
      body: 'Open Solux Pass in Safari on your Mac. Generate and save a password for a new account or update an existing login. Next time, find it in the menu bar without leaving your work.',
      keys: ['Search', 'Generate', 'Lock'],
      note: 'Screens show sample data. The Mac app is still in testing.',
    },
    free: 'Up to 10 passwords across all vaults. Face ID, AutoFill, passkeys, verification codes, security checks and optional iCloud sync are included.',
    pro: 'Save unlimited passwords. On iPhone and iPad you can also create smart groups and templates, organize items in batches, compare encrypted versions and customize your home screen, generator presets and app icon.',
    purchase: 'One-time purchase in the US. No subscription. Your App Store shows the local price.',
    help: 'Support',
    guidance: 'Tell us what happened and include your app and operating system versions. Never email passwords, recovery keys, codes or vault files. Hide personal details in screenshots.',
    questions: [
      ['How do I use AutoFill?', 'In Settings on your device, open General → AutoFill & Passwords. Turn on password and passkey AutoFill and choose Solux Pass. To use the separate Safari extension, enable it in both Solux Pass and Safari.'],
      ['Can I recover a forgotten master password?', 'Use your recovery key with the corresponding vault to set a new master password. Keep the key separate from your device. We cannot unlock your vault or replace a lost key.'],
      ['How do I move to a new device?', 'Make an encrypted backup first. Enable sync on your original device and wait for it to finish. With the same iCloud account, choose the iCloud vault on the new device’s welcome screen and enter your master password. Turning off sync leaves the cloud copy in place.'],
      ['How do I try my iPhone vault on a Mac?', 'Use a separate test account with sample data. Back up and sync the iPhone vault first. On the Mac welcome screen, open the existing iCloud vault with the same iCloud account and master password. Both builds must use the same iCloud environment. Two independently created vaults cannot merge.'],
      ['Does saving a password in Safari change it on the website?', 'On Mac, check the HTTPS address and save or update the login in the extension. Return to the website to submit the form yourself. If the site rejects your new password, update the entry in Solux Pass.'],
      ['Can I change the language just on Mac?', 'Press ⌘, and open App Language in Settings. Pick one of 12 languages or follow the system. Reopen the extensions to see the change. Your other devices keep their own language.'],
      ['How do I restore Solux Pro?', 'Use the App Store account that made the purchase. In Settings, open Solux Pro and choose Restore Purchases. Availability depends on the platform and the product offered by Apple. Test purchases do not carry over to the App Store.'],
    ],
  },
  zh: {
    intro: '为 iPhone 和 iPad 设计的密码管理器',
    explore: '查看应用截图',
    preview: '看看 iPhone 上的保险库',
    mac: {
      link: '预览 Mac 版',
      status: 'Mac 版测试中 · macOS 15+',
      title: '在 Mac 上注册，随手存好密码',
      body: '注册时，在 Safari 中打开 Solux Pass，生成新密码并保存。改密码时，也能直接更新已有账号。下次用到它，在菜单栏搜一下就能找到。',
      keys: ['搜索', '生成密码', '锁定'],
      note: '画面使用演示数据，Mac 版仍在测试中。',
    },
    free: '所有保险库合计可保存 10 个密码。Face ID、自动填充、通行密钥、动态验证码、安全检查和可选的 iCloud 同步均可免费使用。',
    pro: '不限密码数量。在 iPhone 和 iPad 上，还能使用智能分组和个人模板，批量整理项目，对比加密历史版本，定制首页、生成器预设与应用图标。',
    purchase: '美国区一次买断，无订阅。其他地区价格以当地 App Store 为准。',
    help: '使用帮助与反馈',
    guidance: '请说明遇到的问题、应用版本和系统版本。不要发送密码、恢复密钥、验证码或保险库文件。附图前请遮住个人信息。',
    questions: [
      ['如何开启自动填充？', '打开系统「设置 → 通用 → 自动填充与密码」，启用自动填充密码和通行密钥，选择 Solux Pass。若使用独立的 Safari 扩展，还需在 Solux Pass 和 Safari 设置中分别开启。'],
      ['忘了主密码怎么办？', '使用与当前保险库匹配的恢复密钥重设主密码。建议将恢复密钥和设备分开保管。我们无法替你解锁保险库或补发遗失的密钥。'],
      ['换设备时如何迁移？', '先导出加密备份，再在旧设备开启同步并等待完成。新设备登录同一 iCloud 账户，在欢迎页选择「使用 iCloud 中的保险库」，输入主密码。关闭同步后，云端副本仍会保留。'],
      ['如何在 Mac 上测试与 iPhone 同步？', '请用独立测试账号和虚构数据。先备份 iPhone 上的测试库并完成同步。Mac 登录同一 iCloud 账号，在欢迎页选择「使用 iCloud 中的保险库」，输入原主密码。两端需要使用同一 iCloud 环境。分别新建的保险库无法合并。'],
      ['在 Safari 保存新密码，网站上的密码也会改吗？', '在 Mac 上先核对 HTTPS 网址，再通过扩展新增或更新登录信息。保存后仍需返回网站，手动提交注册或改密表单。如果网站拒绝了新密码，记得同步修正库里的记录。'],
      ['可以只把 Mac 版切换到中文吗？', '按 ⌘, 打开「设置 → 应用语言」。日语系统下选择「設定 → アプリの言語 → 简体中文」。共支持 12 种语言，也可跟随系统。重新打开扩展即可看到变化，其他设备不受影响。'],
      ['如何恢复 Solux Pro？', '登录原购买时的 App Store 账户，在应用设置中进入 Solux Pro，选择「恢复购买」。跨平台恢复取决于 Apple 在该平台提供的商品和账户购买记录。测试购买不会转为正式购买。'],
    ],
  },
  ja: {
    intro: 'iPhone と iPad のためのパスワード管理アプリ',
    explore: 'アプリの画面を見る',
    preview: 'iPhone の保管庫を見る',
    mac: {
      link: 'Mac 版を見る',
      status: 'Mac 版テスト中 · macOS 15+',
      title: 'Mac での登録と同時にパスワードを保存',
      body: 'Safari で Solux Pass を開き、新しいパスワードを作って保存。既存のログイン情報も更新できます。次に使うときは、メニューバーからすぐに検索できます。',
      keys: ['検索', 'パスワード生成', 'ロック'],
      note: '画面はサンプルデータを使用しています。Mac 版はテスト中です。',
    },
    free: '保管庫全体でパスワードを10件まで保存できます。Face ID、自動入力、パスキー、確認コード、セキュリティチェック、任意の iCloud 同期も無料です。',
    pro: 'パスワードの保存件数が無制限に。iPhone と iPad では、スマートグループ、独自のテンプレート、一括整理、暗号化した履歴の比較に加え、ホーム画面、生成設定、アイコンのカスタマイズもできます。',
    purchase: '米国での買い切り価格です。定期購読はありません。各地域の価格は App Store でご確認ください。',
    help: 'サポート',
    guidance: '発生した問題とアプリ、OS のバージョンをお知らせください。パスワード、復旧キー、確認コード、保管庫のファイルは送らず、画像の個人情報は隠してください。',
    questions: [
      ['自動入力を有効にするには？', '端末の「設定 → 一般 → 自動入力とパスワード」で、パスワードとパスキーの自動入力をオンにし、Solux Pass を選びます。別途 Safari 機能拡張を使う場合は Solux Pass と Safari の両方で有効にします。'],
      ['マスターパスワードを忘れたら？', 'その保管庫に対応する復旧キーで、マスターパスワードを再設定できます。復旧キーは端末と別に保管してください。開発者は保管庫のロック解除や紛失したキーの再発行はできません。'],
      ['機種変更の手順は？', 'まず暗号化バックアップを保存します。旧端末で同期を有効にし、完了を待ちます。新端末では同じ iCloud アカウントを使い、開始画面で iCloud の保管庫を選んでマスターパスワードを入力します。同期をオフにしてもクラウド上のコピーは残ります。'],
      ['Mac で iPhone との同期を試すには？', '専用のテストアカウントと架空のデータを使います。iPhone のテスト用保管庫をバックアップして同期します。Mac で同じ iCloud アカウントにサインインし、開始画面で iCloud の保管庫を選び、元のマスターパスワードを入力します。同じ iCloud 環境が必要です。別々に作った保管庫は統合できません。'],
      ['Safari で保存するとサイトのパスワードも変わりますか？', 'Mac で HTTPS のアドレスを確認し、機能拡張でログイン情報を追加または更新します。保存後にサイトに戻り、登録や変更のフォームをご自身で送信してください。サイトが新しいパスワードを受け付けなかった場合は、保管庫の記録も修正してください。'],
      ['Mac 版だけ言語を切り替えられますか？', '⌘, を押して「設定 → アプリの言語」を開くと、12言語から選択するか、システムの言語に合わせられます。機能拡張には次に開いたときに反映されます。他の端末には影響しません。'],
      ['Solux Pro の購入を復元するには？', '購入時と同じ App Store アカウントで、設定の Solux Pro から購入を復元します。別のプラットフォームで復元できるかは Apple の商品提供状況と購入履歴によります。テスト購入は本番には引き継がれません。'],
    ],
  },
})[lang.value])
</script>

<template>
  <article class="wrap solux">
    <ProductNav :slug="app.slug" />
    <div class="hero">
      <div class="intro">
        <img :src="app.icon" class="app-icon" width="88" height="88" alt="" />
        <h1>{{ app.name }}</h1>
        <p class="subtitle">{{ text.intro }}</p>
        <p>{{ app.description[lang] }}</p>
        <div class="actions">
          <a v-if="app.status === 'released'" :href="app.appStoreUrl" class="button">
            {{ t('product.download') }} <ArrowUpRight :size="17" aria-hidden="true" />
          </a>
          <router-link v-else :to="path + '#screenshots'" class="button">
            {{ text.explore }} <ArrowDown :size="17" aria-hidden="true" />
          </router-link>
          <router-link :to="path + '#mac'">{{ text.mac.link }} <ArrowDown :size="16" aria-hidden="true" /></router-link>
          <router-link :to="path + '#support'">{{ text.help }}</router-link>
        </div>
        <p class="availability">
          <template v-if="app.status === 'coming-soon'">{{ t('product.comingSoon') }} · </template>
          {{ app.meta.requirements }}
        </p>
      </div>
      <div class="art">
        <img class="phone" :src="shots[0].url" :alt="shots[0].alt" fetchpriority="high" />
        <img class="key" :src="soluxImages + 'key.webp'" width="114" height="114" alt="" />
        <img class="shield" :src="soluxImages + 'shield.webp'" width="100" height="100" alt="" />
      </div>
    </div>
    <section class="features" :aria-label="t('product.features')">
      <div v-for="feature in app.features" :key="feature.icon">
        <img :src="soluxImages + art[feature.icon] + '.webp'" alt="" width="80" height="80" />
        <h2>{{ feature.title[lang] }}</h2>
        <p>{{ feature.description[lang] }}</p>
      </div>
    </section>
    <section id="mac" aria-labelledby="mac-title">
      <div>
        <p class="status">{{ text.mac.status }}</p>
        <h2 id="mac-title">{{ text.mac.title }}</h2>
        <p>{{ text.mac.body }}</p>
        <ul class="shortcuts">
          <li v-for="(shortcut, i) in ['⌘F', '⇧⌘G', '⌘L']" :key="shortcut">
            <kbd>{{ shortcut }}</kbd>{{ text.mac.keys[i] }}
          </li>
        </ul>
      </div>
      <figure>
        <ScreenshotGallery :key="lang" :screenshots="macShots" :name="app.name" />
        <figcaption class="fine">{{ text.mac.note }}</figcaption>
      </figure>
    </section>
    <section id="screenshots">
      <h2>{{ text.preview }}</h2>
      <ScreenshotGallery :key="lang" :screenshots="shots" :name="app.name" />
    </section>
    <section class="plans" :aria-label="t('product.pricing')">
      <div>
        <h2>{{ t('product.free') }}</h2>
        <p>{{ text.free }}</p>
      </div>
      <div class="pro">
        <h2>Solux Pro <span>US{{ app.pricing.items?.[0].price }}</span></h2>
        <p>{{ text.pro }}</p>
        <p class="fine">{{ text.purchase }}</p>
      </div>
    </section>
    <section id="support">
      <div>
        <h2>{{ text.help }}</h2>
        <a class="mail" href="mailto:zhanggenlove@gmail.com?subject=Solux%20Pass"><Mail :size="18" aria-hidden="true" />zhanggenlove@gmail.com</a>
        <p>{{ text.guidance }}</p>
      </div>
      <div>
        <details v-for="[title, answer] in text.questions" :key="title">
          <summary>{{ title }} <ChevronDown :size="18" aria-hidden="true" /></summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </section>
    <nav class="legal" :aria-label="t('product.legal')">
      <router-link v-for="doc in ['privacy', 'terms']" :key="doc" :to="path + '/' + doc">
        {{ t('product.' + doc) }} <ArrowUpRight :size="15" aria-hidden="true" />
      </router-link>
    </nav>
  </article>
</template>

<style scoped>
.solux {
  --rust: #a4381d;
  --tile: #fff6e9;
  --peach: #ffd9b7;
  --space: clamp(3rem, 6.5vw, 6rem);
  --radius: clamp(1.4rem, 3vw, 2.5rem);
  padding-bottom: var(--space);
}
.dark .solux { --rust: #ffaf8b; --tile: #302824; --peach: #61351e; }
h1, h2 { font-family: var(--serif); font-weight: 540; line-height: 1.12; text-wrap: balance; }
h1 { font-size: clamp(3.5rem, 6.9vw, 6.8rem); letter-spacing: -.055em; margin: 1.75rem 0 .4rem; }
h2 { font-size: clamp(2rem, 3.6vw, 3.3rem); letter-spacing: -.035em; }
p { color: var(--muted); line-height: 1.72; text-wrap: pretty; }
.hero {
  display: grid;
  grid-template-columns: 1.13fr 1fr;
  align-items: center;
  gap: 1rem;
  margin: 1.25rem 0 1.5rem;
  padding: clamp(2.25rem, 5vw, 4.75rem);
  border-radius: var(--radius);
  background: radial-gradient(ellipse at 88% 95%, var(--peach), transparent 66%), var(--tile);
}
.hero p { font-size: clamp(1rem, 1.35vw, 1.16rem); }
.hero .subtitle { font-size: clamp(1.15rem, 1.65vw, 1.5rem); color: var(--rust); line-height: 1.4; text-wrap: balance; margin-bottom: 1.25rem; font-weight: 550; }
.app-icon { box-shadow: 0 14px 24px -14px #77300f61, 0 1px 4px #80380914; }
.actions, .legal, a { display: flex; align-items: center; gap: .55rem; }
.actions, .legal { flex-wrap: wrap; gap: .5rem 1.7rem; font-weight: 600; }
.actions { margin: 2rem 0 .9rem; }
a { min-height: 44px; color: var(--rust); }
a:hover { text-decoration: underline; text-underline-offset: .28em; }
.button { padding: .8rem 1.4rem; background: #b43e20; color: white; border-radius: 2rem; }
.button:hover { background: #942f16; text-decoration: none; }
.hero .availability, .fine { font-size: .875rem; }
.art { position: relative; display: grid; place-items: center; }
.phone {
  width: min(59%, 265px);
  aspect-ratio: .46;
  border-radius: 15% / 7%;
  transform: rotate(5deg);
  box-shadow: 0 0 0 5px #fffbf4, 0 0 0 7px #e5c4ab, 0 30px 44px -12px #79361452, 0 4px 10px #79361452;
}
.key, .shield { position: absolute; filter: drop-shadow(0 12px 10px #74361427); }
.key { width: 25%; left: -4%; bottom: 10%; transform: rotate(-14deg); }
.shield { width: 24%; right: -3%; top: 11%; transform: rotate(9deg); }
.features, .plans, #support { display: grid; gap: clamp(.9rem, 1.8vw, 1.5rem); }
.features { grid-template-columns: repeat(3, 1fr); }
.features div, .plans div { background: var(--surface); padding: clamp(1.35rem, 2.6vw, 2.25rem); border-radius: calc(var(--radius) * .75); box-shadow: inset 0 0 0 1px var(--line); }
.features h2 { font-size: clamp(1.42rem, 2.15vw, 1.95rem); line-height: 1.25; margin: 1.3rem 0 .75rem; }
.features p { font-size: .99rem; }
#mac {
  display: grid;
  align-items: center;
  gap: clamp(1.25rem, 3vw, 2.75rem);
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  background: radial-gradient(ellipse at 95% 95%, var(--peach), transparent 63%), var(--tile);
  margin-top: var(--space);
  padding: clamp(1.35rem, 3.5vw, 3.5rem);
  border-radius: var(--radius);
}
.status { color: var(--rust); font-size: .92rem; font-weight: 650; }
#mac h2 { margin: 1rem 0 1.25rem; line-height: 1.2; font-size: clamp(1.75rem, 3vw, 2.9rem); }
.shortcuts, .shortcuts li { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; }
.shortcuts { gap: .65rem 1rem; font-size: .86rem; margin-top: 1.4rem; }
kbd { padding: .25rem .48rem; background: var(--surface); border: 1px solid var(--line); border-bottom-width: 3px; border-radius: .5rem; font: 600 .94rem var(--font-sans); }
figcaption { margin-top: 1rem; text-align: center; color: var(--muted); }
#screenshots, #support { padding-top: var(--space); }
#screenshots h2 { margin-bottom: 1.7rem; }
.plans { grid-template-columns: 1fr 1.4fr; margin: var(--space) 0 0; }
.plans h2 { font-size: clamp(1.85rem, 2.7vw, 2.5rem); display: flex; flex-wrap: wrap; align-items: baseline; gap: .4em; }
.plans p { margin-top: 1rem; }
.plans .pro { background: linear-gradient(110deg, var(--tile) 40%, var(--peach)); box-shadow: none; }
.pro span { color: var(--rust); font: 600 .57em var(--font-sans); letter-spacing: -.02em; }
#support { grid-template-columns: 4fr 6fr; gap: 8%; }
.mail { margin-block: 1rem .5rem; width: fit-content; font-weight: 600; overflow-wrap: anywhere; }
details { border-block-start: 1px solid var(--line); }
details:last-child { border-block-end: 1px solid var(--line); }
summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 1.35rem; font-weight: 600; }
summary::-webkit-details-marker { display: none; }
details[open] svg { transform: rotate(180deg); }
details p { padding-bottom: 1.35rem; }
.legal { margin-top: 2rem; font-size: .95rem; }
@media (max-width: 900px) {
  #mac { grid-template-columns: minmax(0, 1fr); }
  .features > div { padding: 1.2rem; }
  .features img { width: 62px; }
  .app-icon { width: 70px; }
  .actions { gap: .6rem 1rem; }
  .button { padding-inline: 1.1rem; }
}
@media (max-width: 760px) {
  .hero, .features, .plans, #support { grid-template-columns: 1fr; }
  .hero { margin-top: .6rem; padding: clamp(1.4rem, 6vw, 3rem); gap: 2rem; }
  .hero .subtitle { font-size: 1.1rem; }
  .hero .availability { font-size: .8rem; }
  .art { width: min(100%, 360px); margin: .5rem auto 1rem; }
  .key { left: -2%; }
  .features > div { display: grid; grid-template-columns: 54px 1fr; gap: .6rem 1rem; }
  .features img { grid-row: span 2; }
  .features h2 { margin: 0; font-size: 1.35rem; }
  .features p { font-size: .95rem; }
  #support { gap: 1.6rem; }
}
@media (max-width: 420px) {
  h1 { font-size: 12vw; margin-top: 1.4rem; }
  .actions { margin-top: 1.3rem; font-size: .92rem; }
  .features p { grid-column: 1 / -1; }
  .features img { grid-row: auto; }
  .features h2 { align-self: center; }
}
</style>
