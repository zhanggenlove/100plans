<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSeasonStore } from '@/stores/season'
import Sakura from '@/components/hanami/Sakura.vue'
const { locale } = useI18n()
const season = useSeasonStore()
</script>

<template>
  <router-link class="wordmark" :to="'/' + locale">
    <img src="/favicon.svg" width="37" height="34" alt="" />100Plans
    <svg v-if="season.active === 'hanami'" viewBox="0 0 48 42" class="petal" aria-hidden="true">
      <Sakura transform="translate(21 21)" fill="#ffbfd0" />
      <Sakura transform="translate(37 28) scale(.48)" fill="#ffede8" />
    </svg>
    <svg v-else-if="season.active === 'valentine'" class="beret" viewBox="0 0 44 32" aria-hidden="true" stroke="#562039" stroke-width="1.7" stroke-linejoin="round">
      <path d="M20 8q-2-5 2-6l3 1-1 5" fill="#ad1833"/>
      <path d="M9 22C-3 18 2 9 18 7C31 3 47 13 37 22Z" fill="#e44155"/>
      <path d="M7 20Q22 17 37 20L34 25Q21 23 10 26Z" fill="#b22041"/>
      <path d="M8 15l6-4" stroke="#ffa098" stroke-width="2.6"/>
      <path d="M29 18Q19 10 26 10L29 12Q33 7 35 12Q36 15 29 18" stroke-width="1.2" fill="#ffda82"/>
    </svg>
    <svg v-else-if="season.active === 'children'" class="cap" viewBox="0 0 44 38" aria-hidden="true" stroke="#203156" stroke-width="1.7" stroke-linejoin="round">
      <g class="propeller">
        <path d="M20 6C1 14 0-2 20 5C41-2 38 13 20 6Z" fill="#ffcc43" />
        <circle cx="20" cy="6" r="2.4" fill="#ff644c" />
      </g>
      <path d="M20 8V14M5 28C5 6 35 6 35 28Z" fill="#ff674b"/>
      <path d="M15 28Q15 15 20 12Q27 15 27 28Z" fill="#ffcd38"/>
      <path d="M4 27Q21 24 36 27L41 31Q37 36 21 31L5 32Z" fill="#50dcc1" />
    </svg>
    <svg v-else-if="season.active === 'spring'" class="ingot" viewBox="0 0 42 32" aria-hidden="true" stroke="#702b14" stroke-width="1.6" stroke-linejoin="round">
      <path d="M2 11Q18 20 39 11Q34 28 24 28Q5 27 2 11Z" fill="#ee761c" />
      <ellipse cx="21" cy="13" rx="12" ry="9" fill="#ffcd45" />
      <path d="M3 10Q19 24 38 10L31 26Q21 32 10 26Z" fill="#ffb421" />
      <path d="M13 12Q15 7 20 7M9 17L13 23M17 24L19 25" fill="none" stroke="#fff6af" stroke-width="2.5" stroke-linecap="round" />
      <path fill="#ffda62" d="M34 1L36 5L40 6L36 8L34 12L32 8L28 6L32 5Z" />
    </svg>
    <svg v-else-if="season.active === 'newyear'" class="party-hat" viewBox="0 0 40 36" aria-hidden="true" stroke="#1c3254" stroke-width="1.6" stroke-linejoin="round">
      <path d="M7 28L19 6Q28 17 32 28Q19 33 7 28Z" fill="#ffc348" />
      <path d="M10 22l13-10 4 6-16 11-4-1Z" fill="#f16e5d" />
      <path d="M6 27Q19 30 32 26L34 30Q19 35 4 31Z" fill="#fff9dc" />
      <path d="M19 1L21 5H26L22 9L23 13L18 11L14 14L15 9L11 6L16 5Z" fill="#ffe067" />
      <path d="M30 8l5-5M32 13h6M7 13l-5-3" stroke="#e79422" stroke-linecap="round" />
    </svg>
    <svg v-else-if="season.active === 'christmas'" viewBox="0 0 40 30" aria-hidden="true" stroke="#192a26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
.party-hat { top: -.19em; }
.ingot { width: 1em; top: -.15em; }
.beret { top: -.17em; }
.petal { top: -.23em; right: -.62em; }
.cap { top: -.33em; right: -.57em; }
.propeller { transform-origin: 20px 6px; }
.wordmark:hover .propeller { animation: whirl .48s linear infinite; }
@keyframes whirl { 50% { transform: scaleX(-1); } }
.wordmark:hover svg { transform: translateY(-2px) rotate(26deg); }
img { transition: transform .55s var(--ease); }
.wordmark:hover img { transform: translate(2px,-3px) rotate(-10deg); }
@media (max-width: 700px) {
  .wordmark { font-size: 22px; gap: 6px; }
  img { width: 30px; }
}
</style>
