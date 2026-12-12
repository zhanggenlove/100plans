<script setup lang="ts">
import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ treat: [] }>()
const { t } = useI18n()
const ringing = ref(false)
const id = useId()
function ring() {
  ringing.value = true
}
defineExpose({ ring })

const hatch = `url(#${id}-hatch)`
const gold = `url(#${id}-gold)`
const sparks = [
  [58, 51, .72, '#ef6559'], [501, 71, 1.02, '#e59329'], [58, 266, .58, '#2598a7'],
]
const confetti = [
  [45, 163, 22], [85, 199, -42], [158, 39, 51], [369, 29, -27], [578, 79, 22],
  [461, 196, 27], [576, 223, -44], [439, 297, 80], [107, 369, -27], [23, 344, 37],
  [137, 403, -78], [317, 414, 22], [442, 397, -25], [500, 419, 62],
]
</script>

<template>
  <div class="newyear-studio" :class="{ ringing }">
    <button class="midnight-clock" type="button" :title="t('newyear.clock')" :aria-label="t('newyear.clock')" @click="ring" />
    <button class="party-popper" type="button" aria-haspopup="dialog"
      :title="t('newyear.popper')" :aria-label="t('newyear.popper')" @click="$emit('treat')" />
    <svg viewBox="0 0 600 440" role="img" :aria-label="t('newyear.scene')" xmlns="http://www.w3.org/2000/svg"
      stroke="#15233b" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">
      <defs>
        <pattern :id="id + '-hatch'" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M-1 1 1-1M0 5 5 0M4 6 6 4" stroke-width="1" />
        </pattern>
        <linearGradient :id="id + '-gold'" x2="0.8" y2=".6">
          <stop stop-color="#f9a728" /><stop offset=".42" stop-color="#ffe48a" />
          <stop offset=".8" stop-color="#ffbf39" /><stop offset="1" stop-color="#e58825" />
        </linearGradient>
        <radialGradient :id="id + '-glow'">
          <stop stop-color="#fffde3" /><stop offset=".4" stop-color="#ffd461" stop-opacity=".72" />
          <stop offset="1" stop-color="#ffc337" stop-opacity="0" />
        </radialGradient>
        <path :id="id + '-star'" d="M0-14 4-5 14-4 7 3 9 13 0 8-9 13-7 2-14-5-4-5Z" />
        <path :id="id + '-shine'" d="M0-15Q1-2 12 0Q1 2 0 15Q-1 1-12 0Q-1-2 0-15Z" />
        <g :id="id + '-bell'">
          <path d="M-7 8h14v60H-7Z" fill="#e08e34" />
          <path d="M-2 20v43" stroke="#fff5bd" stroke-width="2.2" />
          <path d="M-10-43v-13q10-6 20 0v13" :fill="gold" />
          <ellipse cy="11" rx="59" ry="13" fill="#263859" />
          <ellipse cy="12" rx="56" ry="10" :fill="hatch" stroke="none" />
          <path d="M-55 9C-54-70 50-71 55 9Q0-2-55 9Z" :fill="gold" />
          <path d="M14-46Q51-37 54 7L14 5Q41-14 14-46" fill="#df822b" stroke="none" />
          <path d="M33-34Q51-19 53 5L23 4Q46-12 33-34" :fill="hatch" stroke="none" />
          <path d="M-44-8Q-39-31-20-35m7-3 4-1" stroke="#fff8c7" stroke-width="5" />
          <path d="M-49-5Q-4-17 47-6" stroke-width="2" />
          <path d="M-60 5Q0-12 59 5q8 4 0 13Q0 5-60 18q-7-6 0-13Z" fill="#ffc843" />
          <path d="M-53 9q28-8 63-6" stroke="#fffbe3" stroke-width="2.8" />
        </g>
        <g :id="id + '-paw'">
          <path d="M-20-13C-27 27 24 28 21-14" fill="#1d2436" />
          <path d="M-13 10q-1-7 3-10m6 15q-1-7 2-11m8 10q-1-7 3-11" stroke="#fff6d6" stroke-width="2" />
        </g>
      </defs>

      <!-- Firework trails expand independently, then fade back into the sky. -->
      <g v-for="([x, y, scale, color], n) in sparks" :key="n" :transform="`translate(${x} ${y}) scale(${scale})`"
        :stroke="String(color)" :style="{ '--delay': n * .16 + 's' }" class="rocket">
        <g class="bloom">
          <circle class="ember" :fill="`url(#${id}-glow)`" stroke="none" r="55" />
          <g v-for="i in 12" :key="i" :transform="`rotate(${i * 30})`">
            <path v-if="i % 2" d="M0-21q0-15 4-26m4-12 1-3" />
            <path v-else d="M1-17q3-9 3-17" stroke-width="5" />
            <path class="ember" d="M0-65q-3-12-1-17m13 9v1" stroke-width="4" />
          </g>
          <use :href="'#' + id + '-shine'" fill="#fff4bd" />
        </g>
      </g>
      <g stroke-width="2.4" class="sprinkles">
        <use :href="'#' + id + '-shine'" transform="translate(38 212)" fill="#ffcd48" />
        <use :href="'#' + id + '-shine'" transform="translate(422 33) scale(.7)" fill="#fff9e2" />
        <use :href="'#' + id + '-shine'" transform="translate(558 150)" fill="#ffcd48" />
        <use :href="'#' + id + '-star'" transform="translate(62 333) rotate(-18) scale(.9)" fill="#ffd34d" />
        <use :href="'#' + id + '-star'" transform="translate(125 65) rotate(13) scale(.8)" fill="#ffaf3b" />
        <use :href="'#' + id + '-shine'" transform="translate(449 352) scale(.74)" fill="#fff9e2" />
      </g>
      <g v-for="([x, y, angle], i) in confetti" :key="i" :transform="`translate(${x} ${y}) rotate(${angle})`">
        <path class="scrap" :style="{ animationDelay: -i * .47 + 's' }" d="M-4-7Q0-3-3 7h7Q7 0 3-7Z" stroke-width="1.8"
          :fill="['#fc7462', '#3eb8bb', '#ffce3f'][i % 3]" />
      </g>
      <path d="M90 410q78-11 213-6t135 11q-113 14-348-5Z" fill="#866492" stroke="none" opacity=".18" />

      <g class="chime" @animationend.self="ringing = false">
        <!-- A pair of spun brass bells and short turned feet. -->
        <g class="left-bell"><use :href="'#' + id + '-bell'" transform="translate(143 145) rotate(-37)" /></g>
        <g class="right-bell"><use :href="'#' + id + '-bell'" transform="translate(391 145) scale(-1 1) rotate(-37)" /></g>
        <g class="rattle" stroke="#e88c29" stroke-width="4">
          <path d="M88 118 72 111m23-6-9-15m347 19 9-14m3 26 17-4" />
        </g>
        <g v-for="dir in [1, -1]" :key="dir" :transform="`translate(267 0) scale(${dir} 1)`">
          <path d="M-69 358-93 402q-3 13 11 13l36-42Z" :fill="gold" />
          <path d="M-82 382l19 9 18-18-26-14Z" :fill="hatch" stroke="none" />
          <path d="M-94 405q9-1 13 8" stroke-width="2.4" />
        </g>
        <!-- Round enamel case with an ivory dial. -->
        <circle cx="267" cy="258" r="145" fill="#233b62" stroke-width="5" />
        <path d="M137 303Q246 462 396 309Q363 403 262 400 173 398 137 303Z" :fill="hatch" stroke="none" />
        <path d="M131 265q-2-38 14-67m-4 25-4 17m260 60q-14 46-65 78m59-72-12 22" stroke="#698cae" stroke-width="2.8" />
        <circle cx="267" cy="257" r="131" :fill="gold" />
        <circle cx="267" cy="257" r="120" fill="#fff6d9" />
        <path d="M153 284q-10-71 49-108t135-10Q261 110 187 173q-52 46-34 111Z" fill="#e2c79b" stroke="none" />
        <path d="M254 383q-60-6-98-65m187-160q21 14 33 40" stroke="#fff9c9" stroke-width="3" />
        <g transform="translate(267 257)">
          <g v-for="i in 60" :key="i" :transform="`rotate(${i * 6})`">
            <path v-if="i % 5" d="M0-109v4" stroke="#785842" stroke-width="1.7" />
            <path v-else d="M0-110v11" stroke-width="4.8" />
          </g>
          <circle r="96" stroke="#e4ad62" stroke-width="1.5" />
          <path d="M-90-4c0-10 14-10 14-1v9q-1 11-13 6m12-12q-1 9-13 4q-4-4 0-9M90-7q-2-9-14-2m2 9c16-2 15-16 0-10m1 10c18-3 13 18-3 10M5 74q-12-3-13 11c0 13 16 9 15 1-2-8-11-7-15-1" stroke-width="4" />
          <circle cy="-83" r="23" :fill="`url(#${id}-glow)`" stroke="none" />
          <use :href="'#' + id + '-star'" transform="translate(0 -82) scale(.82)" fill="#ffbf34" stroke-width="2.5" />
          <g v-for="dir in [1,-1]" :key="dir" :transform="`scale(${dir} 1)`" stroke-width="2.1">
            <use :href="'#' + id + '-shine'" transform="translate(58 -37) scale(.64)" fill="#ffbd31" />
            <use :href="'#' + id + '-shine'" transform="translate(37 61) scale(.54)" fill="#f86e55" />
            <path d="M68 26h10m-5-5v10m-41-80h7m-4-4v8" stroke="#c38032" />
          </g>
          <path d="M-22 38q22 10 44 0m-38 7q17 6 32 0" stroke="#bf7e43" stroke-width="2" />
          <path class="hour" d="M0 10-8-36 0-67 8-36Z" fill="#253e66" stroke-width="2.7" />
          <path class="minute" d="M-4 16-5-67 0-94 5-67 4 16Z" fill="#f06946" stroke-width="2.7" />
          <circle r="11" :fill="gold" stroke-width="3" />
          <circle r="3" fill="#253e66" stroke-width="1" />
        </g>
      </g>

      <!-- A mischievous kitten is leaning over the clock. -->
      <g class="kitten">
        <g transform="translate(0 3) rotate(5 266 101)">
          <path class="fur" d="M184 100q-8-27-1-56 27 5 48 22 33-12 72-2 15-17 44-24 8 25 3 53Q372 148 270 136Q165 148 184 100Z" fill="#1d2436" />
          <path d="M192 88q-4-15-1-32 14 5 26 15Zm125-19 23-17q4 9 1 30Z" fill="#f99a8c" stroke-width="2.5" />
          <path d="M219 105q9-22 26 0m41 0q12-22 26 0" stroke="#fffbea" stroke-width="5.2" />
          <path d="M251 115q6 8 14-1 7 8 14 0" stroke="#fff6d8" stroke-width="3.5" />
          <path d="M256 118q9 28 18 0l-9-3Z" fill="#ff8b85" stroke="#fff9df" stroke-width="2.3" />
          <path d="M261 108h8l-4 5Z" fill="#ffb18c" stroke="#ffb18c" stroke-width="2" />
          <path d="M211 114h10m88-1h10" stroke="#f27b77" stroke-width="5.5" />
          <path d="M201 97q-29-10-47-4m46 13q-23-5-42 2m171-12q25-10 43-6m-43 14q21-4 44 1" />
          <path d="M201 97l-17-5m16 14-17-1m146-9 20-6m-20 14 21-2m-47-22 9 3m-15-6 5 1" stroke-width="2.2" stroke="#f9e6c2" />
          <g class="hat">
            <path d="M216 77 229 14 285 63Q260 89 216 77Z" :fill="gold" />
            <path d="M220 58q32 0 43-13l10 9q-18 15-56 14Z" fill="#ec584a" stroke-width="2.1" />
            <path d="M224 37q13 0 19-6l8 7q-7 7-29 7Z" fill="#f36850" stroke-width="2" />
            <path d="M215 76q41 6 69-16l5 8q-27 22-76 16Z" fill="#fff6c2" stroke-width="3" />
            <use :href="'#' + id + '-star'" transform="translate(228 16) rotate(-13) scale(.95)" fill="#ffcf46" stroke-width="2.9" />
            <path d="M218 69l5-23" stroke="#fffcea" stroke-width="2.5" />
          </g>
        </g>
      </g>
      <use :href="'#' + id + '-paw'" transform="translate(207 148) rotate(-18)" />
      <use :href="'#' + id + '-paw'" transform="translate(328 148) rotate(16)" />
      <g transform="translate(344 142) rotate(14)">
        <path d="M0 3q29-32 32-15 3 12-4 27-7 7-28-12-21 16-27 9-9-17-4-29 5-8 31 20Z" fill="#ef5547" />
        <path d="M-7 0l-11-4m24 4 12-2m-9 5 4 3" stroke-width="2.3" />
        <rect x="-7" y="-6" width="15" height="17" rx="5" fill="#ff7c50" stroke-width="2.8" />
      </g>

      <!-- The second action is a striped paper party popper. -->
      <g class="popper">
        <path d="M480 338C450 300 396 364 427 374C444 379 455 333 418 348Q395 365 384 354" stroke-width="12" />
        <path d="M480 338C450 300 396 364 427 374C444 379 455 333 418 348Q395 365 384 354" stroke="#3bb9ba" stroke-width="6" />
        <path d="M452 321Q468 269 523 274L562 405q3 14-10 9Z" fill="#ef6152" />
        <path d="M463 333q43-11 66-42l7 25q-18 25-54 34Zm40 36q23-8 40-29l6 24q-11 16-28 21Z" fill="#ffcb43" stroke-width="2.5" />
        <path d="M460 318 556 411 536 354Q496 342 460 318Z" :fill="hatch" stroke="none" opacity=".54" />
        <path d="M531 327l5 14m11 33 6 21" stroke="#ffe292" />
        <ellipse cx="488" cy="297" rx="48" ry="21" transform="rotate(-34 488 297)" fill="#ffd66a" />
        <ellipse cx="488" cy="297" rx="39" ry="13" transform="rotate(-34 488 297)" fill="#783348" stroke-width="2.7" />
        <path d="M477 302q-11-56-53-54" stroke-width="12" />
        <path d="M477 302q-11-56-53-54" stroke="#ffc043" stroke-width="6" />
        <path d="M488 291C472 255 506 224 514 245S473 268 493 218Q501 205 489 184" stroke-width="12" />
        <path d="M488 291C472 255 506 224 514 245S473 268 493 218Q501 205 489 184" stroke="#f56b55" stroke-width="6" />
        <path d="M507 289q26-51 70-26" stroke-width="11" />
        <path d="M507 289q26-51 70-26" stroke="#40b8be" stroke-width="5" />
        <path d="M541 392 521 368" stroke="#fff1a3" stroke-width="2.5" />
        <use :href="'#' + id + '-star'" transform="translate(452 222) rotate(-20) scale(1.25)" fill="#ffd951" stroke-width="2.7" />
        <use :href="'#' + id + '-star'" transform="translate(534 202) rotate(12) scale(.95)" fill="#ffc93a" stroke-width="3" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.newyear-studio { width: 100%; aspect-ratio: 600 / 440; position: relative; isolation: isolate; user-select: none; }
