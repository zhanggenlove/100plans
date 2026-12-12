<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Mail } from 'lucide-vue-next'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { products } from '@/data/products'
import type { Locale } from '@/types/product'
import EditorialMasthead from '@/components/editorial/EditorialMasthead.vue'

const { t, locale } = useI18n()
const copy = computed(() => ({
  en: { title: 'Behind 100Plans', cross: 'Cross-platform', web: 'Web frontend', backend: 'Backend and auth' },
  zh: { title: '走进 100Plans', cross: '跨平台开发', web: '网页前端', backend: '后端与身份验证' },
  ja: { title: '100Plans の裏側', cross: 'クロスプラットフォーム', web: 'ウェブフロントエンド', backend: 'バックエンド・認証' },
})[locale.value as Locale])

const tools = computed(() => [
  ['Swift / SwiftUI', 'iOS & macOS'],
  ['Flutter / Dart', copy.value.cross],
  ['Vue.js / TypeScript', copy.value.web],
  ['Supabase', copy.value.backend],
])

// Catalogue positions. Fill the outline first, then the inside as new apps arrive.
// Zero leaves the paper visible outside the heart.
const cells = [
  [0,  1,  2,  0,  3,  4, 0],
  [5, 18, 19,  6, 20, 21, 7],
  [8, 22, 23, 16, 24, 25, 9],
  [0, 10, 26, 11, 27, 12, 0],
  [0,  0, 13, 17, 14,  0, 0],
  [0,  0,  0, 15,  0,  0, 0],
].flat().map(position => ({ position, app: products[position - 1] }))

useSeoMeta(() => ({
  title: t('about.title'),
  description: t('about.intro'),
}))
</script>

<template>
  <div class="wrap">
    <div class="studio">
      <EditorialMasthead :label="t('nav.about')" :title="copy.title" scene="desk">
        {{ t('about.intro') }}
      </EditorialMasthead>

      <section>
        <h2>{{ t('about.philosophy') }}</h2>
        <p class="statement">{{ t('about.philosophyDesc') }}</p>
      </section>

      <section class="collection">
        <h2>{{ t('nav.products') }} <sup>{{ products.length }}</sup></h2>
        <div class="apps">
          <template v-for="({ app, position }, i) in cells" :key="i">
            <router-link v-if="app" :to="`/${locale}/app/${app.slug}`" class="app-icon">
              <img :src="app.icon" :alt="app.name" class="app-icon" width="55" height="55" loading="lazy" />
              <span aria-hidden="true">{{ app.name }}</span>
            </router-link>
            <div v-else aria-hidden="true" :class="{ 'app-icon placeholder': position !== 0 }" />
          </template>
        </div>
      </section>

      <section>
        <h2>{{ t('about.techStack') }}</h2>
        <dl>
          <div v-for="[name, area] in tools" :key="name">
            <dt>{{ name }}</dt>
            <dd>{{ area }}</dd>
          </div>
        </dl>
      </section>

      <section id="contact">
        <h2>{{ t('about.contact') }}</h2>
        <div class="contact">
          <a href="mailto:zhanggenlove@gmail.com" class="email" :title="t('about.email')">
            <Mail :size="16" /> zhanggenlove@gmail.com
          </a>
          <a href="https://github.com/zhanggenlove" target="_blank" rel="noopener noreferrer">
            {{ t('about.github') }} <ArrowUpRight :size="16" />
          </a>
          <a href="https://x.com/Rootzhanggen" target="_blank" rel="noopener noreferrer">
            {{ t('about.twitter') }} <ArrowUpRight :size="16" />
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.studio { max-width: 66rem; margin-inline: auto; padding-bottom: 5rem; }
section {
  display: grid;
  grid-template-columns: 27% 1fr;
  gap: 2rem;
  padding-block: clamp(2.25rem, 4.5vw, 3.5rem);
  border-top: 1px solid var(--line);
}
h2 { font-size: 1.0625rem; font-weight: 550; letter-spacing: -.025em; }
sup { color: var(--accent); padding-left: .25em; }
.statement {
  font: clamp(1.55rem, 3vw, 2.35rem)/1.28 var(--serif);
  letter-spacing: -.025em;
  text-wrap: balance;
}
.statement:not(:lang(en)) { font-size: clamp(1.2rem, 2.1vw, 1.875rem); line-height: 1.65; }
.collection h2 { grid-area: 1 / 1; }
.apps {
  grid-area: 1 / 1 / 2 / -1;
  justify-self: center;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  width: min(100%, 28.5rem);
  gap: min(2vw, 12px);
}
.apps > * { aspect-ratio: 1; }
.placeholder {
  background: color-mix(in srgb, var(--ink) 11%, var(--paper));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 4%, transparent);
}
.apps a { position: relative; min-width: 0; }
.apps img {
  width: 100%;
  background: var(--surface);
  transition: transform .4s var(--ease);
  box-shadow: 0 4px 12px #30241412, 0 0 0 1px #3024140a;
}
.dark .apps img {
  background: var(--soft);
  box-shadow: 0 4px 12px #0003, 0 0 0 1px #ffffff24;
}
.apps span {
  position: absolute;
  inset: auto auto calc(100% + .8rem) 50%;
  transform: translate(-50%, .4rem);
  pointer-events: none;
  background: var(--ink);
  color: var(--paper);
  font-size: .75rem;
  padding: .3rem .6rem;
  border-radius: .5rem;
  white-space: nowrap;
  opacity: 0;
  transition: opacity .25s, transform .3s var(--ease);
  z-index: 1;
}
.apps a:is(:hover, :focus-visible) img { transform: translateY(-4px) rotate(-3deg); }
.apps a:is(:hover, :focus-visible) span { opacity: 1; transform: translate(-50%, 0); }
dl { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.8rem 1rem; }
dt { font-weight: 550; }
dd { color: var(--muted); margin-top: .25rem; font-size: .875rem; }
.contact { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.6rem; }
.contact a {
  display: flex;
  gap: .5rem;
  align-items: center;
  font-size: .925rem;
  font-weight: 500;
  min-height: 2.75rem;
  transition: color .2s, transform .3s var(--ease);
}
.contact .email {
  border-radius: 2rem;
  background-color: var(--ink);
  color: var(--paper);
  padding: .75rem 1.25rem;
}
.contact .email:hover { transform: translateY(-3px); }
.contact a:not(.email):hover { color: var(--accent); }
@media (max-width: 720px) {
  .studio { padding-bottom: 2rem; }
  section { grid-template-columns: 1fr; gap: 1.25rem; }
  .apps { grid-row: 2; }
  .apps span { display: none; }
  dt { font-size: .95rem; }
  .contact a { font-size: .875rem; }
}
</style>
