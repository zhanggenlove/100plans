<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Menu, X, Search } from 'lucide-vue-next'
import { useSeasonStore } from '@/stores/season'
import StudioLogo from './StudioLogo.vue'
import HeaderOptions from '@/components/common/HeaderOptions.vue'
import { openSearch } from '@/composables/useCommandPalette'
import { scenes } from '@/components/holiday/scenes'

const { t, locale } = useI18n()
const HolidayMusic = defineAsyncComponent(() => import('@/components/holiday/HolidayMusic.vue'))
const season = useSeasonStore()
const effectTitle = computed(() => t(season.active + (season.effects ? '.pause' : '.resume')))
const route = useRoute()
const mobileOpen = ref(false)
const atCatalog = ref(false)
const scrolled = ref(false)
const menuButton = ref<HTMLButtonElement>()
const header = ref<HTMLElement>()
const navigation = ref<HTMLElement>()
const links = computed(() => {
  const root = '/' + locale.value
  return [
    { id: 'home', to: root, active: route.name === 'home' && !atCatalog.value },
    { id: 'products', to: root + '#products', active: route.name === 'home' ? atCatalog.value : route.path.startsWith(root + '/app/') },
    { id: 'blog', to: root + '/blog', active: route.name === 'blog' || route.name === 'blog-post' },
    { id: 'about', to: root + '/about', active: route.name === 'about' },
  ]
})

function onScroll() {
  scrolled.value = window.scrollY > 8
  const section = document.getElementById('products')
  atCatalog.value = !!section && section.getBoundingClientRect().top < (header.value?.offsetHeight ?? 0) + 48
}

function closeMobile() {
  if (!mobileOpen.value) return
  mobileOpen.value = false
  menuButton.value?.focus()
}

async function toggleMobile() {
  if (mobileOpen.value) return closeMobile()
  mobileOpen.value = true
  await nextTick()
  navigation.value?.querySelector('a')?.focus({ preventScroll: true })
}