svg { display: block; width: 100%; height: auto; overflow: visible; }
button { position: absolute; z-index: 1; border-radius: 44%; touch-action: manipulation; }
.midnight-clock { inset: 4% 29% 6% 14%; }
.party-popper { inset: 48% 3% 4% 70%; border-radius: 30%; }
.dark .rocket { filter: brightness(1.28); }
.dark .sprinkles { stroke: #ffe9a5; }
.dark .fur { stroke: #90a9c9; stroke-width: 2; }
.hour { transform: rotate(-5deg); }
.minute { transform: rotate(-24deg); }
.ringing .hour, .ringing .minute { transform: rotate(0); }
.ringing .chime { animation: flash .6s ease; }
.ember { opacity: 0; }
.ringing .ember { opacity: 1; }
@keyframes flash { 50% { opacity: .86; } }
@media (prefers-reduced-motion: no-preference) {
  .kitten { transform-origin: 266px 133px; animation: peek 4.4s ease-in-out infinite; }
  .hat { transform-origin: 250px 74px; animation: tilt 4.4s ease-in-out infinite; }
  .bloom { animation: twinkle 3.5s ease-in-out infinite; animation-delay: calc(-5 * var(--delay)); }
  .scrap { animation: float 3.5s ease-in-out infinite; }
  .popper { transform-origin: 535px 390px; transition: transform .45s var(--ease); }
  .left-bell { transform-origin: 168px 173px; }
  .right-bell { transform-origin: 367px 173px; }
  .ringing .left-bell { animation: ring .135s ease-in-out 10 .62s; }
  .ringing .right-bell { animation: ring .135s ease-in-out 10 .62s reverse; }
  .ringing .bloom { animation: fireworks 1.22s var(--ease) calc(.55s + var(--delay)) both; }
  .ringing .chime { transform-origin: 267px 394px; animation: strike 2.28s ease-in-out; }
  .ringing .minute { animation: spin 2.28s var(--ease); }
  .ringing .hour { animation: hour 2.28s ease; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .party-popper:hover ~ svg .popper { transform: rotate(5deg) scale(1.06); }
  .midnight-clock:hover ~ svg .rattle { stroke-width: 6; }
}
@keyframes peek { 50% { transform: translateY(-5px) rotate(-3deg); } }
@keyframes tilt { 50% { transform: rotate(-8deg); } }
@keyframes twinkle { 50% { transform: scale(.86); opacity: .62; } }
@keyframes float { 50% { transform: translateY(-7px) rotate(30deg); } }
@keyframes ring { 25% { transform: rotate(-7deg); } 75% { transform: rotate(7deg); } }
@keyframes strike {
  0%, 20%, 45%, 75%, 100% { transform: none; }
  31%, 62% { transform: translateY(-9px) rotate(2deg); }
  52% { transform: translateY(-6px) rotate(-2deg); }
}
@keyframes spin {
  0% { transform: rotate(-24deg); }
  32%, 88% { transform: rotate(360deg); }
  100% { transform: rotate(336deg); }
}
@keyframes hour { 0%, 100% { transform: rotate(-5deg); } 32%, 88% { transform: none; } }
@keyframes fireworks {
  0% { opacity: 0; transform: scale(.04); }
  38% { opacity: 1; transform: scale(1.26); }
  85% { opacity: 0; transform: scale(1.45); }
  100% { opacity: 0; transform: scale(1.45); }
}
</style>
