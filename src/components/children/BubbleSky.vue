<script setup lang="ts">
import { useRoute } from 'vue-router'

defineProps<{ paused: boolean }>()
const route = useRoute()
const bubbles = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 7 % 18 + Math.random()) * 100 / 18 + '%',
  '--size': 11 + Math.random() * 26 + 'px',
  '--drift': (Math.random() - .5) * 108 + 'px',
  animationDelay: -Math.random() * 24 + 's',
  animationDuration: 14 + Math.random() * 10 + 's',
}))
</script>

<template>
  <div class="bubble-sky" aria-hidden="true" :class="{ paused, quiet: route.name !== 'home' }">
    <i v-for="(style, n) in bubbles" :key="n" :style="style" />
  </div>
</template>

<style scoped>
.bubble-sky {
  position: fixed;
  pointer-events: none;
  inset: 0;
  z-index: 20;
  overflow: hidden;
  mask-image: linear-gradient(90deg,#000e,#0003 20%,#0002 78%,#000e);
  transition: opacity .35s;
}
.quiet { mask-image: linear-gradient(90deg,#0009,transparent 16%,transparent 84%,#0009); }
i {
  position: absolute;
  bottom: -44px;
  width: var(--size);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 27% 26%,#fff 5%,transparent 10%),
    radial-gradient(ellipse at 41% 18%,#fffe 2%,transparent 5%),
    radial-gradient(circle,transparent 48%,#b6fcf99e 58%,#ffffffc4 64%,#90ceff 67%),
    linear-gradient(150deg,#fe8ccf,transparent 45%,#a9e7ff6b 60%,#91eae4 75%,#f6b0f3);
  box-shadow: 0 0 0 1px #5d8cce8c;
  animation: rise linear infinite;
}
@keyframes rise {
  0% { transform: translateY(0) scale(.7); }
  24% { transform: translate(var(--drift),-28vh); }
  50% { transform: translate(0,-55vh); }
  77% { transform: translate(calc(-1 * var(--drift)),-84vh); }
  100% { transform: translate(0,calc(-100vh - 90px)) scale(1.07); }
}
.paused { opacity: 0; }
.paused i { animation-play-state: paused; }
@media (max-width: 760px) { i:nth-child(n+10) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .bubble-sky { display: none; } }
</style>
