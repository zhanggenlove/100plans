<script setup lang="ts">
import { ref, useId } from 'vue'
import NewYearHarbour from './NewYearHarbour.vue'

const id = useId()
const plane = ref<SVGSVGElement>()
const trail = ref<SVGGElement>()

function fly() {
  const svg = plane.value
  const stars = trail.value
  if (!svg || !stars || svg.getAnimations().length) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stars.animate({ opacity: [0, 1, 1, 0] }, 1200)
    return
  }
  // Match the horizontal speed as the plane exits right and returns from the left.
  const { left, right, width } = svg.getBoundingClientRect()
  const out = window.innerWidth - left + width
  const back = right + width
  const duration = Math.min(3700, 1900 + window.innerWidth)
  const frames: Keyframe[] = []
  for (const returning of [false, true]) {
    for (let step = 0; step <= 30; step++) {
      const t = step / 30
      const distance = returning ? 1 - t : t
      const x = (returning ? -back : out) * distance ** 2
      const y = (returning ? 1 : -1) * width * .23 * Math.sin(distance * Math.PI * .75)
      frames.push({
        offset: (returning ? 1 + t : t) / 2,
        transform: `translate(${x}px, ${y}px) rotate(${-8 * Math.sin(distance * Math.PI)}deg)`,
      })
    }
  }
  svg.animate(frames, duration)
  stars.animate({ opacity: [0, 1, 1, 1, 0] }, duration)
}
</script>

<template>
  <div class="farewell">
    <NewYearHarbour />
    <p>{{ $t('newyear.wish') }}</p>
    <button class="wish-plane" type="button" :title="$t('newyear.plane')" :aria-label="$t('newyear.plane')" @click="fly">
      <svg ref="plane" viewBox="0 0 230 158" aria-hidden="true" focusable="false"
        fill="none" stroke="#202c48" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">
        <defs>
          <path :id="id" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" stroke-width="1.8" fill="#ffcf53" />
          <pattern :id="id + '-shade'" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 5l5-5" stroke-width="1.4" />
          </pattern>
        </defs>
        <g ref="trail" opacity="0">
          <path d="M89 111Q26 150-123 118m192 17q-64 20-139 11" stroke="#ffbf48" stroke-width="3.6" />
          <path d="M50 118Q-55 144-156 106" stroke="#fff9b8" stroke-width="3.5" stroke-dasharray="1 12" />
          <use v-for="n in 7" :key="n" :href="'#'+id" :x="79-32*n" :y="n%2 ? 103 : 144" />
        </g>
        <g class="glide">
          <!-- The far wing, fold and underside follow the paper plane in the wordmark. -->
          <path d="M31 91 215 42 92 119Z" fill="#ff6935" />
          <path d="M92 119 215 42 100 151Z" fill="#df391b" />
          <path d="m100 151 12-30 39 9Z" fill="#a53019" />
          <path d="m100 151 12-30 39 9Z" :fill="'url(#'+id+'-shade)'" />
          <path d="m51 90 43-12m5-1 6-2" stroke="#ffbf7a" stroke-width="2.4" />
          <!-- A striped scarf flows out behind the pilot. -->
          <g class="scarf">
            <path d="M109 78Q73 60 39 65l9-11-9-10Q77 41 109 78Z" fill="#ef5846" />
            <path d="M59 47q-1 11-6 16m15-14q-1 11-6 14" stroke="#ffdf85" stroke-width="4" />
          </g>
          <path d="M97 114q-11-22 5-43l41 1q11 13 11 23Z" fill="#fffcef" />
          <path d="M92 70c-3 18 32 24 51 10l-3-13Z" fill="#ed5239" />
          <path d="m103 75-1 8m10-6-1 8" stroke="#ffde83" />
          <!-- Little white cat, party hat and a paw curled around the wing. -->
          <g class="pilot">
            <path d="M81 42 80 19q1-7 7-4l18 12q13-4 26-1l14-15q7-6 9 2l5 25c20 39-48 57-74 34Q71 62 81 42Z" fill="#fffdf4" />
            <path d="M84 61q30 28 76-4-10 21-42 22-25 1-34-18Z" stroke="none" fill="#d7e6f4" />
            <path d="m87 36-1-14 11 9Zm52-7 10-12 3 15Z" stroke="none" fill="#ffb7a0" />
            <path d="M96 29 104 6l21 20Z" fill="#5f95cb" />
            <path d="m101 18 10-2m-12 8 17-3" stroke="#fff6be" stroke-width="2.3" />
            <circle cx="103.5" cy="6.5" r="5" stroke-width="2.3" fill="#ffca46" />
            <path class="eyes" d="M103 54q5-10 12-3m21-2q5-8 11 0" />
            <path d="M120 59q3 4 7-2 4 4 7-1m-9-1 2 2 1-2M90 57l-16-3m17 8-16 3m81-16 14-5m-14 10 16 1" stroke-width="2.4" />
            <path d="m100 62 8-1m36-4 5-1" stroke="#ffac93" stroke-width="6" />
          </g>
          <path d="m112 121 103-79-43 101Z" fill="#ff572a" />
          <path d="m134 111 65-53m-72 58 2-2" stroke="#ffb877" stroke-width="2" />
          <path d="M137 97c-5-10 9-22 17-13q9 9-4 18-8 4-13-5Z" fill="#fffdf4" />
          <path d="m143 96 2 3m2-6 3 3" stroke-width="1.8" />
          <use :href="'#'+id" x="164" y="116" />
          <path d="m16 111 35 7m-14 10 26 5" stroke="var(--holiday-ink)" stroke-width="2.2" />
        </g>
        <use :href="'#'+id" class="star" x="57" y="19" />
        <use :href="'#'+id" class="star" x="199" y="105" />
        <path d="M16 71h12m-6-6v12m160-57h10m-5-5v10" stroke="#f59d32" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.farewell {
  position: relative;
  overflow: clip;
  display: grid;
  justify-items: center;
  gap: 1.5rem;
  padding: clamp(32px, 4vw, 68px) 0 clamp(64px, 6.6vw, 106px);
  background: linear-gradient(var(--paper), var(--sky) 50%, var(--horizon) 86%);
}
p {
  position: relative;
  font: italic 510 clamp(1.6rem, 2.8vw, 2.5rem)/1.3 var(--serif);
  text-align: center;
  text-wrap: balance;
  max-width: 90%;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.05rem, 2.05vw, 1.875rem); font-weight: 600; }
.wish-plane {
  position: relative;
  width: clamp(150px, 16vw, 224px);
  border-radius: 42%;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.wish-plane:is(:hover, :focus-visible) .star { filter: drop-shadow(0 0 6px #ffb638); }
@media (max-width: 700px) {
  .wish-plane { width: clamp(126px, 34vw, 154px); }
  .farewell { gap: 1rem; padding-bottom: 54px; }
}
@media (prefers-reduced-motion: no-preference) {
  .glide { transform-origin: center; animation: coast 3.4s ease-in-out infinite; }
  .pilot { transform-origin: 118px 78px; animation: nod 3.4s ease-in-out infinite; }
  .scarf { transform-origin: 108px 78px; animation: flutter 1.5s ease-in-out infinite alternate; }
}
@keyframes coast { 50% { transform: translate(3px, -7px) rotate(-3deg); } }
@keyframes nod { 52% { transform: rotate(6deg); } }
@keyframes flutter { to { transform: rotate(-9deg); } }
</style>
