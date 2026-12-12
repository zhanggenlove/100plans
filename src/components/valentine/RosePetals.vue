<script setup lang="ts">
import { useRoute } from 'vue-router'

defineProps<{ paused: boolean }>()
const route = useRoute()
const petals = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 11 % 28 + Math.random()) * 100 / 28 + '%',
  '--size': 8 + Math.random() * 11 + 'px',
  '--drift': (Math.random() - .5) * 157 + 'px',
  animationDelay: -Math.random() * 21 + 's',
  animationDuration: 12 + Math.random() * 10 + 's',
}))
</script>

<template>
  <div class="petals" :class="{ paused, quiet: route.name !== 'home' }" aria-hidden="true">
    <svg v-for="(style,i) in petals" :key="i" viewBox="0 0 25 24" :style="style">
      <path d="M2 2C10 4 18-2 21 5C28 8 22 19 11 22Q1 18 2 2" fill="currentColor"/>
      <path d="M2 2Q12 10 21 5Q10 15 11 22Q2 18 2 2" fill="#ac1a55" opacity=".28" />
    </svg>
  </div>
</template>

<style scoped>
.petals {
  position: fixed;
  pointer-events: none;
  inset: 0;
  z-index: 20;
  overflow: hidden;
  mask-image: linear-gradient(90deg,#000c,#0003 18%,#0002 80%,#000c);
  transition: opacity .4s;
}
.quiet { mask-image: linear-gradient(90deg,#0009,transparent 16%,transparent 84%,#0009); }
svg { width: var(--size); position: absolute; color: #f05c7b; animation: fall linear infinite; }
svg:nth-child(2n) { color: #fa99ae; }
svg:nth-child(3n) { color: #ffc3c0; }
.paused { opacity: 0; }
.paused svg { animation-play-state: paused; }
@keyframes fall {
  0% { transform: translateY(-28px) rotate(0); }
  23% { transform: translate(var(--drift),22vh) rotate(86deg) rotateX(125deg); }
  49% { transform: translate(0,49vh) rotate(32deg) rotateX(220deg); }
  73% { transform: translate(calc(-1 * var(--drift)),75vh) rotate(147deg) rotateX(300deg); }
  100% { transform: translate(0,103vh) rotate(215deg) rotateX(410deg); }
}
@media (max-width: 760px) { svg:nth-child(n+16) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .petals { display: none; } }
</style>
