<script setup lang="ts">
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <svg width="100%" height="43" aria-hidden="true" fill="none">
    <defs>
      <pattern :id="id" patternUnits="userSpaceOnUse" width="246" height="43">
        <path d="M0 0Q123 35 246 0" stroke="#be7a4e" stroke-width="1.2"/>
        <path d="M0 0Q123 35 246 0" stroke="#fff7da" stroke-width="3.4" stroke-dasharray=".1 9" stroke-linecap="round"/>
        <g v-for="(x,i) in [41,123,205]" :key="x" :transform="'translate('+x+' '+(i===1?17:10)+')'">
          <g class="pendant" :style="{animationDelay: -i*1.5+'s'}">
            <path d="M0 0V10" stroke="#ad6941" stroke-width="1.4"/>
            <circle r="2.6" fill="#ffdf94" stroke="#aa673a"/>
            <g v-if="i === 1">
              <path d="M0 22C-18 11-5 4 0 10C6 4 17 12 0 22Z" fill="#e34365" stroke="#95324d" stroke-width="1.4"/>
              <path d="M-5 13Q-5 11-3 11" stroke="#ffdfc9" stroke-width="2" stroke-linecap="round"/>
            </g>
            <path v-else d="M0 4Q1 11 6 12Q1 13 0 20Q-1 13-6 12Q-1 11 0 4Z" fill="#ffdc8e" stroke="#bf8348"/>
          </g>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="43" :fill="'url(#'+id+')'"/>
  </svg>
</template>

<style scoped>
svg { pointer-events: none; }
.dark .pendant { filter: drop-shadow(0 1px 4px #ffb17d80); }
@media (prefers-reduced-motion: no-preference) {
  .pendant { animation: sway 4s ease-in-out infinite alternate; }
}
@keyframes sway { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }
</style>
