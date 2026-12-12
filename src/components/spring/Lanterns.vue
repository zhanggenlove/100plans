<script setup lang="ts">
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <svg class="lanterns" width="100%" height="54" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="id+'-red'">
        <stop stop-color="#c4121b"/><stop offset=".45" stop-color="#ff5c2b"/><stop offset="1" stop-color="#ce1018"/>
      </linearGradient>
      <pattern :id="id" width="272" height="54" patternUnits="userSpaceOnUse">
        <path class="cord" d="M0 0Q136 27 272 0" stroke-width="1.4"/>
        <g v-for="([x,y,s],i) in [[39,6.5,1],[136,13,.74],[233,6.5,1]]" :key="i"
          :transform="'translate('+x+' '+y+') scale('+s+')'">
          <g class="silk" :style="{ animationDelay: -i * 1.7 + 's' }">
            <path d="M0 0V7M0 26V39" stroke="#8d2420" stroke-width="1.6" />
            <circle cy="34" r="2" fill="#ffcc40"/>
            <path d="M-1 36L-2 45H2L1 36Z" fill="#de3430"/>
            <rect x="-7" y="4" width="14" height="26" rx="2" stroke="#a42b14" fill="#ffc94b" stroke-width="1.1"/>
            <path d="M0 7C-23 6-21 28 0 27C21 28 23 6 0 7Z" :fill="'url(#'+id+'-red)'" stroke="#9d191a" stroke-width="1.3"/>
            <path d="M-5 7Q-15 17-5 27M5 7Q15 17 5 27M0 7V27" stroke="#ffbd49" stroke-width="1.15"/>
            <path d="M-13 13L-11 11" stroke="#ffe599" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </g>
        <g fill="#ffcd53" stroke="#bc6224" stroke-width="1">
          <path d="M86 10L91 15L86 20L81 15ZM186 10L191 15L186 20L181 15Z" />
          <circle cx="86" cy="24" r="1.75"/><circle cx="186" cy="24" r="1.75"/>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="54" :fill="'url(#'+id+')'" />
  </svg>
</template>

<style scoped>
.lanterns { pointer-events: none; }
.cord { stroke: #af491f; }
.dark .cord { stroke: #e59a58; }
.dark .silk { filter: drop-shadow(0 0 5px #ff7d21a8); }
@media (prefers-reduced-motion: no-preference) {
  .silk { animation: breeze 3.7s ease-in-out infinite alternate; }
}
@keyframes breeze { from { transform: rotate(-6deg); } to { transform: rotate(7deg); } }
</style>
