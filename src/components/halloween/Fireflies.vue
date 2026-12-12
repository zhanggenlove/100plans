<script setup lang="ts">
import { useRoute } from 'vue-router'

defineProps<{ paused: boolean }>()
const route = useRoute()
const lights = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 17 % 36 + Math.random()) * 100 / 36 + '%',
  top: (i * 7 % 36 + Math.random()) * 100 / 36 + '%',
  '--drift': (Math.random() * 116 - 58) + 'px',
  '--delay': -Math.random() * 15 + 's',
  '--speed': (7 + Math.random() * 8) + 's',
  '--size': (3 + Math.random() * 4) + 'px',
}))
</script>

<template>
  <div class="fireflies" :class="{ paused, quiet: route.name !== 'home' }" aria-hidden="true">
    <i v-for="(style, i) in lights" :key="i" :style="style" />
  </div>
</template>

<style scoped>
.fireflies {
  position: fixed;
  inset: 0;
  z-index: 20;
  overflow: hidden;
  pointer-events: none;
  transition: opacity .45s;
  mask-image: linear-gradient(90deg, black, #0004 20%, #0003 45%, #0008 80%, black);
}
.quiet { mask-image: linear-gradient(90deg, #0008, transparent 22%, transparent 78%, #0008); }
i {
  position: absolute;
  background: #ffb137;
  color: #ffae31;
  width: var(--size);
  height: var(--size);
  border-radius: 100%;
  box-shadow: 0 0 6px currentColor, 0 0 15px currentColor;
  animation: glimmer var(--speed) var(--delay) ease-in-out infinite;
}
.dark i { background: #fff0a5; }
i:nth-child(4n) {
  height: 16px;
  width: 12px;
  border-radius: 0;
  clip-path: polygon(50% 0, 65% 37%, 100% 50%, 65% 62%, 50% 100%, 35% 63%, 0 50%, 35% 38%);
}
.paused { opacity: 0; }
.paused i { animation-play-state: paused; }
@keyframes glimmer {
  0% { transform: translate(0, 68px) scale(.5); opacity: 0; }
  29% { opacity: .98; }
  48% { transform: translate(var(--drift), 0) scale(1); opacity: .34; }
  67% { opacity: .92; }
  100% { transform: translate(0, -91px) scale(.65); opacity: 0; }
}
@media (max-width: 760px) { i:nth-child(n + 19) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .fireflies { display: none; } }
</style>
