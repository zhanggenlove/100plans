<script setup lang="ts">
import { onScopeDispose, ref, useId } from 'vue'
import SpringLandscape from './SpringLandscape.vue'

const id = useId()
const popping = ref(false)
let timer: number
function celebrate() {
  if (popping.value) return
  popping.value = true
  timer = window.setTimeout(() => { popping.value = false }, 1650)
}
onScopeDispose(() => window.clearTimeout(timer))
</script>

<template>
  <div class="farewell">
    <SpringLandscape />
    <p>{{ $t('spring.wish') }}</p>
    <button type="button" class="dumpling-basket" :class="{ popping }"
      :title="$t('spring.dumplings')" :aria-label="$t('spring.dumplings')" @click="celebrate">
      <svg viewBox="0 0 280 210" aria-hidden="true" focusable="false"
        stroke="#51291e" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5">
        <defs>
          <linearGradient :id="id + '-bamboo'">
            <stop stop-color="#bb622d" />
            <stop offset=".2" stop-color="#ef9f4e" />
            <stop offset=".58" stop-color="#ffca72" />
            <stop offset="1" stop-color="#cf7835" />
          </linearGradient>
          <path :id="id + '-star'" d="M0-13Q2-2 10 0Q1 2 0 13Q-2 3-10 0Q-1-2 0-13Z" fill="#ffcd34" stroke-width="2.1" />
          <path :id="id + '-steam'" d="M2 0c8-12-16-16-4-33" />
          <g :id="id + '-dumpling'">
            <!-- A pinched crescent with a pleated edge. -->
            <path d="M-41 9c6-3 8-11 10-19 1-6 5-9 10-8q3-12 13-9 7-10 16-3 11-2 14 9 9 0 10 10 3 12 9 15 4 4-4 11-20 13-48 9C-28 23-49 16-41 9Z" fill="#fffae7" />
            <path d="M-38 10q10-1 19 4c18 8 46 0 53-8l4 2Q26 27-18 21q-17-4-20-11Z" stroke="none" fill="#f5d399" />
            <path d="m-29-16 5 6m5-10 4 5m9-11 1 7m14-8-2 7m14-1-3 5m12 6-4 4" stroke="#bc8559" stroke-width="2.5" />
            <path d="M-22 7h6m32-1h5" stroke="#fe9988" stroke-width="6" />
            <path d="M-16-1v2m29-3v2M-6 5q5 8 10-1" stroke-width="3.8" />
          </g>
        </defs>

        <!-- Steamer, back rim and the little cat behind the basket. -->
        <ellipse cx="140" cy="195" rx="102" ry="12" fill="#7c3726" opacity=".18" stroke="none" />
        <ellipse cx="140" cy="131" rx="113" ry="35" fill="#ffce7c" />
        <ellipse cx="140" cy="132" rx="102" ry="26" fill="#a44b2b" />
        <g class="cat">
          <path d="M97 139q-10-19 7-58l68-1q18 34 8 58-40 14-83 1Z" fill="#fffdf1" />
          <path d="M98 90q39 7 80-6l6 16-20 7 10 21-16 5-12-24q-30 5-52-4Z" fill="#ef3521" />
          <path d="M100 99q21 6 63 0m-8 24 12-5" stroke="#ffbd41" />
          <circle cx="143" cy="108" r="7.4" fill="#ffc344" stroke-width="2.4" />
          <path d="M141 109h4m-2 0v5" stroke-width="2.5" />
          <g class="head">
            <path d="M85 61q-2-15 5-38 1-10 11-5l21 13q19-6 36-2l22-17q8-5 10 5l6 33q12 29-19 42c-31 12-108 9-92-31Z" fill="#fffdf3" />
            <path d="M93 49q-1-11 4-23l15 12Zm75-15 15-13 4 21Z" fill="#ffa498" stroke="none" />
            <path d="M88 73q6 21 49 19 40-2 59-25-9 27-53 29-49 3-55-23Z" fill="#f1dbbe" stroke="none" />
            <g v-if="!popping" class="eyes" fill="#45251c" stroke="none">
              <ellipse cx="115" cy="64" rx="5" ry="7" />
              <ellipse cx="167" cy="60" rx="5" ry="7" />
              <path stroke="#fff" d="M116 61v.4m52-5v.4" />
            </g>
            <path v-else d="M108 66q7-11 14-2m37-3q8-11 16-1" stroke-width="4.2" />
            <path d="m105 74 9-1m55-4 10-2" stroke="#ffa190" stroke-width="8" />
            <path d="m137 68 4 3 4-3Zm-6 6q6 5 10-3 5 6 10 1m-54-6-18-3m18 10-20 4m108-16 18-6m-16 12 18 1" stroke-width="2.8" />
            <g transform="translate(101 34) rotate(-16)" stroke-width="2.4">
              <path d="M-6-6c0-11 14-11 13 0 10-4 14 9 4 11 5 9-6 14-11 6-7 8-16 1-11-7-11-2-5-15 5-10Z" fill="#ed3426" />
              <circle r="4.5" fill="#ffcc4d" />
            </g>
          </g>
        </g>

        <g class="steam" stroke="var(--holiday-ink)" stroke-width="4">
          <use :href="'#' + id + '-steam'" x="47" y="83" />
          <use :href="'#' + id + '-steam'" x="226" y="78" />
          <use :href="'#' + id + '-steam'" x="244" y="87" />
        </g>
        <g transform="translate(72 126) rotate(-8)">
          <use class="bun left" :href="'#' + id + '-dumpling'" />
        </g>
        <g transform="translate(209 125) rotate(10)">
          <use class="bun right" :href="'#' + id + '-dumpling'" />
        </g>
        <g transform="translate(141 141) scale(.82)">
          <use class="bun middle" :href="'#' + id + '-dumpling'" />
        </g>
        <path d="M99 112q12-12 21 2c9 16-18 22-21 6m84-10c-7-12-24-4-20 8q5 12 18 2" fill="#fffdf3" />
        <path d="m108 123 1 4m5-5 1 4m54-6-1 3m6-3-1 4" stroke-width="2" />

        <!-- Curved bamboo bands and a miniature red paper 福. -->
        <path d="M27 131c5 43 218 42 226 0l-5 45c-11 39-202 39-216 0Z" :fill="'url(#'+id+'-bamboo)'" />
        <path d="M30 153c13 42 211 35 221 0" stroke="#a75429" stroke-width="2.5" />
        <path d="M54 159q15 6 40 9m-19 9 18 3m91-10 20-4m6-1 7-2m6 15 15-6" stroke="#f9d18b" stroke-width="3" />
        <path d="M27 128c9 41 214 40 226 0v9c-9 45-219 43-226 0Z" fill="#ffce78" />
        <path d="m49 158 3 25m13-19 3 25m148-26-3 26m18-30-3 24" stroke-width="4" />
        <path d="m140 151 25 24-25 24-25-24Z" fill="#e62e19" stroke-width="2.6" />
        <path d="m130 165 2 2m-5 5h7q-2 5-7 8m4-3v8m1-9 3 3m3-13h12m-11 4h10v4h-10Zm-1 7h12v8h-12Zm6 0v8m-6-4h12" stroke="#ffdf7a" stroke-width="2.15" />
        <use :href="'#' + id + '-star'" x="15" y="106" />
        <use :href="'#' + id + '-star'" x="262" y="113" />
        <g v-if="popping" class="burst">
          <g v-for="n in 10" :key="n" :transform="'translate(140 134) rotate(' + (n * 25 - 138) + ')'">
            <use :href="'#' + id + '-star'" :style="{ '--reach': n % 2 ? '-148px' : '-159px' }" />
          </g>
        </g>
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
  gap: 1.6rem;
  padding: clamp(36px, 4.5vw, 70px) 0 clamp(48px, 5vw, 84px);
  background: linear-gradient(var(--paper), var(--sky) 50%, var(--horizon) 88%);
}
p {
  position: relative;
  font: italic 510 clamp(1.55rem, 2.7vw, 2.4rem)/1.3 var(--serif);
  text-align: center;
  text-wrap: balance;
  max-width: 90%;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.05rem, 2.05vw, 1.875rem); font-weight: 600; }
