<script setup lang="ts">
import { useId } from 'vue'
import { useRoute } from 'vue-router'
import Sakura from './Sakura.vue'

const id = useId()
const route = useRoute()
const flowers = [
  [6, 62, .85], [18, 24, 1.16], [43, 44, .95], [54, 13, .89], [36, 76, .56],
  [79, 22, .72], [100, 11, 1.05], [128, 27, .62], [117, 47, .87], [147, 42, .53],
  [180, 1, .98], [193, 20, .65], [212, 30, .81], [229, 14, .66], [238, 42, .55],
  [274, 10, 1.13], [298, 26, .71], [314, 4, .6], [352, 7, .57], [371, 28, .74],
  [393, 18, .58], [426, 27, .44], [458, 15, .43],
] as const
</script>

<template>
  <div class="boughs" :class="{ compact: route.name !== 'home' }" aria-hidden="true">
    <svg v-for="side in [0,1]" :key="side" viewBox="0 0 480 146" fill="none" stroke-linecap="round">
      <defs>
        <Sakura :id="id+side+'-bloom'" />
        <linearGradient :id="id+side+'-silk'">
          <stop stop-color="#dc4b58" /><stop offset=".27" stop-color="#ff9084"/>
          <stop offset=".5" stop-color="#ffd49d"/><stop offset=".76" stop-color="#ff9489"/>
          <stop offset="1" stop-color="#cf3052"/>
        </linearGradient>
      </defs>
      <g stroke="#593e4f">
        <path fill="#79535d" d="M-12-12V41L42 30L78 37L120 25L154 13L208 18L251 9L314 17L375 10L407 19L463 12L411 15L379 5L325 9L263-4H170L119 11L83 19L46 4Z"/>
        <path d="M-8 28L17 43L34 73M20 45L48 41L58 56M114 23L133 48L180 52M116 20L100 45L82 50M192 10L217 32L240 41L270 38M361 10L381 29L434 29" stroke-width="3.3"/>
        <path d="M45 42L79 25M121 36L149 29L168 31M295 10L313 32L353 37M404 29L416 40M219 34L197 38" stroke-width="1.8"/>
        <g fill="#fd93ad" stroke="#a43d62" stroke-width="1">
          <path v-for="([x,y],i) in [[55,55],[163,30],[178,52],[81,50],[199,39],[266,39],[351,37],[416,40],[456,13]]"
            :key="i" :transform="`translate(${x},${y}) rotate(${i%2 ? -65 : 42})`"
            d="M-4 1Q0-2 4 2Q6 7 0 12Q-7 8-4 1Z"/>
        </g>
      </g>
      <g :transform="side ? 'translate(92 28) scale(.9)' : 'translate(55 31)'">
        <g class="chochin" stroke="#382d45" stroke-width="1.8">
          <path d="M0-8V28" />
          <path d="M-14 26H14Q27 57 14 88H-14Q-27 57-14 26Z" :fill="'url(#'+id+side+'-silk)'"/>
          <path d="M-17 36H17M-19 42H19M-20 48H20M-20 54H20M-20 60H20M-20 66H20M-19 72H19M-17 78H17" opacity=".38" stroke="#943e50" stroke-width="1.3"/>
          <path fill="#3f3145" d="M-14 22H14V28H-14ZM-14 86H14V93H-14Z"/>
          <path d="M-10 24H4M-10 88H2" stroke="#ffc591" stroke-width="1.3" />
          <use :href="'#'+id+side+'-bloom'" transform="translate(0 57) scale(.65)" fill="#fff1dc" />
        </g>
      </g>
      <use v-for="([x,y,s],i) in flowers" :key="i" :href="'#'+id+side+'-bloom'"
        :transform="`translate(${x} ${y}) rotate(${i*29}) scale(${s})`"
        :fill="['#ffacbb','#fff4ef','#ffd2d9','#ffe3e3'][i%4]" />
    </svg>
  </div>
</template>

<style scoped>
.boughs { width: 100%; display: flex; align-items: start; justify-content: space-between; pointer-events: none; }
svg { width: min(39%, 510px); }
svg + svg { transform: scaleX(-1); width: min(38%, 475px); }
svg + svg .chochin { animation-delay: -2.7s; }
.dark .chochin { filter: drop-shadow(0 2px 9px #ffb378b8); }
.compact svg { max-width: 204px; }
@media (min-width: 701px) and (max-width: 960px) {
  svg { max-width: 250px; }
}
@media (max-width: 700px) {
  svg { width: 52%; }
  svg + svg { width: 48%; }
}
@media (prefers-reduced-motion: no-preference) {
  .chochin { animation: sway 3.6s ease-in-out alternate infinite; }
}
@keyframes sway { from { transform: rotate(-4deg); } to { transform: rotate(5deg); } }
</style>
