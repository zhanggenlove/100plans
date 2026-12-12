<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowDownToLine, ArrowUpRight, Clock3 } from 'lucide-vue-next'
import type { Product } from '@/types/product'

defineProps<Pick<Product, 'status' | 'appStoreUrl' | 'websiteUrl' | 'gumroadUrl'>>()
const { t } = useI18n()
</script>

<template>
  <div class="actions">
    <span v-if="status === 'coming-soon'" class="availability">
      <Clock3 :size="17" aria-hidden="true" />
      {{ t('product.comingSoon') }}
    </span>
    <a
      v-else-if="appStoreUrl || gumroadUrl"
      :href="appStoreUrl || gumroadUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      <ArrowDownToLine :size="17" aria-hidden="true" />
      {{ appStoreUrl ? t('product.download') : 'Gumroad' }}
    </a>
    <a v-if="websiteUrl" :href="websiteUrl" target="_blank" rel="noopener noreferrer">
      {{ t('product.visitWebsite') }}
      <ArrowUpRight :size="17" aria-hidden="true" />
    </a>
  </div>
</template>

<style scoped>
.actions, .actions a, .availability {
  display: flex;
  align-items: center;
  gap: 10px;
}
.actions {
  flex-wrap: wrap;
  margin-top: 28px;
  font-size: 14px;
  font-weight: 600;
}
.actions a {
  padding: 14px 24px;
  background: var(--ink);
  color: var(--paper);
  border-radius: 100px;
  transition: transform .35s var(--ease), background-color .25s, color .25s;
}
.actions a:hover {
  transform: translateY(-3px);
  background: color-mix(in srgb, var(--ink) 88%, var(--accent));
}
.actions a:active { transform: scale(.97); }
.availability {
  padding: 10px 0;
  color: var(--ink);
}
.availability svg { color: var(--accent); }
@media (max-width: 760px) {
  .actions { margin-top: 18px; }
}
</style>
