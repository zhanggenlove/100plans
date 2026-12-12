<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Star } from 'lucide-vue-next'
import type { useProduct } from '@/composables/useProduct'
import DownloadButton from './DownloadButton.vue'

defineProps<{ app: NonNullable<ReturnType<typeof useProduct>['localized']['value']> }>()
const { t } = useI18n()
</script>

<template>
  <header class="product-heading">
    <img class="app-icon" :src="app.icon" alt="" width="104" height="104" fetchpriority="high" />
    <p class="byline">
      <span>{{ app.category }}</span>
      <span>{{ app.platforms.join(' · ') }}</span>
      <span v-if="Number(app.meta.rating) > 0" class="rating">
        <Star :size="13" fill="currentColor" aria-hidden="true" />
        <span class="sr-only">{{ t('product.rating') }}</span>
        {{ app.meta.rating }}
        <span v-if="app.meta.ratingCount">({{ app.meta.ratingCount }})</span>
      </span>
    </p>
    <h1>{{ app.name }}</h1>
    <p class="subtitle">{{ app.subtitle }}</p>
    <DownloadButton
      :status="app.status"
      :app-store-url="app.appStoreUrl"
      :gumroad-url="app.gumroadUrl"
      :website-url="app.websiteUrl"
    />
  </header>
</template>

<style scoped>
.product-heading { padding-block: 20px; }
.app-icon {
  width: clamp(80px, 8vw, 104px);
  aspect-ratio: 1;
  box-shadow: 0 12px 24px -10px #291f162e, 0 1px 3px #291f1612;
  outline: 1px solid #291f1612;
  outline-offset: -1px;
  animation: icon-in .65s var(--ease) backwards;
}
@keyframes icon-in {
  from { transform: translateY(12px) rotate(-5deg) scale(.94); opacity: 0; }
}
.byline, .rating {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.byline {
  margin-top: 32px;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
}
.byline > span + span::before {
  content: '/';
  margin-inline: 6px 10px;
  opacity: .45;
}
.rating svg { color: var(--accent); }
h1 {
  margin-top: 10px;
  font: 500 clamp(44px, 5vw, 76px)/1.07 var(--serif);
  letter-spacing: -.045em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.subtitle {
  margin-top: 16px;
  font-size: clamp(17px, 1.45vw, 21px);
  line-height: 1.55;
  color: var(--muted);
  max-width: 32ch;
  text-wrap: pretty;
}
@media (max-width: 760px) {
  .product-heading {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 0 18px;
    padding: 0;
  }
  .app-icon {
    grid-row: span 2;
    width: clamp(56px, 17vw, 86px);
  }
  .byline { margin-top: 0; font-size: 12px; }
  h1 { font-size: clamp(30px, 8vw, 46px); margin-top: 5px; }
  .subtitle, .actions { grid-column: 1 / -1; max-width: none; }
}
</style>
