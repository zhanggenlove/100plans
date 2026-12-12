<script setup lang="ts">
import { onScopeDispose, ref, useId } from 'vue'
import HanamiLake from './HanamiLake.vue'

const id = useId()
const cruising = ref(false)
let timer: number
function sail() {
  if (cruising.value) return
  cruising.value = true
  timer = window.setTimeout(() => { cruising.value = false }, 4200)
}
onScopeDispose(() => window.clearTimeout(timer))
</script>

<template>
  <div class="farewell">
    <HanamiLake footer />
    <p>{{ $t('hanami.wish') }}</p>
    <button class="hanami-boat" :class="{ cruising }" type="button"
      :aria-label="$t('hanami.boat')" :title="$t('hanami.boat')" @click="sail">
      <svg viewBox="0 0 370 224" aria-hidden="true" focusable="false"
        fill="none" stroke="#252943" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
        <defs>
          <g :id="id + '-blossom'" stroke-width="2.4">
            <path v-for="n in 5" :key="n" :transform="'rotate(' + n * 72 + ')'"
              d="M0 0q-12-6-5-16l5 3 5-3Q12-7 0 0Z" fill="#ffb5ca" />
            <circle r="4.5" fill="#ffdc75" />
          </g>
          <g :id="id + '-koi'">
            <path d="M-13-6q-11-8-16-4l6 9-5 8q5 3 15-4 5 7 21 6Q26 6 27-2C23-14 0-18-13-6Z" fill="#fffbef" />
            <path d="M13-10q6 4 0 8 2 9-8 8Q1 3 4 0q-8-3-4-10ZM-12 2q-5-4 0-6 3-2 5 2 5 6-5 4" stroke="none" fill="#f14a2f" />
            <path d="M0 5q-2 8-10 6l2-7" fill="#ffb28e" stroke-width="2.2" />
            <path d="M18-4v.3" stroke-width="4.5" />
          </g>
          <g :id="id + '-petal'" fill="#ffa8c1" stroke="#cb567e" stroke-width="1.2">
            <path d="M0 0q-5-10 6-13l1 4 4 1Q10 0 0 0Z" />
          </g>
        </defs>

        <g class="swell" stroke="#fff9e1" stroke-width="3.2">
          <path d="M21 202h57m-25 8h49m-3-4h67m-42 8h27m22-5h87m-46 7h17m24-16h59M292 207h23" />
          <path d="M80 204h46m29-2h94m-75 10h26" stroke="#5681a0" opacity=".65" />
        </g>
        <g class="voyage">
          <g class="boat">
            <!-- Raised ends, dark inner gunwale and slatted seat. -->
            <path d="M28 149q152 19 303-6l-59 48H74Z" fill="#775045" />
            <path d="M52 162q141 11 247-4l-23 22H77Z" fill="#de9a5c" />
            <path d="M99 165v14m26-14-1 14m100-16 5 14m20-16 4 14" stroke="#986346" stroke-width="2.5" />

            <!-- A sakura-print kimono with a gold obi. -->
            <path d="M127 101q-16 4-35 18l-8 42 52 1 14-35Z" fill="#6bc0ae" />
            <path d="M103 142q7-12 23-17l-2 28-21-4Z" fill="#458d83" />
            <path d="M186 99q17 6 29 22l1 43-24 9-18-44Z" fill="#61b8a6" />
            <use :href="'#'+id+'-blossom'" transform="translate(200 147) scale(.51)" />
            <path d="M110 173q-3-40 22-76l51 4q19 36 13 72Z" fill="#91d6c0" />
            <path d="m127 108 26 36 36-34-4-10-32 29-18-32Z" fill="#fff5d9" stroke-width="2.8" />
            <path d="m150 130 32-27" stroke-width="2.3" />
            <path d="M115 138q37 10 81 1l1 23q-42 9-83-1Z" fill="#ffcc56" />
            <path d="M117 149q42 9 76 0" stroke="#e2505a" stroke-width="4" />
            <use :href="'#'+id+'-blossom'" transform="translate(156 153) scale(.49)" />
            <use :href="'#'+id+'-blossom'" transform="translate(111 123) scale(.53)" />
            <use :href="'#'+id+'-blossom'" transform="translate(96 149) scale(.39)" />
            <g class="head">
              <path d="M95 75q-5-18 4-50 2-6 8-4l28 17q20-8 45-3l20-18q9-8 11 5l7 40c13 32-16 52-54 54-48 3-80-13-69-41Z" fill="#fffdf4" />
              <path d="m101 56 5-25 18 13Zm88-15 15-16 5 25Z" fill="#ffb9ac" stroke="none" />
              <path d="M97 86q10 25 64 23c35 0 49-17 57-30q-1 31-57 35-53 2-64-28Z" fill="#e3dfed" stroke="none" />
              <g class="eyes" fill="#262941" stroke="none">
                <ellipse cx="137" cy="79" rx="6.5" ry="8.5" />
                <ellipse cx="190" cy="74" rx="6.5" ry="8.5" />
                <path d="M139 75v.7m53-5v1" stroke="#fff" stroke-width="4" />
              </g>
              <path class="smile" d="M128 81q7-14 17-3m37-3q10-12 16-2" stroke-width="4.5" />
              <path d="m123 91 13-1m56-5 12-1" stroke="#ffabb4" stroke-width="9" />
              <path d="m159 84 5 4 4-5Zm-6 7q6 7 11-3 6 8 12 1M109 80l-21-4m21 11-23 4m121-19 22-6m-22 13 21 2" stroke-width="2.8" />
              <path d="M102 57 91 92m19-36-7 22" stroke="#f7b84d" />
              <path d="M86 89q-9 15 1 11 7 7 7-10Zm12-13q-6 12 1 8 7 5 7-6Z" fill="#ef677e" stroke-width="2" />
              <use :href="'#'+id+'-blossom'" transform="translate(109 53) rotate(-22) scale(1.18)" />
              <use :href="'#'+id+'-blossom'" transform="translate(129 41) rotate(12) scale(.66)" />
            </g>

            <!-- The lantern swings back against the lift of the bamboo handle. -->
            <g class="handle">
              <path d="m201 128 43-34q12-10 21-5" stroke-width="8" />
              <path d="m201 128 43-34q12-10 21-5" stroke="#e5ae67" stroke-width="3" />
              <g transform="translate(264 88)">
                <g class="lantern">
                  <path d="M0 0v12m-4 46h8v11h-8Z" fill="#f9b62c" stroke-width="2.8" />
                  <path d="M-12 9h24v50h-24Z" fill="#4b4256" />
                  <path d="M-11 13c-17 4-18 40 0 42h22c17-2 16-39 0-42Z" fill="#f65748" />
                  <path d="M-17 20h34m-37 7h40m-41 8h42m-40 7h38m-35 7h31" stroke="#ffb06c" stroke-width="2" />
                  <use :href="'#'+id+'-blossom'" transform="translate(0 34) scale(.72)" />
                </g>
              </g>
              <path d="M194 126c-8-16 20-16 21-4 2 14-15 17-21 4Z" fill="#fffef4" />
            </g>
            <path d="M99 117q6-9 13 1 9 10-2 17-10 5-15-5" fill="#fffdf5" />
            <path d="m100 130 3 4m4-6 3 4" stroke-width="2.1" />

            <path d="M20 147q150 44 318-6-3 11-15 23l-46 34H79q-43-20-59-51Z" fill="#c37a48" />
            <path d="M24 149q134 43 311-6l-15 15c-77 23-192 37-284 4Z" fill="#f9ce81" />
            <path d="M56 181q129 18 244-3m-213-2 10 22m169-22-11 22" stroke-width="2.5" />
            <path d="m63 175 17 3m37 6 21 2m130-4 14-1" stroke="#fdcc8b" stroke-width="2.3" />
            <use :href="'#'+id+'-blossom'" transform="translate(71 155) scale(.73)" />
            <use :href="'#'+id+'-petal'" x="226" y="167" />
          </g>
        </g>
        <g v-if="cruising" transform="translate(304 202)">
          <g class="jump"><use :href="'#' + id + '-koi'" /></g>
          <path class="splash" stroke="#fffcdf" d="m-13-3-9-9M0-9v-10m9 13 11-10m6-2 1-1m-33-8v-2" />
        </g>
        <use :href="'#'+id+'-petal'" transform="translate(36 203) rotate(-70)" />
        <use :href="'#'+id+'-petal'" transform="translate(262 211) rotate(37) scale(.87)" />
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
  gap: 1.4rem;
  padding: clamp(34px, 4.5vw, 66px) 0 clamp(10px, 1.5vw, 24px);
  background: linear-gradient(var(--paper), var(--sky) 48%, var(--horizon) 83%);
}
p {
  position: relative;
  font: italic 510 clamp(1.55rem, 2.7vw, 2.4rem)/1.3 var(--serif);
  text-align: center;
  text-wrap: balance;
  max-width: 90%;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.05rem, 2.05vw, 1.875rem); font-weight: 600; }
