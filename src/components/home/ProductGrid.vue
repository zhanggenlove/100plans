<script lang="ts">
import { ref } from 'vue'
import type { Platform } from '@/types/product'

// Keep the visitor's place when returning from a detail page.
const filter = ref<Platform | null>(null)
const layout = ref<'grid' | 'list'>('grid')
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, LayoutGrid, List, Smartphone, Tablet, Monitor, Globe2 } from 'lucide-vue-next'
import { useProductList } from '@/composables/useProduct'
import CoverArt from './CoverArt.vue'

const { locale, t } = useI18n()
const { products } = useProductList()
const platforms = { iOS: Smartphone, iPadOS: Tablet, macOS: Monitor, Web: Globe2 }
const views = { grid: LayoutGrid, list: List }
const matches = computed(() => {
  const current = filter.value
  return current ? products.value.filter(p => p.platforms.includes(current)) : products.value
})
</script>

<template>
  <section id="products" aria-labelledby="collection">
    <div class="toolbar">
      <h2 id="collection">{{ t('home.title') }}<sup aria-live="polite">{{ matches.length }}</sup></h2>
      <div class="filters" role="group" :aria-label="t('product.platform')">
        <button :aria-pressed="!filter" @click="filter = null">{{ t('home.all') }}</button>
        <button v-for="(icon, platform) of platforms" :key="platform" :aria-pressed="filter === platform" @click="filter = platform">
          <component :is="icon" :size="16" aria-hidden="true" /> {{ platform }}
        </button>
      </div>
      <div class="views">
        <button v-for="(icon, view) of views" :key="view" :aria-pressed="layout === view"
          :title="t('home.' + view)" :aria-label="t('home.' + view)" @click="layout = view">
          <component :is="icon" :size="18" :stroke-width="2" />
        </button>
      </div>
    </div>

    <TransitionGroup :key="layout" tag="div" name="catalog" :class="['collection', layout]">
      <router-link v-for="p in matches" :key="p.id" :to="'/' + locale + '/app/' + p.slug" class="tile">
        <CoverArt v-if="layout === 'grid'" :slug="p.slug" :icon="p.icon" />
        <img v-else :src="p.icon" alt="" class="app-icon" width="64" height="64" loading="lazy" />
        <div class="caption">
          <h3>{{ p.name }}<span v-if="p.status === 'coming-soon'">{{ t('product.comingSoon') }}</span></h3>
          <p>{{ p.subtitle }}</p>
        </div>
        <div class="platforms">{{ p.platforms.join(' · ') }}</div>
        <ArrowUpRight class="arrow" :size="21" aria-hidden="true" />
      </router-link>
    </TransitionGroup>
  </section>
</template>

