<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight, Star } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { products } from '@/data/products'
import StudioSketch from '@/components/editorial/StudioSketch.vue'

const { locale, t } = useI18n()
interface Review {
  appSlug: string
  author: string
  rating: number
  title: string
  content: string
}

const [data] = Object.values(import.meta.glob<{ reviews: Review[] }>('../../data/reviews-cache.json', {
  eager: true, import: 'default',
}))
// Leave out the developer's own posts and one-word replies.
const reviews = (data?.reviews ?? []).filter(
  r => r.author !== 'zhanggen' && r.content.length >= 12 && products.some(p => p.slug === r.appSlug),
)
const position = ref(0)
const expanded = ref(false)
const review = computed(() => reviews[position.value])
const app = computed(() => products.find(p => p.slug === review.value.appSlug))
const long = computed(() => review.value.content.length > 85)
function move(step: number) {
  expanded.value = false
  position.value = (position.value + step + reviews.length) % reviews.length
}
</script>

<template>
  <section v-if="reviews.length" aria-labelledby="review-heading">
    <div class="intro">
      <StudioSketch scene="post" />
      <h2 id="review-heading">{{ t('home.testimonials') }}</h2>
      <div v-if="reviews.length > 1" class="controls">
        <button :aria-label="t('home.prev')" @click="move(-1)"><ArrowLeft :size="18" /></button>
        <span>{{ position + 1 }} / {{ reviews.length }}</span>
        <button :aria-label="t('home.next')" @click="move(1)"><ArrowRight :size="18" /></button>
      </div>
    </div>
    <div aria-live="polite">
      <figure :key="position">
        <div class="stars" :aria-label="t('product.rating') + ' ' + review.rating + '/5'">
          <Star v-for="i in review.rating" :key="i" :size="18" fill="currentColor" aria-hidden="true" />
        </div>
        <blockquote lang="zh-CN">
          <strong>{{ review.title }}</strong>
          <p v-if="review.content !== review.title">{{ long && !expanded ? review.content.slice(0, 85) + '…' : review.content }}</p>
        </blockquote>
        <button v-if="long" class="more" :aria-expanded="expanded" @click="expanded = !expanded">{{ t(expanded ? 'home.less' : 'home.more') }}</button>
        <figcaption>
          {{ review.author }}
          <router-link v-if="app" :to="'/' + locale + '/app/' + app.slug">
            <img :src="app.icon" width="24" height="24" alt="" loading="lazy" class="app-icon" />{{ app.name }}
          </router-link>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
section { display: grid; align-items: center; grid-template-columns: 38% 1fr; gap: 5%; padding: 64px 5%; border-top: 1px solid var(--line); }
.intro { display: grid; justify-items: center; gap: 20px; }
.intro > svg { width: 164px; }
h2 { font: 540 clamp(30px, 2.45vw, 38px)/1.18 var(--serif); letter-spacing: -.04em; text-align: center; }
h2:not(:lang(en)) { font-size: 24px; font-weight: 700; }
figure { animation: fade .5s var(--ease); }
.controls, figcaption, figcaption a, .stars { display: flex; align-items: center; }
.controls { gap: 20px; font-size: 13px; font-weight: 540; font-variant-numeric: tabular-nums; }
.controls button { display: grid; place-items: center; border: 1px solid var(--line); width: 40px; height: 40px; border-radius: 50%; transition: background .2s, color .2s; }
.controls button:hover { background: var(--ink); color: var(--paper); }
.stars { color: var(--accent); gap: 4px; margin-bottom: 18px; }
strong { font: 700 23px/1.55 var(--serif); }
blockquote p { color: var(--muted); line-height: 1.85; margin-top: 12px; white-space: pre-line; }
.more { font-size: 14px; color: var(--accent); margin-top: 8px; }
figcaption { gap: 18px; margin-top: 22px; font-size: 14px; font-weight: 530; flex-wrap: wrap; }
figcaption a { gap: 8px; }
figcaption a::before { content: ''; height: 14px; width: 1px; background: var(--line); margin-right: 10px; }
figcaption a:hover { color: var(--accent); }
@keyframes fade { from { opacity: 0; transform: translateY(8px); } }
@media (max-width: 820px) {
  section { padding: 40px 0 56px; grid-template-columns: 1fr; gap: 32px; }
  .intro > svg { width: 120px; }
  .intro { gap: 16px; }
  strong { font-size: 20px; }
  blockquote p { font-size: 15px; }
}
</style>
