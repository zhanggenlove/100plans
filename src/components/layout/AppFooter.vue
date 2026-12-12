<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { Github, Mail } from 'lucide-vue-next'
import StudioLogo from './StudioLogo.vue'
import { useSeasonStore } from '@/stores/season'

const ChristmasFarewell = defineAsyncComponent(() => import('@/components/christmas/ChristmasFarewell.vue'))
const season = useSeasonStore()
const { t, locale } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer :class="{ festive: season.christmas }">
    <ChristmasFarewell v-if="season.christmas" />
    <div class="wrap">
      <div class="links">
        <StudioLogo />
        <nav :aria-label="t('footer.links')">
          <router-link :to="'/' + locale + '#products'">{{ t('nav.products') }}</router-link>
          <router-link :to="'/' + locale + '/blog'">{{ t('nav.blog') }}</router-link>
          <router-link :to="'/' + locale + '/about'">{{ t('nav.about') }}</router-link>
        </nav>
        <div class="contact">
          <a href="https://github.com/zhanggenlove" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub"><Github :size="19" /></a>
          <a href="https://x.com/Rootzhanggen" target="_blank" rel="noopener noreferrer" title="X" aria-label="X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.9 2H22l-7.6 8.6L23.2 22h-6.9l-5.4-7.1L4.6 22H1.4l8-9.1L1 2h7.1l4.9 6.5zM17.2 20h2.1L7 3.9H4.8z"/>
            </svg>
          </a>
          <a href="mailto:zhanggenlove@gmail.com" :aria-label="t('about.email')" title="zhanggenlove@gmail.com"><Mail :size="20" /></a>
        </div>
      </div>
      <div class="legal">
        <p>{{ t('footer.copyright', { year }) }}</p>
        <router-link :to="'/' + locale + '/privacy'">{{ t('footer.sitePrivacy') }}</router-link>
        <router-link :to="'/' + locale + '/terms'">{{ t('footer.siteTerms') }}</router-link>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--line); }
.festive { border: 0; }
.festive .links { border-top: 1px solid var(--line); }
.links, .legal, nav, .contact { display: flex; align-items: center; gap: 25px; }
.links { padding-block: 44px; justify-content: space-between; font-size: 15px; font-weight: 540; }
.legal { font-size: 13px; color: var(--muted); border-top: 1px solid var(--line); padding-block: 24px 32px; }
p { margin-right: auto; }
.contact { gap: 8px; }
.contact a { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--line); }
a { transition: color .2s, border-color .2s; }
a:hover { color: var(--accent); border-color: currentColor; }
@media (max-width: 700px) {
  .links { flex-direction: column; gap: 23px; padding-block: 32px; }
  .legal { flex-wrap: wrap; justify-content: center; gap: 14px 22px; }
  p { width: 100%; text-align: center; order: 1; }
}
</style>
