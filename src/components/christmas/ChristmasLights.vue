<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const colors = ['#cf3441', '#f4ac32', '#188264', '#df4845', '#f9bf44', '#2c9372']
</script>

<template>
  <svg width="100%" height="34" fill="none" aria-hidden="true">
    <defs>
      <pattern :id="id" width="312" height="34" patternUnits="userSpaceOnUse">
        <path class="wire" d="M-1 0Q155 30 313 0" stroke-width="1.45" />
        <g v-for="(color, index) in colors" :key="index"
          :transform="`translate(${26 + index * 52} ${[4.6, 11.25, 14.6, 14.6, 11.25, 4.6][index]}) rotate(${[16,-8,4,10,-10,-19][index]})`">
          <rect x="-2.6" y="-.7" width="5.2" height="5" rx="1" class="socket" />
          <g class="bulb" :style="{ '--delay': -index * 1.35 + 's', color }">
            <circle cx="0" cy="7.4" r="8" fill="currentColor" opacity=".1" />
            <path fill="currentColor" d="M-2.4 3Q-5 6-3 10Q-.2 15 2.6 10Q5 6 2.4 3Z" />
            <path d="M-1.3 5.3q-1 1.8 0 3" stroke="#fff" stroke-opacity=".84" stroke-width="1.4" stroke-linecap="round" />
          </g>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="34" :fill="`url(#${id})`" />
  </svg>
</template>

<style scoped>
svg { pointer-events: none; }
.wire { stroke: #24574e; }
.socket { fill: #24574e; }
.dark .wire { stroke: #86a9a2; }
.dark .socket { fill: #80a59c; }
.dark .bulb { filter: brightness(1.4) drop-shadow(0 0 4px currentColor); }
@media (prefers-reduced-motion: no-preference) {
  .bulb { animation: glow 5.4s ease-in-out infinite var(--delay); }
}
@keyframes glow { 0%, 100% { opacity: .6; } 38%, 66% { opacity: 1; } }
</style>
