<script setup lang="ts">
import { ArrowUpRight, Download } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { Product } from '@/types/product'

defineProps<{ product: Product; closing?: boolean }>()
const { t } = useI18n()
</script>

<template>
  <div class="actions">
    <a
      v-if="product.appStoreUrl"
      :href="product.appStoreUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Download :size="17" />
      {{ t(closing ? 'ms.ctaButton' : 'ms.cta') }}
    </a>
    <template v-if="product.gumroadUrl">
      <a :href="product.gumroadUrl" target="_blank" rel="noopener noreferrer">
        {{ t(closing ? 'zzzappy.ctaButton' : 'zzzappy.cta') }}
        <ArrowUpRight :size="17" />
      </a>
      <a
        href="https://zhanggenlove.gumroad.com/l/zzzappy-trial"
        target="_blank"
        rel="noopener noreferrer"
        class="trial"
      >
        {{ t(closing ? 'zzzappy.ctaTrialButton' : 'zzzappy.ctaTrial') }}
      </a>
    </template>
  </div>
</template>

<style scoped>
.actions { display: flex; flex-wrap: wrap; gap: 10px; }
.actions a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 23px;
  background: var(--ink);
  color: var(--paper);
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  transition: transform .3s var(--ease), background-color .25s, color .25s;
}
.actions .trial {
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--line);
  color: var(--ink);
}
.actions a:hover {
  transform: translateY(-2px);
  background-color: var(--ink);
  color: var(--paper);
}
.actions a:active { transform: scale(.97); }
@media (max-width: 440px) {
  .actions a { padding-inline: 16px; font-size: 13px; }
}
</style>
