<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
</script>

<template>
  <ul>
    <li v-for="amount in [200, 800, 2500, 8000]" :key="amount">
      <strong>{{ amount.toLocaleString(locale) }}</strong>
      {{ t('ms.pricingCredit') }}
      <span>≈ {{ amount.toLocaleString(locale) }} {{ t('ms.pricingSong') }}</span>
    </li>
  </ul>
</template>

<style scoped>
ul { border-block: 1px solid var(--line); }
li { display: flex; align-items: baseline; padding-block: 18px; gap: 10px; font-size: 15px; }
li + li { border-top: 1px dashed var(--line); }
strong { font: 500 32px/1 var(--serif); letter-spacing: -.045em; }
li span { margin-left: auto; font-size: 14px; color: var(--muted); }
</style>