<style scoped>
#products { border-top: 1px solid var(--line); padding-bottom: clamp(70px, 7vw, 110px); }
.toolbar { display: flex; align-items: center; padding-block: 33px 29px; gap: 24px; }
h2 {
  margin-right: auto;
  font: 520 clamp(33px, 3.08vw, 43px)/1.14 var(--serif);
  letter-spacing: -.047em;
  padding-top: .14em;
}
h2:not(:lang(en)) { font-size: 32px; font-weight: 700; padding-top: 0; }
sup { font: 540 15px/1 var(--font-sans); letter-spacing: -.015em; top: -1.32em; margin-left: 9px; color: var(--accent); }
sup:not(:lang(en)) { top: -.95em; }
.filters, .views, button { display: flex; align-items: center; }
.filters { gap: 3px; }
button {
  padding-inline: 14px;
  min-width: 36px;
  height: 36px;
  gap: 7px;
  justify-content: center;
  font-size: 14px;
  font-weight: 530;
  letter-spacing: -.015em;
  border-radius: 3em;
  color: var(--muted);
  transition: color .2s, background-color .28s, transform .32s var(--ease);
}
.filters button:first-child { padding-inline: 19px; }
button:hover { background-color: var(--soft); color: var(--ink); }
button:active { transform: scale(.95); }
.filters [aria-pressed=true] { background-color: var(--ink); color: var(--paper); }
.views { gap: 2px; }
.views::before { content: ''; width: 1px; height: 20px; background: var(--line); margin-right: 18px; }
.views button { border-radius: 10px; padding: 0; }
.views [aria-pressed=true] { color: var(--ink); background: var(--soft); }
.collection { position: relative; animation: show .48s var(--ease); }
.collection.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 24px; }
.tile { display: grid; position: relative; min-width: 0; border-radius: 20px; }
.grid .tile { grid-template-columns: 1fr auto; grid-template-rows: auto 1fr auto; column-gap: 10px; }
.art { grid-column: 1 / -1; margin-bottom: 21px; overflow: hidden; }
.grid .caption { padding-left: 3px; grid-column: 1; grid-row: 2; }
h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 11px;
  font-size: clamp(20px, 1.6vw, 23px);
  font-weight: 650;
  line-height: 1.24;
  letter-spacing: -.035em;
}
h3 span { color: var(--muted); font-size: 11px; letter-spacing: 0; padding: 4px 7px; background: var(--soft); font-weight: 520; border-radius: 6px; }
p { margin-top: 7px; font-size: 15px; line-height: 1.5; color: var(--muted); text-wrap: pretty; }
.platforms { font-size: 13px; color: var(--muted); font-weight: 510; }
.grid .platforms { grid-column: 1 / -1; padding-left: 3px; margin-top: 15px; }
.arrow { transition: color .3s, transform .45s var(--ease); }
.grid .arrow { grid-column: 2; grid-row: 2; margin: 2px 3px 0 0; }
.tile:hover .arrow { transform: translate(2px, -2px); color: var(--accent); }
.list .tile {
  grid-template-columns: auto 1fr auto 24px;
  align-items: center;
  gap: 24px;
  border-radius: 0;
  border-bottom: 1px solid var(--line);
  padding: 23px 4px;
}
.list .tile:first-child { border-top: 1px solid var(--line); }
.list .platforms { margin-right: 14px; }
.app-icon { box-shadow: 0 3px 8px #1817130d; transition: transform .45s var(--ease); }
.list .tile:hover .app-icon { transform: rotate(-5deg) scale(1.06); }
.catalog-move, .catalog-enter-active { transition: transform .52s var(--ease), opacity .38s; }
.catalog-enter-from { opacity: 0; transform: translateY(12px); }
.catalog-leave-active { display: none; }
@keyframes show { from { opacity: 0; transform: translateY(7px); } }

@media (min-width: 941px) and (max-height: 850px) {
  .toolbar { padding-block: 24px; }
}
@media (max-width: 1060px) {
  .toolbar { gap: 15px; }
  button { padding-inline: 10px; }
  .views::before { margin-right: 12px; }
  .collection.grid { column-gap: 18px; }
}
@media (max-width: 940px) {
  .toolbar { display: grid; grid-template-columns: 1fr auto; gap: 22px; padding-block: 28px 24px; }
  .filters { grid-column: 1 / -1; grid-row: 2; }
  .filters button { padding-inline: 14px; }
  .views::before { display: none; }
  .collection.grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 34px 22px; }
}
@media (max-width: 650px) {
  h2 { font-size: 31px; }
  h2:not(:lang(en)) { font-size: 26px; }
  sup { font-size: 13px; top: -1em; margin-left: 6px; }
  .toolbar { gap: 16px; padding-block: 23px 20px; }
  .filters { gap: 0; justify-content: space-between; }
  .filters button, .filters button:first-child { font-size: 14px; height: 36px; padding-inline: clamp(8px, 3vw, 14px); }
  .filters svg { display: none; }
  .list .tile { grid-template-columns: auto 1fr auto; gap: 6px 14px; padding: 20px 0; }
  .list .caption { grid-column: 2; }
  .list .arrow { grid-column: 3; grid-row: 1 / 3; }
  .list .platforms { grid-column: 2; }
  .list h3 { font-size: 18px; }
  .list p { font-size: 14px; margin-top: 4px; }
  .list img { width: 52px; grid-row: span 2; }
  .collection.grid { gap: 32px 16px; }
  .art { margin-bottom: 14px; }
  .grid .platforms { margin-top: 10px; }
}
@media (max-width: 540px) {
  .collection.grid { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 374px) {
  .toolbar { column-gap: 4px; }
  h2 { font-size: 26px; }
  .filters button, .filters button:first-child { font-size: 13px; padding-inline: 7px; }
}
</style>
