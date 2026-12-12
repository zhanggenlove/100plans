<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Plus, type LucideIcon } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import ProductHuntBadge from '@/components/ProductHuntBadge.vue'
import ProductNav from '@/components/product/ProductNav.vue'
import { useProduct } from '@/composables/useProduct'
import { SITE_BASE, useProductJsonLd, useSeoMeta } from '@/composables/useSeoMeta'
import LandingActions from './LandingActions.vue'

const props = defineProps<{
  slug: 'music-switch' | 'zzzappy'
  details: LucideIcon[]
}>()

const music = props.slug === 'music-switch'
const prefix = music ? 'ms' : 'zzzappy'
const icon = music ? '/images/apps/music-switch-hd.png' : '/images/apps/zzzappy-icon-hd.png'
const featureKey = music ? 'ms.feat' : 'zzzappy.moreF'
const { t, locale } = useI18n()
const { product, localized } = useProduct(props.slug)
const title = computed(() => music ? t('ms.appName') : 'Zzzappy')
const faq = ref<number | null>(null)
const badgeFailed = ref(false)

useSeoMeta(() => ({
  title: `${title.value} — ${t(`${prefix}.tagline`)}`,
  description: localized.value?.description,
}))

useProductJsonLd(() => {
  const item = localized.value
  if (!item) return null
  return {
    name: item.name,
    description: item.description,
    platforms: item.platforms,
    url: `${SITE_BASE}/${locale.value}/app/${item.slug}`,
    icon: `${SITE_BASE}${item.icon}`,
    price: item.pricing.type === 'free' ? 0 : item.pricing.items?.at(-1)?.price.replace(/^\$/, ''),
  }
})
</script>

<template>
  <article v-if="product" class="edition wrap">
    <ProductNav :slug="slug" />

    <header class="opening">
      <div class="intro">
        <div class="byline">
          <img :src="icon" width="62" height="62" alt="" class="app-icon" />
          <ul>
            <li v-for="n in 3" :key="n">{{ t(`${prefix}.badge${n}`) }}</li>
          </ul>
        </div>
        <h1>{{ title }}</h1>
        <p class="tagline">{{ t(`${prefix}.tagline`) }}</p>
        <p class="subtitle">{{ t(`${prefix}.subtitle`) }}</p>
        <LandingActions :product="product" />
      </div>
      <div class="artwork"><slot name="demo" /></div>
    </header>

    <slot />

    <section class="spread">
      <h2>{{ t(music ? 'ms.featTitle' : 'zzzappy.moreTitle') }}</h2>
      <ul class="details" :class="{ music }">
        <li v-for="(iconComponent, i) in details" :key="i">
          <component :is="iconComponent" :size="23" :stroke-width="1.6" />
          <h3>{{ t(`${featureKey}${i + 1}`) }}</h3>
          <p class="copy">{{ t(`${featureKey}${i + 1}d`) }}</p>
        </li>
      </ul>
    </section>

    <section class="spread columns">
      <div>
        <h2>{{ t(`${prefix}.pricingTitle`) }}</h2>
        <p class="copy mt-4">{{ t(music ? 'ms.pricingDesc' : 'zzzappy.pricingTrial') }}</p>
        <LandingActions class="mt-6" :product="product" />
      </div>
      <slot name="pricing" />
    </section>

    <section class="spread columns">
      <h2>{{ t(`${prefix}.faqTitle`) }}</h2>
      <div class="faq">
        <div v-for="n in 5" :key="n" class="entry">
          <h3>
            <button
              type="button"
              :aria-expanded="faq === n"
              :aria-controls="`answer-${n}`"
              @click="faq = faq === n ? null : n"
            >
              {{ t(`${prefix}.faq${n}q`) }}
              <Plus :size="20" />
            </button>
          </h3>
          <div :id="`answer-${n}`" class="answer" :inert="faq !== n" :aria-hidden="faq !== n">
            <div><p class="copy">{{ t(`${prefix}.faq${n}a`) }}</p></div>
          </div>
        </div>
      </div>
    </section>

    <section class="closing">
      <img :src="icon" width="58" height="58" alt="" class="app-icon" />
      <h2>{{ t(`${prefix}.ctaTitle`) }}</h2>
      <LandingActions class="justify-center" :product="product" closing />
    </section>
    <footer class="legal">
      <div class="flex flex-wrap items-center gap-6">
        <router-link v-for="page in ['privacy', 'terms']" :key="page" :to="`/${locale}/app/${slug}/${page}`">
          {{ t(`product.${page}`) }}
        </router-link>
      </div>
      <div @error.capture="badgeFailed = true">
        <ProductHuntBadge v-if="!badgeFailed" :slug="slug" :post-id="music ? '1107592' : '1110934'" theme="neutral" />
        <a v-else :href="`https://www.producthunt.com/posts/${slug}`" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1">
          Product Hunt <ArrowUpRight :size="15" />
        </a>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.edition { padding-bottom: 18px; color: var(--ink); }
