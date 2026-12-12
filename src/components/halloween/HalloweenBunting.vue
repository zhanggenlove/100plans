<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <svg width="100%" height="44" fill="none" aria-hidden="true">
    <defs>
      <pattern :id="id" width="360" height="44" patternUnits="userSpaceOnUse">
        <path class="string" d="M-1 0Q180 32 361 0" stroke-width="1.4" />
        <g stroke="#392641" stroke-linejoin="round" stroke-width="1.1">
          <g v-for="(flag,i) in [[27,4.5,10],[68,9.8,8],[110,13.5,4],[250,13.5,-4],[292,9.8,-8],[333,4.5,-10]]"
            :key="i" :transform="'translate('+flag[0]+' '+flag[1]+') rotate('+flag[2]+')'">
            <path :fill="i % 2 ? '#654389' : '#f79738'" d="M-10 0H10L1 19Z" />
            <path v-if="i % 2" fill="#ffe3a2" stroke="none" d="M0 2Q1 7 5 7Q1 7 0 12Q-1 8-5 7Q-1 6 0 2" />
            <path v-else fill="#38273a" stroke="none" d="M-6 3Q-1 4 0 6Q4 3 6 3L5 7Q2 6 0 10Q-3 6-5 7Z" />
          </g>
          <g transform="translate(180 15)">
            <g class="ghost">
              <path d="M-10 20C-7 13-13 2 0 1C12 0 8 12 11 21L5 18Q2 25-4 18Q-10 24-10 20Z" fill="#fffbed" />
              <path d="M-3 8V10M3 8V10" stroke-linecap="round" stroke-width="2" />
              <path d="M-1 11Q0 13 1 11" />
              <path d="M-6 11h1m10 0h1" stroke="#f18557" stroke-width="2" stroke-linecap="round" />
            </g>
          </g>
        </g>
        <g fill="#ffbb43">
          <circle v-for="x in [145,215]" :key="x" :cx="x" cy="18" r="3.2" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="44" :fill="'url(#'+id+')'" />
  </svg>
</template>

<style scoped>
svg { pointer-events: none; }
.string { stroke: #493055; }
.dark .string { stroke: #87729c; }
circle { filter: drop-shadow(0 0 3px #ffbd45); }
@media (prefers-reduced-motion: no-preference) {
  .ghost { animation: sway 4s ease-in-out infinite alternate; }
}
@keyframes sway { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
</style>
