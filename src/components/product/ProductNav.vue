<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { products } from '@/data/products'

const props = defineProps<{ slug: string }>()
const { t, locale } = useI18n()
const index = computed(() => products.findIndex(p => p.slug === props.slug))
</script>

<template>
  <nav class="app-nav" :aria-label="t('nav.products')">
    <router-link :to="`/${locale}#products`">
      <ArrowLeft :size="17" aria-hidden="true" />
      {{ t('nav.products') }}
    </router-link>
    <div>
      <router-link
        v-if="index > 0"
        :to="`/${locale}/app/${products[index - 1].slug}`"
        :aria-label="`${t('product.prev')} · ${products[index - 1].name}`"
        :title="products[index - 1].name"
      ><ChevronLeft :size="18" /></router-link>
      <span>{{ String(index + 1).padStart(2, '0') }} / {{ products.length }}</span>
      <router-link
        v-if="index < products.length - 1"
        :to="`/${locale}/app/${products[index + 1].slug}`"
        :aria-label="`${t('product.next')} · ${products[index + 1].name}`"
        :title="products[index + 1].name"
      ><ChevronRight :size="18" /></router-link>
    </div>
  </nav>
</template>

<style scoped>
.app-nav, .app-nav div, .app-nav a {
  display: flex;
  align-items: center;
  gap: 8px;
}
a { transition: color .2s, background-color .2s; }
a:hover { color: var(--accent); }
.app-nav {
  justify-content: space-between;
  padding-top: 24px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
}
.app-nav div { font-size: 13px; font-variant-numeric: tabular-nums; letter-spacing: .05em; }
.app-nav a { min-height: 40px; }
.app-nav div a { width: 36px; justify-content: center; }
.app-nav div a:hover { background: var(--soft); border-radius: 50%; }
@media (max-width: 760px) {
  .app-nav { padding-top: 10px; }
}
</style>
