<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const colors = ['#ffba45', '#49b9c3', '#ff8760', '#ffcf53', '#ec745e']
</script>

<template>
  <svg width="100%" height="42" aria-hidden="true">
    <defs>
      <pattern :id="id" patternUnits="userSpaceOnUse" width="310" height="42">
        <path class="cord" d="M0 0Q86 22 154 1Q251 29 311 0" fill="none" />
        <g v-for="([x,y],i) in [[17,14],[77,23],[135,12],[200,26],[273,17]]" :key="i"
          :transform="'translate(' + x + ' ' + y + ')'">
          <path :d="'M0 0V-' + y" class="cord" stroke-dasharray="2 2" />
          <g class="charm" :style="{ animationDelay: (-i * 1.3) + 's' }">
            <path v-if="i === 1 || i === 3" fill="#ffcb4d" stroke="#132d51" stroke-width="1.25" stroke-linejoin="round"
              d="M0-9 3-3 10-2 5 3 6 10 0 7-7 10-5 3-10-2-3-3Z" />
            <path v-else :fill="colors[i]" d="M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9" />
          </g>
        </g>
        <circle v-for="(x,i) in [41,97,158,236,304]" :key="x" :cx="x" :cy="[9,11,4,15,5][i]" :fill="colors[i]" r="2.7" />
      </pattern>
    </defs>
    <rect width="100%" height="42" :fill="'url(#'+id+')'" />
  </svg>
</template>

<style scoped>
svg { pointer-events: none; }
.cord { stroke: #31516b; stroke-width: 1.2; }
.dark .cord { stroke: #8babbc; }
.dark .charm { filter: drop-shadow(0 0 3px #ffbd4455); }
@media (prefers-reduced-motion: no-preference) {
  .charm { animation: sway 3.1s ease-in-out infinite alternate; transform-origin: 0 -9px; }
}
@keyframes sway { from { transform: rotate(-15deg); } to { transform: rotate(15deg); } }
</style>
