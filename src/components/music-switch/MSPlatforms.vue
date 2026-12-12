<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/types/product'
import { platforms } from './platforms'

const { t, locale } = useI18n()
const names = computed(() => ({
  en: { OAuth: 'OAuth', library: 'Library', playlist: 'Playlist', url: 'Public URL', share: 'Share link' },
  zh: { OAuth: 'OAuth 授权', library: '资料库', playlist: '歌单', url: '公开链接', share: '分享链接' },
  ja: { OAuth: 'OAuth', library: 'ライブラリ', playlist: 'プレイリスト', url: '公開URL', share: '共有リンク' },
})[locale.value as Locale])
</script>

<template>
  <section class="spread columns">
    <div>
      <h2>{{ t('ms.platformTitle') }}</h2>
      <p class="copy mt-4">{{ t('ms.platformDesc') }}</p>
    </div>
    <ul>
      <li v-for="p in platforms" :key="p.key">
        <img :src="`/images/platforms/${p.logo}.png`" width="46" height="46" alt="" class="app-icon" loading="lazy" />
        <div>
          <h3>{{ t(`ms.platform${p.key}`) }}</h3>
          <span>{{ p.capabilities.map(key => names[key]).join(' · ') }}</span>
        </div>
        <span class="ml-auto">{{ t(`ms.platform${p.region}`) }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
li { display: flex; align-items: center; gap: 16px; }
li + li { border-top: 1px solid var(--line); margin-top: 20px; padding-top: 20px; }
li img { flex-shrink: 0; }
li span { font-size: 13px; color: var(--muted); }
@media (max-width: 520px) {
  li { gap: 10px; }
  li img { width: 38px; }
  li span { font-size: 12px; }
}
</style>
