<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
</script>

<template>
  <router-link class="wordmark" :to="'/' + locale">
    <img src="/favicon.svg" width="37" height="34" alt="" />100Plans
  </router-link>
</template>

<style scoped>
.wordmark { display: inline-flex; align-items: center; gap: 8px; font-weight: 760; font-size: 26px; letter-spacing: -.061em; }
img { transition: transform .55s var(--ease); }
.wordmark:hover img { transform: translate(2px,-3px) rotate(-10deg); }
@media (max-width: 700px) {
  .wordmark { font-size: 22px; gap: 6px; }
  img { width: 30px; }
}
</style>