.edition :deep(h2), h1 {
  font-family: var(--serif);
  font-weight: 500;
  line-height: 1.12;
  text-wrap: balance;
  letter-spacing: -.035em;
}
.edition :deep(h2) { font-size: clamp(30px, 3.5vw, 48px); }
.edition :deep(h3) { font-size: 17px; line-height: 1.45; font-weight: 600; }
.edition :deep(.copy), .subtitle { font-size: 15px; line-height: 1.75; color: var(--muted); }
.edition :deep(.spread) {
  padding-block: clamp(44px, 6vw, 90px);
  border-top: 1px solid var(--line);
}
.edition :deep(.columns) {
  display: grid;
  grid-template-columns: .84fr 1.16fr;
  gap: clamp(32px, 7vw, 112px);
  align-items: start;
}
.legal { font-size: 13px; color: var(--muted); }
.legal a { transition: color .2s; }
.legal a:hover { color: var(--ink); }
.opening {
  display: grid;
  grid-template-columns: 1fr 1.07fr;
  gap: clamp(32px, 5vw, 78px);
  align-items: center;
  padding-block: clamp(22px, 3vw, 46px) clamp(48px, 6.5vw, 98px);
}
.opening > * { min-width: 0; }
.byline, .byline ul { display: flex; align-items: center; gap: 20px; }
.byline img, .closing img { box-shadow: 0 3px 12px rgb(36 24 8 / 9%); }
.byline ul { flex-wrap: wrap; gap: 4px 10px; font-size: 12px; font-weight: 500; color: var(--muted); }
.byline li + li::before { content: '·'; margin-right: 10px; color: var(--accent); }
h1 { margin-block: 24px 14px; font-size: clamp(48px, 6.45vw, 90px); line-height: 1.05; letter-spacing: -.045em; word-spacing: .025em; }
.tagline { font-size: clamp(19px, 1.6vw, 24px); font-weight: 550; line-height: 1.4; letter-spacing: -.025em; text-wrap: balance; }
.subtitle { max-width: 50ch; margin-block: 12px 30px; font-size: 16px; }
.details { display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; margin-top: 46px; }
.details.music { grid-template-columns: repeat(3, 1fr); }
.details svg { margin-bottom: 16px; color: var(--accent); }
.details .copy { margin-top: 8px; font-size: 14px; }
.faq { margin-top: -18px; }
.entry { border-bottom: 1px solid var(--line); }
.entry button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  text-align: left;
  padding-block: 20px;
  cursor: pointer;
}
.entry svg { flex-shrink: 0; transition: transform .4s var(--ease); }
.entry button[aria-expanded=true] svg { transform: rotate(45deg); color: var(--accent); }
.answer { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .35s var(--ease), opacity .25s; }
.answer[inert] { grid-template-rows: 0fr; opacity: 0; }
.answer > div { overflow: hidden; }
.answer p { padding-bottom: 22px; }
.closing {
  background: var(--soft);
  border-radius: 24px;
  text-align: center;
  display: grid;
  justify-items: center;
  gap: 28px;
  padding: clamp(40px, 5vw, 72px) 20px;
}
.closing h2 { max-width: 23ch; }
.legal { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; padding-block: 28px; }
.legal :deep(img) { width: 168px; height: auto; }
@media (max-width: 920px) {
  .opening, .edition :deep(.columns) { grid-template-columns: 1fr; }
  .opening { gap: 44px; }
  .subtitle { max-width: 64ch; }
  .artwork { width: min(100%, 620px); margin-inline: auto; }
  .details, .details.music { grid-template-columns: repeat(2, 1fr); gap: 28px; }
  .faq { margin-top: -8px; }
}
@media (max-width: 580px) {
  .byline { gap: 14px; }
  .byline img { width: 48px; }
  .subtitle { font-size: 15px; }
  .details, .details.music { grid-template-columns: 1fr; margin-top: 30px; gap: 22px; }
  .details li { display: grid; grid-template-columns: 24px 1fr; gap: 4px 14px; }
  .details svg { margin-top: 2px; grid-row: 1 / 3; }
  .details .copy { margin-top: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .artwork { animation: set-down .75s var(--ease); }
  @supports (animation-timeline: view()) {
    .edition :deep(.spread), .closing {
      animation: set-down linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 16%;
    }
  }
}
@keyframes set-down { from { opacity: .25; transform: translateY(14px); } }
</style>
