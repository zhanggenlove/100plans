<script setup lang="ts">
import { Snowflake } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const route = useRoute()
defineProps<{ paused: boolean }>()
// Randomize once per snowfall. CSS drives the motion without a per-frame JS loop.
const flakes = Array.from({ length: 64 }, (_, i) => {
  const depth = Math.random()
  const crystal = i % 7 === 0
  return {
    crystal,
    style: {
      left: ((i * 37 % 64 + Math.random()) * 100 / 64) + '%',
      opacity: (crystal ? .25 : .38) + depth * .48,
      '--size': ((crystal ? 12 : 2) + depth * (crystal ? 9 : 5)) + 'px',
      '--breeze': Math.random() * 100 - 50 + 'px',
      '--duration': 25 - depth * 14 + 's',
      '--delay': -Math.random() * 25 + 's',
    },
  }
})
</script>

<template>
  <div class="flurry" :class="{ quiet: route.name !== 'home', paused }" aria-hidden="true">
    <span v-for="({ crystal, style }, i) in flakes" :key="i" :style="style">
      <Snowflake v-if="crystal" :stroke-width="1.35" />
      <i v-else />
    </span>
  </div>
</template>

<style scoped>
.flurry {
  position: fixed;
  pointer-events: none;
  user-select: none;
  z-index: 20;
  inset: 0;
  overflow: hidden;
  color: #92bfc6;
  transition: opacity .42s;
  mask-image: linear-gradient(90deg, #000, #0008 20%, #0009 75%, #000);
}
.dark .flurry { color: #ebf8ff; }
.quiet { mask-image: linear-gradient(90deg, #000a, #0001 22%, #0001 78%, #000a); }
span {
  position: absolute;
  top: -30px;
  width: var(--size);
  height: var(--size);
  animation: drift var(--duration) linear var(--delay) infinite;
}
i, svg { display: block; width: 100%; height: 100%; }
i { border-radius: 50%; background: #fff; box-shadow: 0 0 2px #8dbec788; }
span:nth-child(3n) i { background: currentColor; box-shadow: none; opacity: .6; }
@keyframes drift {
  0% { transform: translate(0, 0) rotate(0); }
  25% { transform: translate(var(--breeze), calc(25vh + 8px)) rotate(45deg); }
  50% { transform: translate(0, calc(50vh + 16px)) rotate(90deg); }
  75% { transform: translate(calc(-1 * var(--breeze)), calc(75vh + 24px)) rotate(135deg); }
  100% { transform: translate(0, calc(100vh + 32px)) rotate(180deg); }
}
@media (max-width: 760px) {
  span:nth-child(n+33) { display: none; }
  .quiet { opacity: .6; }
}
.flurry.paused { opacity: 0; }
.paused span { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce), print {
  .flurry { display: none; }
}
</style>
