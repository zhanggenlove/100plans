<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-vue-next'
import { useProduct, useProductList } from '@/composables/useProduct'
import { SITE_BASE, useProductJsonLd, useSeoMeta } from '@/composables/useSeoMeta'
import { hasPolicy } from '@/data/policy-loader'
import ProductNav from '@/components/product/ProductNav.vue'
import ProductHero from '@/components/product/ProductHero.vue'
import ScreenshotGallery from '@/components/product/ScreenshotGallery.vue'
import FeatureSection from '@/components/product/FeatureSection.vue'

const { t, locale } = useI18n()
const { localized: app } = useProduct()
const { products } = useProductList()
const catalogue = computed(() => `/${locale.value}#products`)
const related = computed(() => {
  const current = app.value
  if (!current) return []
  const relevance = (item: typeof products.value[number]) =>
    Number(item.category === current.category) * 4 +
    Number(item.platforms.some(platform => current.platforms.includes(platform))) * 2 +
    Number(item.status === 'released')
  return products.value
    .filter(p => p.slug !== current.slug)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 4)
})

useSeoMeta(() => ({
  title: app.value?.name ?? t('product.notFound'),
  description: app.value?.subtitle,
}))
useProductJsonLd(() => {
  const p = app.value
  if (!p) return null
  return {
    name: p.name,
    description: p.subtitle,
    url: `${SITE_BASE}/${locale.value}/app/${p.slug}`,
    icon: new URL(p.icon, SITE_BASE).href,
    platforms: p.platforms,
    rating: Number(p.meta.rating) || undefined,
    ratingCount: p.meta.ratingCount,
    price: p.status === 'released' && p.pricing.type === 'free' ? 0 : undefined,
  }
})

const unavailable = ref(false)
const showGallery = computed(() => !!app.value?.screenshots.length && !unavailable.value)
const description = ref<HTMLElement>()
const expanded = ref(false)
const descriptionHeight = ref(0)
const canExpand = ref(false)
const collapseLabel = computed(() =>
  locale.value === 'zh' ? '收起' : locale.value === 'ja' ? '閉じる' : 'Show less',
)

// Measure actual line wrapping, which varies across locales and device widths.
watch(description, (el, _, onCleanup) => {
  if (!el) return
  const observer = new ResizeObserver(() => {
    descriptionHeight.value = el.scrollHeight
    canExpand.value = descriptionHeight.value > parseFloat(getComputedStyle(el).lineHeight) * 4 + 1
  })
  observer.observe(el)
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })
</script>

<template>
  <article v-if="app" class="wrap product-page">
    <ProductNav :slug="app.slug" />

    <div class="opening" :class="{ compact: !showGallery }">
      <ProductHero :app="app" />
      <ScreenshotGallery
        v-if="showGallery"
        :screenshots="app.screenshots"
        :name="app.name"
        @empty="unavailable = true"
      />
      <section class="spread description">
        <h2>{{ t('product.description') }}</h2>
        <div>
          <div
            id="app-description"
            :class="{ clipped: !expanded && canExpand }"
            :style="{ '--height': descriptionHeight + 'px' }"
          >
            <p ref="description">{{ app.description }}</p>
          </div>
          <button
            v-if="canExpand"
            class="expand"
            :aria-expanded="expanded"
            aria-controls="app-description"
            @click="expanded = !expanded"
          >
            {{ expanded ? collapseLabel : t('product.readMore') }}
            <ChevronDown :size="16" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>

    <section v-if="app.features.length" class="spread">
      <h2>{{ t('product.features') }}</h2>
      <FeatureSection :features="app.features" />
    </section>

    <section class="spread">
      <h2>{{ t('product.info') }}</h2>
      <dl class="facts">
        <div>
          <dt>{{ t('product.pricing') }}</dt>
          <dd>
            <p v-if="app.pricing.type !== 'paid'">{{ t(`product.${app.pricing.type}`) }}</p>
            <p v-for="item in app.pricing.items" :key="item.name" class="price">
              {{ item.name }} <strong>{{ item.price }}</strong>
            </p>
          </dd>
        </div>
        <div v-if="app.meta.size">
          <dt>{{ t('product.size') }}</dt>
          <dd>{{ app.meta.size }}</dd>
        </div>
        <div v-if="app.meta.requirements">
          <dt>{{ t('product.requirements') }}</dt>
          <dd>{{ app.meta.requirements }}</dd>
        </div>
        <div v-if="app.meta.languages?.length">
          <dt>{{ t('product.languages') }}</dt>
          <dd>{{ app.meta.languages.join(' · ') }}</dd>
        </div>
        <div v-if="hasPolicy(app.slug)">
          <dt>{{ t('product.legal') }}</dt>
          <dd class="policies">
            <router-link v-for="page in ['privacy', 'terms']" :key="page" :to="`/${locale}/app/${app.slug}/${page}`">
              {{ t(`product.${page}`) }}
              <ChevronRight :size="15" aria-hidden="true" />
            </router-link>
          </dd>
        </div>
      </dl>
    </section>

    <section class="more">
      <h2>{{ t('product.moreApps') }}</h2>
      <div class="suggestions">
        <router-link v-for="item in related" :key="item.id" :to="`/${locale}/app/${item.slug}`">
          <img :src="item.icon" alt="" class="app-icon" loading="lazy" width="58" height="58" />
          <div>
            <h3>{{ item.name }} <ArrowUpRight :size="15" aria-hidden="true" /></h3>
            <p>{{ item.subtitle }}</p>
          </div>
        </router-link>
      </div>
    </section>
  </article>

  <section v-else class="missing">
    <h1>{{ t('product.notFound') }}</h1>
    <router-link :to="catalogue"><ArrowLeft :size="17" /> {{ t('nav.products') }}</router-link>
  </section>
