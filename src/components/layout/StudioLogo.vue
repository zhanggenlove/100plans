<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSeasonStore } from '@/stores/season'
const { locale } = useI18n()
const season = useSeasonStore()
</script>

<template>
  <router-link class="wordmark" :to="'/' + locale">
    <img src="/favicon.svg" width="37" height="34" alt="" />100Plans
    <svg v-if="season.active === 'christmas'" viewBox="0 0 40 30" aria-hidden="true" stroke="#192a26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 18Q20-12 35 13L35 18L29 19L26 14L28 22Z" fill="#de3442" />
      <path d="M26 14L23 9M11 14Q15 9 19 8" fill="none" stroke="#ff8883" />
      <path d="M3 16Q8 13 12 15Q16 14 21 16Q31 16 31 21Q32 27 26 26Q14 21 7 23Q-1 24 3 16ZM30 17Q34 13 38 17Q41 22 36 25Q29 26 29 21Z" fill="#fff" />
    </svg>
    <svg v-else-if="season.active === 'halloween'" viewBox="0 0 42 34" aria-hidden="true"
      stroke="#261932" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#574080" d="M9 25C13 18 15 0 27 3L38 6L30 10Q26 13 33 26Z" />
      <path fill="#ff8b32" d="M12 18Q23 21 29 17L31 23L11 24Z" />
      <path fill="#ffd564" d="M19 19L25 19L25 24L19 24Z" />
      <path fill="#44305b" d="M2 26C3 23 11 22 19 23Q39 22 40 26Q37 31 21 30Q0 30 2 26Z" />
      <path stroke="#bca6dc" fill="none" d="M18 13Q20 7 24 6M7 26l5-1" />
    </svg>
  </router-link>
</template>

<style scoped>
.wordmark { position: relative; display: inline-flex; align-items: center; gap: 8px; font-weight: 760; font-size: 26px; letter-spacing: -.061em; }
svg { width: 1.07em; position: absolute; right: -.5em; top: -.04em; transform: rotate(17deg); transition: transform .4s var(--ease); }
.wordmark:hover svg { transform: translateY(-2px) rotate(26deg); }
img { transition: transform .55s var(--ease); }
.wordmark:hover img { transform: translate(2px,-3px) rotate(-10deg); }
@media (max-width: 700px) {
  .wordmark { font-size: 22px; gap: 6px; }
  img { width: 30px; }
}
</style>
