<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
defineProps<{ paused: boolean }>()
const particles = Array.from({ length: 38 }, (_, i) => ({
  left: (i * 17 % 38 + Math.random()) * 100 / 38 + '%',
  '--delay': -Math.random() * 25 + 's',
  '--drift': (Math.random() - .5) * 116 + 'px',
  '--duration': 13 + Math.random() * 12 + 's',
  '--size': 3 + Math.random() * 4 + 'px',
}))
</script>

<template>
  <div class="golden-dust" :class="{ paused, quiet: route.name !== 'home' }" aria-hidden="true">
    <i v-for="(style,n) in particles" :key="n" :style="style">
      <svg v-if="n % 6 === 0" viewBox="0 0 24 24">
        <path d="M12 1A11 11 0 1 1 11.99 1ZM8 8V16H16V8Z" fill-rule="evenodd" fill="#ffbe3a" />
        <circle cx="12" cy="12" r="9" stroke="#e98b17" stroke-width="1.5" fill="none" />
      </svg>
    </i>
  </div>
</template>

<style scoped>
.golden-dust {
  position: fixed;
  pointer-events: none;
  inset: 0;
  z-index: 20;
  overflow: hidden;
  mask-image: linear-gradient(90deg,#000c,#0003 20%,#0003 83%,#000c);
  transition: opacity .4s;
}
.quiet { mask-image: linear-gradient(90deg,#0008,transparent 19%,transparent 81%,#0008); }
i {
  position: absolute;
  width: var(--size);
  height: var(--size);
  animation: flutter var(--duration) linear var(--delay) infinite;
}
i:empty { background: #ffb117; border-radius: 2px; }
i:nth-child(3n):empty { background: #f76b4b; border-radius: 60% 10% 60% 30%; width: 7px; height: 11px; }
i:nth-child(4n):empty { background: #ffca32; width: 11px; height: 13px; clip-path: polygon(50% 0,62% 36%,100% 50%,62% 63%,50% 100%,36% 63%,0 50%,36% 36%); }
svg { width: 16px; max-width: none; }
@keyframes flutter {
  0% { transform: translate(0,-4vh) rotate(0) rotateY(0); }
  25% { transform: translate(var(--drift),23vh) rotate(90deg) rotateY(180deg); }
  50% { transform: translate(0,50vh) rotate(180deg) rotateY(360deg); }
  75% { transform: translate(calc(-1 * var(--drift)),77vh) rotate(270deg) rotateY(540deg); }
  100% { transform: translate(0,104vh) rotate(360deg) rotateY(720deg); }
}
.paused { opacity: 0; }
.paused i { animation-play-state: paused; }
@media (max-width: 760px) { i:nth-child(n+20) { display: none; } }
@media (prefers-reduced-motion: reduce), print { .golden-dust { display: none; } }
</style>