watch(() => route.fullPath, () => {
  mobileOpen.value = false
  atCatalog.value = false
}, { flush: 'post' })
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header ref="header" :class="['site-header', { scrolled, expanded: mobileOpen }]" @keydown.esc="closeMobile">
    <div class="wrap bar">
      <StudioLogo @click="mobileOpen = false" />
      <nav id="navigation" ref="navigation">
        <router-link v-for="link of links" :key="link.id" :to="link.to"
          :class="{ current: link.active }" :aria-current="link.active ? 'page' : 'false'"
          @click="mobileOpen = false">
          {{ t('nav.' + link.id) }}
          <svg viewBox="0 0 46 6" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M1 3.7C13 .5 30 .05 45.1 2Q46.3 2.5 45 3.6C32.8 3 15 3.2 2 5.7Q-.4 5.8 1 3.7Z" />
          </svg>
        </router-link>
        <div class="settings">
          <HeaderOptions type="language" />
          <HeaderOptions type="theme" @season-changed="closeMobile" />
        </div>
      </nav>
      <div class="tools">
        <template v-if="season.active">
          <HolidayMusic :key="season.active" :holiday="season.active" />
          <button type="button" class="tool effects-toggle"
            :class="{ off: !season.effects, 'snow-toggle': season.active === 'christmas' }"
            :title="effectTitle" :aria-label="effectTitle" @click="season.effects = !season.effects">
            <component :is="scenes[season.active].effectIcon" :size="19" aria-hidden="true" />
          </button>
        </template>
        <button class="tool" :aria-label="t('search.placeholder')" :title="t('search.placeholder') + ' (⌘/Ctrl K)'"
          aria-keyshortcuts="Meta+k Control+k" @click="mobileOpen = false; openSearch()"><Search :size="20" /></button>
        <HeaderOptions type="theme" />
        <span class="divider" />
        <HeaderOptions type="language" />
        <button ref="menuButton" class="tool toggle" :aria-label="t('nav.menu')" aria-controls="navigation"
          :aria-expanded="mobileOpen" @click="toggleMobile">
          <X v-if="mobileOpen" :size="23" /><Menu v-else :size="23" />
        </button>
      </div>
    </div>
    <component v-if="season.active" :is="scenes[season.active].garland" class="garland" />
    <button v-if="mobileOpen" class="scrim" :aria-label="t('search.close')" tabindex="-1" @click="closeMobile" />
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  z-index: 50;
  inset: 0 0 auto;
  height: var(--header-height);
  border-bottom: 1px solid var(--line);
  background: var(--paper);
  transition: background-color .32s, border-color .32s;
}
.site-header.scrolled:not(.expanded) {
  background: color-mix(in srgb, var(--paper) 88%, transparent);
  backdrop-filter: blur(18px);
}
.bar { height: 100%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }
@media (min-width: 761px) {
  .bar:has(.music-toggle) { column-gap: 24px; }
}
.wordmark { justify-self: start; }
nav { display: flex; align-items: center; gap: clamp(22px, 3.1vw, 46px); }
nav a {
  display: flex;
  justify-content: center;
  position: relative;
  font-size: 15px;
  font-weight: 530;
  padding: 10px 0;
  letter-spacing: -.015em;
  transition: color .18s;
}
nav a svg {
  position: absolute;
  bottom: 2px;
  width: calc(100% + 5px);
  height: 5px;
  color: var(--accent);
  clip-path: inset(0 100% 0 0);
  transition: clip-path .32s var(--ease);
}
nav a.current svg { clip-path: inset(0); }
nav a:hover { color: var(--accent); }
.tools { display: flex; justify-self: end; align-items: center; gap: 4px; margin-right: -9px; }
.divider { height: 18px; width: 1px; background-color: var(--line); margin-inline: 8px; }
.site-header :deep(.tool) {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  height: 40px;
  min-width: 40px;
  padding-inline: 9px;
  white-space: nowrap;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 570;
  transition: background-color .24s;
}
.site-header :deep(.tool:hover), .site-header :deep(.tool[aria-expanded=true]) { background: var(--soft); }
.site-header .toggle, .settings, .scrim { display: none; }
.garland { position: absolute; top: 100%; z-index: -1; transition: translate .4s var(--ease), opacity .32s; }
.scrolled .garland, .expanded .garland { translate: 0 -85%; opacity: 0; }
.site-header .effects-toggle { position: relative; color: var(--holiday-ink); }
.effects-toggle.off { color: var(--muted); }
.effects-toggle.off::after {
  content: '';
  position: absolute;
  width: 23px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  box-shadow: 0 -1.5px var(--paper);
  transform: rotate(45deg);
}
@media (prefers-reduced-motion: reduce) {
  .site-header .effects-toggle { display: none; }
}
@media (min-width: 761px) and (max-width: 960px) {
  .tools:has(.effects-toggle) { gap: 0; }
  .tools:has(.effects-toggle) .divider { margin-inline: 3px; }
  .bar:has(.effects-toggle) nav { gap: 18px; }
}
@media (max-width: 340px) {
  .bar:has(.effects-toggle) .wordmark { font-size: 20px; }
}
@media (max-width: 760px) {
  :global(html:has(.site-header.expanded)) { overflow: hidden; }
  .bar { display: flex; justify-content: space-between; }
  .site-header .toggle { display: flex; }
  .tools { gap: 0; }
  .tools > :deep(.options), .divider { display: none; }
  nav {
    display: none;
    position: absolute;
    top: 100%;
    inset-inline: 0;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    padding: 8px var(--gutter) 22px;
    background: var(--paper);
    border-bottom: 1px solid var(--line);
    z-index: 1;
    animation: expand .32s var(--ease);
  }
  .expanded nav { display: flex; max-height: calc(100dvh - var(--header-height)); overflow-y: auto; }
  nav a { justify-content: start; min-height: 50px; font-size: 18px; }
  nav a.current { color: var(--accent); }
  nav a svg { display: none; }
  .settings { display: flex; justify-content: end; border-top: 1px solid var(--line); padding-top: 12px; gap: 8px; }
  .scrim { display: block; position: fixed; inset: var(--header-height) 0 0; background: #17130f52; }
}
@keyframes expand { from { opacity: 0; transform: translateY(-8px); } }
</style>