.dumpling-basket {
  position: relative;
  width: clamp(174px, 17vw, 244px);
  border-radius: 45%;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.steam { opacity: .5; }
.burst use { transform: translateY(var(--reach)) scale(.72); }
.dumpling-basket:is(:hover, :focus-visible) .cat { filter: drop-shadow(0 0 9px #ffb43a88); }
@media (max-width: 700px) {
  .dumpling-basket { width: clamp(146px, 40vw, 181px); }
  .farewell { padding-bottom: 46px; }
}
@media (prefers-reduced-motion: no-preference) {
  .head { transform-origin: 141px 96px; animation: look 4.6s ease-in-out infinite; }
  .eyes { transform-origin: 138px 61px; animation: blink 5.2s infinite; }
  .steam use { animation: steam 2.7s ease-in-out infinite; }
  .steam use:nth-child(2) { animation-delay: -1s; }
  .steam use:nth-child(3) { animation-delay: -1.9s; }
  .popping .steam { opacity: 0; }
  .popping .bun { animation: hop .92s ease-in-out both; }
  .popping .middle { animation-delay: .17s; --jump: -15px; }
  .popping .right { animation-delay: .3s; --tilt: 14deg; }
  .burst use { animation: golden 1.45s ease-out both; }
}
@keyframes look { 35%, 48% { transform: rotate(4deg); } 72%, 83% { transform: rotate(-3deg); } }
@keyframes blink { 58%, 63% { transform: scaleY(1); } 61% { transform: scaleY(.05); } }
@keyframes steam {
  0% { opacity: 0; transform: translateY(8px); }
  35% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-19px); }
}
@keyframes hop {
  14% { transform: translateY(4px) scale(1.09,.85); }
  42% { transform: translateY(var(--jump, -48px)) rotate(var(--tilt, -14deg)); }
  72% { transform: translateY(2px) scale(1.04,.9); }
  86% { transform: translateY(-6px); }
}
@keyframes golden {
  0% { opacity: 0; transform: translateY(-74px) scale(.3); }
  30% { opacity: 1; }
  58% { transform: translateY(var(--reach)) rotate(90deg); }
  100% { opacity: 0; transform: translateY(var(--reach)) rotate(135deg) scale(0); }
}
</style>
