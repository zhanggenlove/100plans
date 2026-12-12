<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
defineProps<{ paused: boolean }>()
const colors = ['#ffad24', '#f56951', '#2fb9b3', '#9684e3', '#ffc647']
const pieces = Array.from({ length: 41 }, (_, i) => ({
  left: (i * 19 % 41 + Math.random()) * 100 / 41 + '%',
  background: colors[i % colors.length],
  '--delay': -Math.random() * 24 + 's',
  '--drift': (Math.random() - .5) * 125 + 'px',
  '--speed': 11 + Math.random() * 12 + 's',
}))
</script>

<template>
  <div class="confetti" :class="{ paused, quiet: route.name !== 'home' }" aria-hidden="true">
    <i v-for="(piece, n) in pieces" :key="n" :style="piece" />
  </div>
</template>

<style scoped>
.confetti {
  position: fixed;
  pointer-events: none;
  inset: 0;
  z-index: 20;
  overflow: hidden;
  opacity: .8;
  mask-image: linear-gradient(90deg, #000, #0003 22%, #0003 80%, #000);
  transition: opacity .4s;
}
.quiet { mask-image: linear-gradient(90deg, #0008, transparent 19%, transparent 81%, #0008); }
i {
  position: absolute;
  width: 5px;
  height: 10px;
  border-radius: 1px;
  animation: fall var(--speed) linear var(--delay) infinite;
}
i:nth-child(3n) { width: 7px; height: 7px; border-radius: 50%; }
i:nth-child(4n) {
  width: 13px;
  height: 13px;
  clip-path: polygon(50% 0, 65% 32%, 100% 37%, 74% 63%, 81% 99%, 50% 80%, 18% 99%, 25% 63%, 0 37%, 35% 32%);
}
@keyframes fall {
  from { transform: translate(0,-3vh) rotate(0) rotateY(0); }
  25% { transform: translate(var(--drift),24vh) rotate(115deg) rotateY(270deg); }
  50% { transform: translate(0,51vh) rotate(230deg) rotateY(540deg); }
  75% { transform: translate(calc(-1 * var(--drift)),78vh) rotate(345deg) rotateY(810deg); }
  to { transform: translate(0,105vh) rotate(460deg) rotateY(1080deg); }
}
.paused { opacity: 0; }
.paused i { animation-play-state: paused; }
@media (max-width: 760px) { i:nth-child(n+20) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .confetti { display: none; } }
</style>
