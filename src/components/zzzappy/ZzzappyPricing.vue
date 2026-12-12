<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Check } from 'lucide-vue-next'
const { t } = useI18n()
</script>

<template>
  <div class="pricing">
    <div class="price">
      <strong>{{ t('zzzappy.pricingPrice') }}</strong>
      <span>{{ t('zzzappy.pricingOnetime') }}</span>
    </div>
    <h3>{{ t('zzzappy.pricingIncludes') }}</h3>
    <ul>
      <li v-for="n in 4" :key="n"><Check :size="17" />{{ t(`zzzappy.pricingBullet${n}`) }}</li>
    </ul>
    <p>{{ t('zzzappy.pricingNote') }}</p>
  </div>
</template>

<style scoped>
.pricing { padding: clamp(22px, 3vw, 40px); border: 1px solid var(--line); border-radius: 20px; background: var(--surface); }
.price, li { display: flex; align-items: center; gap: 12px; }
.price { justify-content: space-between; border-bottom: 1px dashed var(--line); padding-bottom: 20px; margin-bottom: 20px; }
strong { font: 500 48px/1 var(--serif); letter-spacing: -.045em; }
.price span, p { font-size: 14px; color: var(--muted); }
ul { display: grid; gap: 10px; margin-block: 16px 22px; font-size: 15px; }
svg { color: var(--accent); flex-shrink: 0; }
</style>
