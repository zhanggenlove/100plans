<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, ArrowUpRight, ChevronDown, Mail } from 'lucide-vue-next'
import ProductNav from '@/components/product/ProductNav.vue'
import ScreenshotGallery from '@/components/product/ScreenshotGallery.vue'
import { useProductSeo } from '@/composables/useProductSeo'
import { soluxImages, soluxPass as app, soluxScreenshots } from '@/data/solux-pass'
import type { Locale } from '@/types/product'

useProductSeo(() => app)
const { t, locale } = useI18n()
const lang = computed(() => locale.value as Locale)
const shots = computed(() => soluxScreenshots(lang.value))
const path = computed(() => '/' + lang.value + '/app/' + app.slug)
const art: Record<string, string> = { Lock: 'codes', Eye: 'dice', Cloud: 'cloud' }
const text = computed(() => ({
  en: {
    intro: 'A password manager for iPhone and iPad',
    explore: 'See the app',
    preview: 'Inside the vault',
    free: 'Up to 10 passwords across all vaults. Face ID, AutoFill, passkeys, verification codes, security checks and optional iCloud sync are included.',
    pro: 'Save unlimited passwords, build smart groups and templates, organize in batches and compare encrypted versions. Customize your home screen, generator presets and app icon.',
    purchase: 'One-time purchase in the US. No subscription. Your App Store shows the local price.',
    help: 'Support',
    guidance: 'Tell us what happened and which version of iOS you use. Never email passwords, recovery keys, codes or vault files. Hide personal details in screenshots.',
    questions: [
      ['How do I use AutoFill?', 'In Settings on your device, open General → AutoFill & Passwords. Turn on password and passkey AutoFill and choose Solux Pass. To use the separate Safari extension, enable it in both Solux Pass and Safari.'],
      ['Can I recover a forgotten master password?', 'Use your recovery key with the corresponding vault to set a new master password. Keep the key separate from your device. We cannot unlock your vault or replace a lost key.'],
      ['How do I move to a new device?', 'Make an encrypted backup first. Enable sync on your original device and wait for it to finish. With the same iCloud account, choose the iCloud vault on the new device’s welcome screen and enter your master password. Turning off sync leaves the cloud copy in place.'],
      ['How do I restore Solux Pro?', 'Sign in to the same App Store account used for the purchase. Open Solux Pro in Settings and choose Restore Purchases. Vault data and purchase history are separate.'],
    ],
  },
  zh: {
    intro: '为 iPhone 和 iPad 设计的密码管理器',
    explore: '查看应用截图',
    preview: '浏览应用界面',
    free: '所有保险库合计可保存 10 个密码。Face ID、自动填充、通行密钥、动态验证码、安全检查和可选的 iCloud 同步均可免费使用。',
    pro: '不限密码数量。使用智能分组和个人模板，批量整理项目，对比加密历史版本。还可定制首页、生成器预设与应用图标。',
    purchase: '美国区一次买断，无订阅。其他地区价格以当地 App Store 为准。',
    help: '使用帮助与反馈',
    guidance: '请说明遇到的问题和系统版本。不要发送密码、恢复密钥、验证码或保险库文件。附图前请遮住个人信息。',
    questions: [
      ['如何开启自动填充？', '打开系统「设置 → 通用 → 自动填充与密码」，启用自动填充密码和通行密钥，选择 Solux Pass。若使用独立的 Safari 扩展，还需在 Solux Pass 和 Safari 设置中分别开启。'],
      ['忘了主密码怎么办？', '使用与当前保险库匹配的恢复密钥重设主密码。建议将恢复密钥和设备分开保管。我们无法替你解锁保险库或补发遗失的密钥。'],
      ['换设备时如何迁移？', '先导出加密备份，再在旧设备开启同步并等待完成。新设备登录同一 iCloud 账户，在欢迎页选择「使用 iCloud 中的保险库」，输入主密码。关闭同步后，云端副本仍会保留。'],
      ['如何恢复 Solux Pro？', '使用购买时的 App Store 账户登录，在应用设置中进入 Solux Pro，选择「恢复购买」。购买记录和保险库数据分别管理。'],
    ],
  },
  ja: {
    intro: 'iPhone と iPad のためのパスワード管理アプリ',
    explore: 'アプリの画面を見る',
    preview: '保管庫の中を見てみる',
    free: '保管庫全体でパスワードを10件まで保存できます。Face ID、自動入力、パスキー、確認コード、セキュリティチェック、任意の iCloud 同期も無料です。',
    pro: 'パスワードの保存件数が無制限に。スマートグループ、独自のテンプレート、一括整理、暗号化した履歴の比較を使えます。ホーム画面、生成設定、アイコンのカスタマイズにも対応します。',
    purchase: '米国での買い切り価格です。定期購読はありません。各地域の価格は App Store でご確認ください。',
    help: 'サポート',
    guidance: '発生した問題と OS のバージョンをお知らせください。パスワード、復旧キー、確認コード、保管庫のファイルは送らず、画像の個人情報は隠してください。',
    questions: [
      ['自動入力を有効にするには？', '端末の「設定 → 一般 → 自動入力とパスワード」で、パスワードとパスキーの自動入力をオンにし、Solux Pass を選びます。別途 Safari 機能拡張を使う場合は Solux Pass と Safari の両方で有効にします。'],
      ['マスターパスワードを忘れたら？', 'その保管庫に対応する復旧キーで、マスターパスワードを再設定できます。復旧キーは端末と別に保管してください。開発者は保管庫のロック解除や紛失したキーの再発行はできません。'],
      ['機種変更の手順は？', 'まず暗号化バックアップを保存します。旧端末で同期を有効にし、完了を待ちます。新端末では同じ iCloud アカウントを使い、開始画面で iCloud の保管庫を選んでマスターパスワードを入力します。同期をオフにしてもクラウド上のコピーは残ります。'],
      ['Solux Pro の購入を復元するには？', '購入時と同じ App Store アカウントにサインインし、アプリの設定で Solux Pro を開き、購入を復元します。購入履歴と保管庫のデータは別に管理されます。'],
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
