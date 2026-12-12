<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const flags = ['#ff6a57', '#ffce45', '#46cbb4', '#ff97b0', '#619af2', '#ffae3c']
</script>

<template>
  <svg width="100%" height="44" fill="none" aria-hidden="true">
    <defs>
      <pattern :id="id" width="324" height="44" patternUnits="userSpaceOnUse">
        <path d="M0 0Q162 24 324 0" class="string" stroke-width="1.6" />
        <g v-for="(color, i) in flags" :key="i"
          :transform="`translate(${i*54+27} ${12-1.33*(i-2.5)**2}) rotate(${(2.5-i)*2.8})`">
          <g class="flag" :style="{ animationDelay: -i * .83+'s' }">
            <path d="M-15 0H15L1 27Q0 29-1 27Z" :fill="color" stroke="#2a4771" stroke-width="1.25" stroke-linejoin="round" />
            <path v-if="i % 3 === 0" d="M0 4L2 8L7 9L3 12L4 17L0 15L-4 17L-3 12L-7 9L-2 8Z" fill="#fff8df" />
            <path v-else-if="i % 3 === 1" d="M-10 6H10M-7 13H7" stroke="#fff8db" stroke-width="3.6" />
            <path v-else d="M-7 6h.2M0 6h.2M7 6h.2M-3 12h.2M3 12h.2M0 18h.2" stroke="#fff8db" stroke-width="3.2" stroke-linecap="round" />
          </g>
          <circle cx="-24" cy="2" r="2.6" fill="#ffffeb" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="44" :fill="'url(#'+id+')'" />
  </svg>
</template>

<style scoped>
svg { pointer-events: none; }
.string { stroke: #49658c; }
.dark .string { stroke: #9fbbe3; }
@media (prefers-reduced-motion: no-preference) {
  .flag { animation: sway 3.2s ease-in-out infinite alternate; }
}
@keyframes sway {
  from { transform: skewX(-6deg) scaleY(.97); }
  to { transform: skewX(8deg) scaleY(1); }
}
</style>