</template>

<style scoped>
.product-page { --space: clamp(40px, 5vw, 76px); padding-bottom: var(--space); }
.expand, .policies, .policies a, .missing a {
  display: flex;
  align-items: center;
  gap: 8px;
}
a, .expand { transition: color .2s; }
a:hover, .expand:hover { color: var(--accent); }
.opening, .spread {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  align-items: center;
  gap: var(--space);
}
.opening { padding-top: 24px; }
.spread, .more {
  align-items: start;
  border-top: 1px solid var(--line);
  padding-block: var(--space);
}
.spread { grid-template-columns: minmax(0, 3fr) minmax(0, 7fr); }
.description { grid-column: 1 / -1; }
.compact { padding-bottom: var(--space); }
.compact .description { grid-column: auto; display: block; border: 0; padding: 0; }
.compact .description h2 { margin-bottom: 24px; }
h2, .missing h1 {
  font: 500 clamp(28px, 2.7vw, 42px)/1.15 var(--serif);
  letter-spacing: -.035em;
}
#app-description {
  max-height: max(7.4em, var(--height));
  overflow: hidden;
  transition: max-height .4s var(--ease);
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.85;
  text-wrap: pretty;
}
#app-description.clipped {
  max-height: 7.4em;
  mask-image: linear-gradient(#000 65%, transparent);
}
.expand {
  font-size: 14px;
  font-weight: 600;
  padding-top: 14px;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 5px;
}
.expand svg { transition: transform .35s var(--ease); }
.expand[aria-expanded=true] svg { transform: rotate(180deg); }
.facts { font-size: 15px; line-height: 1.75; }
.facts > div {
  display: grid;
  grid-template-columns: minmax(130px, 28%) 1fr;
  gap: 24px;
  padding-block: 17px;
  border-bottom: 1px solid var(--line);
}
.facts > div:first-child { padding-top: 0; }
.facts > div:last-child { padding-bottom: 0; border-bottom: 0; }
dt, .price { color: var(--muted); }
.price { display: flex; justify-content: space-between; gap: 14px; margin-top: 8px; }
.price strong { color: var(--ink); font-weight: 500; font-variant-numeric: tabular-nums; }
.policies { flex-wrap: wrap; gap: 8px 28px; }
.policies a { gap: 4px; }
.more { padding-bottom: 28px; }
.suggestions {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: 34px;
  gap: 30px;
}
.suggestions a { display: flex; align-items: start; gap: 16px; }
.suggestions img {
  flex-shrink: 0;
  box-shadow: 0 3px 8px #291f1612;
  transition: transform .4s var(--ease);
}
.suggestions a:hover img { transform: translateY(-4px) rotate(-4deg); }
.suggestions h3 { display: flex; align-items: center; gap: 6px; font-weight: 600; }
.suggestions svg { flex-shrink: 0; }
.suggestions p {
  margin-top: 5px;
  font-size: 13px;
  color: var(--muted);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.missing {
  min-height: 55vh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 24px;
}
@media (max-width: 1020px) {
  .suggestions { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .opening, .spread { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .opening { padding-top: 22px; }
  .facts > div { grid-template-columns: minmax(0, 1fr); gap: 5px; }
  dt { font-size: 13px; }
}
@media (max-width: 540px) {
  .suggestions { grid-template-columns: minmax(0, 1fr); gap: 22px; margin-top: 24px; }
}
</style>