.hanami-boat {
  position: relative;
  width: clamp(236px, 24vw, 342px);
  border-radius: 42%;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.lantern { filter: drop-shadow(0 0 6px #ff985755); }
.hanami-boat:is(:hover, :focus-visible, .cruising) .lantern { filter: drop-shadow(0 0 11px #ffb331); }
.smile, .cruising .eyes { opacity: 0; }
.cruising .smile { opacity: 1; }
.jump { transform: translate(25px, -81px) rotate(-12deg); }
@media (max-width: 700px) {
  .hanami-boat { width: clamp(189px, 50vw, 232px); }
  .farewell { gap: 1.2rem; padding-bottom: 4px; }
}
@media (prefers-reduced-motion: no-preference) {
  .boat { transform-origin: 178px 195px; animation: bob 3.6s ease-in-out infinite; }
  .swell { animation: wake 3.6s ease-in-out infinite alternate; }
  .eyes { transform-origin: 164px 76px; animation: blink 5.6s infinite; }
  .cruising .voyage { animation: glide 4.2s ease-in-out; }
  .cruising .head { transform-origin: 153px 112px; animation: look 4.2s ease-in-out; }
  .cruising .handle { transform-origin: 201px 128px; animation: lift 4.2s ease-in-out; }
  .cruising .lantern { animation: lift 4.2s ease-in-out; --tilt: 21deg; }
  .cruising .jump { animation: leap 1.6s 1s ease-in-out both; }
  .splash { animation: spray .78s 2.35s ease-out both; }
}
@keyframes bob { 50% { transform: translateY(-4px) rotate(1.7deg); } }
@keyframes wake { to { transform: translateX(-8px); opacity: .58; } }
@keyframes blink { 57%, 63% { transform: scaleY(1); } 60% { transform: scaleY(.05); } }
@keyframes glide { 37%, 52% { transform: translateX(-13%); } 79% { transform: translateX(4%); } }
@keyframes look { 38%, 56% { transform: rotate(7deg); } 78% { transform: rotate(-4deg); } }
@keyframes lift { 24%, 56% { transform: rotate(var(--tilt, -21deg)); } }
@keyframes leap {
  0% { transform: translate(-28px, 6px) rotate(-64deg) scale(.6); opacity: 0; }
  12%, 86% { opacity: 1; }
  48% { transform: translate(14px, -89px) rotate(-5deg); }
  100% { transform: translate(42px, 6px) rotate(70deg) scale(.66); opacity: 0; }
}
@keyframes spray {
  0% { transform: translate(40px, 0) scale(.2); opacity: 0; }
  40% { opacity: 1; }
  100% { transform: translate(40px, -8px); opacity: 0; }
}
</style>
