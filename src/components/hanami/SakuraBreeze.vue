<script setup lang="ts">
import { useRoute } from 'vue-router'

defineProps<{ paused: boolean }>()
const route = useRoute()
// Stagger the starts so the petals are already in the air when the scene opens.
const petals = Array.from({ length: 36 }, (_, i) => ({
  left: ((i*13 % 36 + Math.random()) / 36 * 112 - 12) + '%',
  width: (8 + Math.random() * 9) + 'px',
  '--time': (11 + Math.random() * 11) + 's',
  '--phase': (-Math.random() * 23) + 's',
  '--wind': (35 + Math.random() * 136) + 'px',
  '--spin': (3.2 + Math.random() * 5) + 's',
}))
</script>

<template>
  <div class="sakura-breeze" :class="{ paused, quiet: route.name !== 'home' }" aria-hidden="true">
    <i v-for="(style,i) in petals" :key="i" :style="style">
      <svg viewBox="0 0 18 26" fill="currentColor">
        <path d="M9 25C0 20-2 8 5 1L9 6L13 1C21 9 16 22 9 25Z" stroke="#e889a5" stroke-width=".7"/>
        <path d="M9 25Q5 16 10 7Q10 22 15 17Z" fill="#ec7796" opacity=".45"/>
      </svg>
    </i>
  </div>
</template>

<style scoped>
.sakura-breeze {
  pointer-events: none;
  position: fixed;
  overflow: hidden;
  inset: 0;
  z-index: 20;
  transition: opacity .4s;
  mask-image: linear-gradient(90deg,#000e,#0004 18%,#0003 78%,#000d);
}
.quiet { mask-image: linear-gradient(90deg,#000b,transparent 18%,transparent 82%,#000b); }
i { position: absolute; animation: drift var(--time) var(--phase) linear infinite; }
svg { width: 100%; color: #ff91af; animation: spin var(--spin) var(--phase) linear infinite; }
i:nth-child(3n) svg { color: #ffe6ee; animation-direction: reverse; }
i:nth-child(3n+1) svg { color: #ffb6ce; }
.paused { opacity: 0; }
.paused :is(i,svg) { animation-play-state: paused; }
@keyframes drift {
  0% { transform: translate(0, -35px); }
  24% { transform: translate(var(--wind), 22vh); }
  51% { transform: translate(2vw, 51vh); }
  77% { transform: translate(calc(var(--wind) + 7vw), 77vh); }
  100% { transform: translate(7vw, 104vh); }
}
@keyframes spin {
  0% { transform: rotate(0) rotateX(32deg); }
  48% { transform: rotate(174deg) rotateX(204deg); }
  100% { transform: rotate(360deg) rotateX(392deg); }
}
@media (max-width: 760px) { i:nth-child(n+19) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .sakura-breeze { display: none; } }
</style>
