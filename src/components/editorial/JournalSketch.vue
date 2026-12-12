<script lang="ts">
// Remember just the last drawing across route remounts, including locale changes.
let last: { slug: string; locale: string; drawing: number } | undefined
const count = 4

function choose(slug: string, locale: string) {
  const previous = last?.drawing
  let drawing: number
  if (last && last.slug === slug && last.locale !== locale) {
    drawing = last.drawing
  } else {
    drawing = Math.floor(Math.random() * (previous === undefined ? count : count - 1))
    if (previous !== undefined && drawing >= previous) drawing++
  }
  last = { slug, locale, drawing }
  return drawing
}
</script>

<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ slug: string }>()
const { locale } = useI18n()
const id = useId()
const scene = ref(choose(props.slug, locale.value))
watch(() => props.slug, slug => { scene.value = choose(slug, locale.value) })
</script>

<template>
  <svg
    class="journal-sketch"
    viewBox="0 0 320 228"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    stroke-width="3.1"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <defs>
      <pattern :id="id + '-hatch'" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M-1 1l2-2M0 5l5-5M4 6l2-2" stroke-width="1" />
      </pattern>
      <g :id="id + '-head'">
        <path
          d="M-54-8Q-60-31-53-53Q-46-55-25-34Q-2-43 24-34Q43-55 51-54Q59-29 54-9C75 53-72 53-54-8Z"
          fill="currentColor"
        />
        <g stroke="var(--stock)" stroke-width="1.5">
          <path d="M-49-22l1-19 14 12m-14-6 8 7m-8-2 4 4M33-30l13-13 3 21m-10-7 7-8m-3 10 4-5" />
          <path d="M-50 11l5 4m-2-6 7 5m83-2 6-5m-1 7 4-3" />
        </g>
        <path d="M-47 1q-15-7-28-3m28 10q-15-2-26 4M47 0q18-7 29-4M47 8q13-3 25 2" />
        <path d="M-9 13q5 6 9-2 5 8 10 1M-2 9h4l-2 2Z" stroke="var(--stock)" stroke-width="3.5" />
      </g>
      <g :id="id + '-paw'">
        <path d="M-14-11Q-21 11-5 14Q12 17 14-9Q5-25-14-11Z" fill="currentColor" />
        <path d="M-9 8l2-5m4 6 2-5" stroke="var(--stock)" stroke-width="1.7" />
      </g>
      <path :id="id + '-spark'" d="M0-13Q1-2 11 0Q1 1 0 13Q-2 1-11 0Q-1-2 0-13Z" />
      <path :id="id + '-plus'" d="M0-6V6M-6 0H6" />
      <g :id="id + '-ground'" stroke-width="1.6">
        <path d="M15 204q80-2 285 0M29 209h26m9 0h140m16 0h51M106 214h53" />
      </g>
    </defs>

    <!-- A well-thumbed book and round spectacles. -->
    <g v-if="scene === 0">
      <use :href="'#' + id + '-ground'" />
      <g class="tail reading-tail">
        <path d="M196 184c42 21 97 4 90-40-1-9-13-15-8-27 4-9 15-6 20 8q14 23-1 52-20 31-100 15Z" fill="currentColor" />
        <path d="M284 119q9-1 13 16m-9-10 5 9" stroke="var(--stock)" stroke-width="1.5" />
      </g>
      <path d="M83 154Q87 91 157 88Q229 83 235 156Z" fill="currentColor" />
      <g class="read">
        <g transform="translate(157 74) rotate(-4)">
          <use :href="'#' + id + '-head'" />
          <g stroke="var(--stock)" stroke-width="3">
            <circle cx="-25" r="17" /><circle cx="25" r="17" />
            <path d="M-7-3q7-5 14 0m-50-1-7-4m93 4 7-4" />
            <path d="M-36-3q0-5 6-7m44 7q0-5 6-7" stroke-width="1.8" />
            <path class="eyes" d="M-24 1v5M25 1v5" stroke-width="5" />
          </g>
        </g>
      </g>
      <path d="M66 91q51-4 91 29 42-30 92-29l-5 77-87 31-86-25Z" fill="var(--stock)" />
      <path d="M69 98q44 0 83 23m82-25q-42 7-70 25" stroke-width="1.4" />
      <path d="M55 98q46 5 94 26h16q48-20 94-26l-9 79q-36 3-85 26h-16q-45-21-84-26Z" fill="var(--red)" />
      <path d="M149 124v78m16-78v78" />
      <path d="M66 164q41 6 82 26h18q51-24 85-25l-1 12q-36 3-85 26h-16q-45-21-84-26Z" :fill="`url(#${id}-hatch)`" stroke="none" />
      <path d="M156 136v15m0 8v4" stroke="var(--stock)" stroke-width="2" />
      <g transform="translate(206 147) rotate(-12)" stroke="var(--stock)" stroke-width="2">
        <path v-for="n in 6" :key="n" :transform="`rotate(${n * 30})`" d="M0-12v24" />
      </g>
      <use :href="'#' + id + '-paw'" transform="translate(62 133) rotate(-75)" />
      <use :href="'#' + id + '-paw'" transform="translate(254 133) rotate(95)" />
      <use :href="'#' + id + '-plus'" x="45" y="73" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="70" y="39" stroke="var(--red)" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="282" y="78" />
      <path class="heart" d="M254 53C221 39 239 18 250 31C257 14 277 29 254 53Z" fill="var(--red)" stroke="var(--red)" />
    </g>

    <!-- Air mail. -->
    <g v-else-if="scene === 1">
      <path class="breeze" d="M14 181C70 148 126 197 74 209C41 216 69 160 171 151" stroke-dasharray="5 7" stroke-width="2" />
      <path d="M20 98l28-5m-33 17 16-2m215 57 40-10m-13 17 24-6" stroke-width="2" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="56" y="49" stroke="var(--red)" />
      <use :href="'#' + id + '-plus'" x="252" y="31" />
      <use :href="'#' + id + '-plus'" x="232" y="192" stroke="var(--red)" />
      <g class="flight">
        <path d="M46 113 304 64 124 148Z" fill="var(--red)" />
        <path d="M62 116 240 81 109 139Z" :fill="`url(#${id}-hatch)`" stroke="none" />
        <path d="M112 133Q94 85 150 73Q192 73 203 103Z" fill="currentColor" />
        <path class="scarf" d="M142 102C105 112 90 82 52 91L63 82 48 70C85 61 110 99 142 90Z" fill="var(--red)" />
        <path d="M113 97q50 6 75-14l3 12q-37 26-76 12Z" fill="var(--red)" />
        <g transform="translate(150 65) rotate(-8) scale(.9)">
          <use :href="'#' + id + '-head'" />
          <path d="M-35 2q11-17 21 0M14 1q11-17 21 0" stroke="var(--stock)" stroke-width="5" />
        </g>
        <path d="M304 64 118 136l-4 54 41-32Z" fill="var(--stock)" />
        <path d="M114 190 149 138 304 64 151 163Z" fill="currentColor" />
        <path d="M304 64 145 143l48 54Z" fill="var(--red)" />
        <path d="M154 152l39 45 17-20Z" :fill="`url(#${id}-hatch)`" stroke="none" />
        <path d="M166 143 252 97m-89 52 12 14" stroke="var(--stock)" stroke-width="2" />
        <use :href="'#' + id + '-paw'" transform="translate(147 117) rotate(-12) scale(.8)" />
        <use :href="'#' + id + '-paw'" transform="translate(199 99) rotate(-12) scale(.8)" />
      </g>
    </g>

    <!-- A tiny computer and an enthusiastic typist. -->
    <g v-else-if="scene === 2">
      <use :href="'#' + id + '-ground'" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="28" y="41" stroke="var(--red)" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="196" y="28" />
      <use :href="'#' + id + '-plus'" x="286" y="38" stroke="var(--red)" />
      <path class="tail" d="M80 194Q16 203 19 143C20 121 39 126 37 143Q34 177 79 176Z" fill="currentColor" />
      <path d="M61 202Q35 169 76 115H129Q145 145 136 200Z" fill="currentColor" />
      <path d="M77 129Q111 150 139 125" stroke="var(--red)" stroke-width="7" />
      <g transform="translate(99 90) rotate(10) scale(.94)">
        <g class="typing">
          <use :href="'#' + id + '-head'" />
          <path class="eyes" d="M-17-5v9m47-9v9" stroke="var(--stock)" stroke-width="6" />
        </g>
      </g>
      <path d="M180 170v17h85v-20" fill="currentColor" />
      <path d="M177 61q61-6 89-1l22 9q8 4 8 17v74q0 8-8 10l-30 8-83-10Z" fill="var(--stock)" />
      <path d="M266 61l25 12q5 6 5 16v71q0 8-8 10l-30 8Z" :fill="`url(#${id}-hatch)`" />
      <path d="M175 61q-9 0-10 10l-6 92q0 10 10 10l89 5q8 0 8-9l5-100q0-11-12-10Z" fill="var(--stock)" />
      <path d="M183 76q35-4 66 0 8 1 8 9l-3 46q0 7-8 8l-67-2q-7 0-7-8l4-47q0-5 7-6Z" fill="currentColor" />
      <path class="screen" d="M198 93v9m32-9v9m-31 10v6h7v5h15v-5h7v-6" stroke="var(--stock)" stroke-width="5" stroke-linecap="butt" />
      <path class="pixel" d="M213 124l-20-19V95l7-7h7l6 6 6-6h8l6 7v10Z" fill="var(--red)" stroke="none" />
      <path d="M214 154h34m-8 6h8m29-28 11-3m-11 9 11-3m-11 9 11-3" />
      <circle cx="179" cy="154" r="4" fill="var(--red)" stroke="none" />
      <path d="M106 198l24-20 117 4 13 16v5H106Z" fill="var(--stock)" />
      <path d="M107 198h152m-127-10 101 3m-99-7 92 2m-71-4-8 12m20-10-5 10m49-10 2 10" stroke-width="1.5" />
      <path d="M97 154q8 13 23 19m10-19 32 17" stroke-width="23" />
      <g class="tap"><use :href="'#' + id + '-paw'" transform="translate(126 179) rotate(-33) scale(.9)" /></g>
      <g class="tap second"><use :href="'#' + id + '-paw'" transform="translate(164 175) rotate(-35) scale(.85)" /></g>
      <path d="M136 148v-8m9 11 5-6m-23 6-5-6" stroke="var(--red)" stroke-width="2.6" />
    </g>

    <!-- A book stack doubles as a pillow. -->
    <g v-else>
      <use :href="'#' + id + '-ground'" />
      <use :href="'#' + id + '-spark'" class="twinkle" x="281" y="57" stroke="var(--red)" />
      <use :href="'#' + id + '-plus'" x="193" y="26" />
      <use :href="'#' + id + '-plus'" x="298" y="120" stroke="var(--red)" />
      <path d="M90 169h194q-11 15 0 32H90q-13-16 0-32Z" fill="var(--stock)" />
      <path d="M90 169h194M87 202h198" stroke-width="5" />
      <path d="M122 177h114m-56 8h92m-172 9h163" stroke-width="1.4" />
      <path d="M176 175v37l13-9 12 9v-37Z" fill="var(--red)" />
      <path d="M68 132h193q14 0 14 16t-14 17H68q9-15 0-33Z" fill="var(--red)" />
      <path d="M72 138h144q-6 10 0 21H71q7-11 1-21Z" fill="var(--stock)" />
      <path d="M94 145h105m-61 6h66" stroke-width="1.4" />
      <path d="M223 134q-8 15 0 28m8-28q-8 15 0 28" />
      <g class="sleep">
        <path d="M125 123C135 19 272 27 267 110Q266 133 226 131Q185 126 125 133Z" fill="currentColor" />
        <path d="M192 61q40-8 57 25m-42-20q28 0 36 21m-37 38q8-30 36-20m-32 25q7-19 19-20" stroke="var(--stock)" stroke-width="1.6" />
        <g transform="translate(126 98) rotate(-10) scale(.98)">
          <use :href="'#' + id + '-head'" />
          <path d="M-35-1q9 16 20 0m29 0q11 16 20 0" stroke="var(--stock)" stroke-width="4.4" />
        </g>
      </g>
      <path d="M245 113C287 117 288 170 271 174C251 178 274 126 236 131" fill="currentColor" />
      <path d="M259 126q13 10 13 23" stroke="var(--stock)" stroke-width="1.5" />
      <use :href="'#' + id + '-paw'" transform="translate(113 132) rotate(15)" />
      <use :href="'#' + id + '-paw'" transform="translate(171 132) rotate(12)" />
      <path d="M36 160C5 143 4 195 38 190" stroke-width="10" />
      <path d="M36 160C5 143 4 195 38 190" stroke-width="4" stroke="var(--red)" />
      <path d="M29 151q0 51 14 51h31q12-1 14-51Z" fill="var(--red)" />
      <ellipse cx="58.5" cy="151" rx="29.5" ry="6" fill="currentColor" />
      <path d="M35 151q18-6 45-1M36 162l2 12" stroke="var(--stock)" stroke-width="2" />
      <path class="steam" d="M36 136c-11-12 10-15-1-27m14 29c-7-11 4-9-1-17" stroke-width="2.3" />
      <g class="snores" transform="translate(-15 -4)">
        <path d="M62 74l9-3-5 11 9-3" />
        <path d="M42 49l13-4-8 16 13-4" />
        <path d="M30 23l15-5-10 20 17-5" stroke="var(--red)" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.journal-sketch {
  --stock: #fff9eb;
  --red: #ed4a22;
  display: block;
  width: 100%;
  height: auto;
  color: #1c1a18;
  overflow: visible;
  user-select: none;
}
.dark .journal-sketch { --stock: #23201d; --red: #ff784f; color: #f7f0df; }
.pixel { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .twinkle, .read, .heart, .sleep, .typing, .eyes, .tail, .scarf, .flight, .pixel {
    transform-box: fill-box;
    transform-origin: center;
  }
  .read, .typing { animation: nod 5.5s ease-in-out infinite; transform-origin: 55% 85%; }
  .eyes { animation: blink 5s ease-in-out infinite; }
  .heart { animation: beat 3.6s ease-in-out infinite; }
  .tail { animation: flick 4.6s ease-in-out infinite; transform-origin: 55% 100%; }
  .reading-tail { --flick: 5deg; }
  .twinkle { animation: shine 3.8s ease-in-out infinite; }
  .flight { animation: float 4.8s ease-in-out infinite; }
  .breeze { animation: breeze 9s linear infinite; }
  .scarf { animation: flick 2.5s ease-in-out infinite; transform-origin: 100% 60%; }
  .tap { animation: tap 2s ease-in-out infinite; }
  .tap.second { animation-delay: -.42s; }
  .sleep { animation: breathe 4.3s ease-in-out infinite; transform-origin: bottom; }
  .steam, .snores path { animation: rise 4.2s ease-in-out infinite; }
  .snores path:nth-child(2) { animation-delay: -.4s; }
  .snores path:nth-child(3) { animation-delay: -.8s; }
  .pixel, .screen { transition: opacity .22s var(--ease), transform .3s var(--ease); }
  .heart, .flight, .twinkle, .snores path { transition: scale .4s var(--ease), translate .4s var(--ease), stroke .3s; }
  .pixel { transform: scale(.45); }
  .journal-sketch:hover .pixel { opacity: 1; transform: scale(1); }
  .journal-sketch:hover .screen { opacity: 0; }
  .journal-sketch:hover .heart, .journal-sketch:hover .twinkle { scale: 1.22; }
  .journal-sketch:hover .flight { translate: 7px -4px; }
  .journal-sketch:hover .snores path { stroke: var(--red); }
}
@keyframes nod { 44%, 56% { transform: rotate(4deg) translateY(2px); } }
@keyframes blink { 0%, 58%, 62%, 100% { transform: scaleY(1); } 60% { transform: scaleY(.12); } }
@keyframes beat { 40%, 55% { transform: translateY(-4px) scale(1.14); } }
@keyframes flick { 50% { transform: rotate(var(--flick, -6deg)); } }
@keyframes shine { 50% { transform: scale(.7) rotate(12deg); opacity: .6; } }
@keyframes float { 50% { transform: translateY(-5px) rotate(-1.5deg); } }
@keyframes breeze { to { stroke-dashoffset: -48; } }
@keyframes tap { 10%, 30%, 50% { transform: translateY(-6px); } 20%, 40%, 60% { transform: translateY(0); } }
@keyframes breathe { 50% { transform: scaleY(1.04); } }
@keyframes rise { 50% { transform: translate(-2px, -6px); opacity: .52; } }
</style>
