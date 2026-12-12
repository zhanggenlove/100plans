<script setup lang="ts">
import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ treat: [] }>()
const { t } = useI18n()
const flying = ref(false)
const id = useId()
const gold = `url(#${id}-gold)`
const red = `url(#${id}-red)`
const hatch = `url(#${id}-hatch)`
const sparks = [
  [37, 125, .86], [115, 31, .64], [419, 413, .55], [405, 38, .95],
  [568, 127, .65], [548, 355, 1], [104, 374, .65], [213, 397, 1],
]
</script>

<template>
  <div class="children-studio" :class="{ flying }">
    <button class="plane" type="button" :aria-label="t('children.fly')" :title="t('children.fly')" @click="flying = true" />
    <button class="soap-bubble" type="button" :aria-label="t('children.play')" :title="t('children.play')"
      aria-haspopup="dialog" @click="$emit('treat')" />
    <svg viewBox="0 0 600 440" role="img" :aria-label="t('children.scene')" xmlns="http://www.w3.org/2000/svg"
      fill="none" stroke="#18294b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">
      <defs>
        <pattern :id="id + '-hatch'" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M-1 1 1-1M0 5 5 0M4 6 6 4" stroke-width="1" />
        </pattern>
        <linearGradient :id="id + '-gold'" x2=".72" y2=".78">
          <stop stop-color="#ffac24" /><stop offset=".4" stop-color="#ffe895" />
          <stop offset=".76" stop-color="#ffc237" /><stop offset="1" stop-color="#f18c27" />
        </linearGradient>
        <linearGradient :id="id + '-red'" x1="0" y1=".1" x2=".25" y2="1">
          <stop stop-color="#ff8055" /><stop offset=".36" stop-color="#ff553e" />
          <stop offset=".83" stop-color="#ee382e" /><stop offset="1" stop-color="#ce2533" />
        </linearGradient>
        <linearGradient :id="id + '-glass'" x2=".62" y2=".94">
          <stop stop-color="#4abec3" /><stop offset=".4" stop-color="#a3f9da" />
          <stop offset="1" stop-color="#5cb3e2" />
        </linearGradient>
        <linearGradient :id="id + '-film'" x2=".25" y2="1">
          <stop stop-color="#fff7b2" /><stop offset=".24" stop-color="#ffbfe8" />
          <stop offset=".52" stop-color="#ffffff" stop-opacity=".45" />
          <stop offset=".77" stop-color="#88f9ee" /><stop offset="1" stop-color="#a997fe" />
        </linearGradient>
        <radialGradient :id="id + '-bubble'" cx=".48" cy=".45" r=".58">
          <stop stop-color="#eaf6ff" stop-opacity=".04" />
          <stop offset=".6" stop-color="#9bcaff" stop-opacity=".14" />
          <stop offset=".87" stop-color="#b9ffed" stop-opacity=".32" />
          <stop offset="1" stop-color="#fff" stop-opacity=".9" />
        </radialGradient>
        <path :id="id + '-spark'" d="M0-16Q1-2 13 0Q1 2 0 16Q-2 1-13 0Q-2-2 0-16Z" />
        <path :id="id + '-star'" d="M0-15 4-5 15-4 7 3 9 14 0 8-10 13-7 2-15-5-4-5Z" />
        <g :id="id + '-orb'">
          <circle r="62" :fill="`url(#${id}-bubble)`" stroke="#5f95cc" stroke-width="3" />
          <circle r="59" stroke-width="5" :stroke="`url(#${id}-film)`" />
          <path d="M-52 2A51 51 0 0 1 42-30" :stroke="`url(#${id}-film)`" stroke-width="9" opacity=".8" />
          <path d="M-47 21Q-6 53 50 11A52 52 0 0 1-47 21Z" :fill="`url(#${id}-film)`" opacity=".68" stroke="none" />
          <path d="M-52-11q5-27 32-37m9-3 6-1M26 43q13-5 20-20" stroke="#fff" stroke-width="6" />
          <ellipse cx="-37" cy="-22" rx="5" ry="10" transform="rotate(29 -37 -22)" fill="#fff" stroke="none" />
          <circle cx="42" cy="-18" r="4" fill="#fff" stroke="none" />
        </g>
        <g :id="id + '-lens'">
          <ellipse rx="37" ry="29" fill="#ffdb83" />
          <ellipse rx="30" ry="22" :fill="`url(#${id}-glass)`" stroke-width="2.8" />
          <path d="M-23 4q3-11 12-16m-1 25 19-26m-10 26L9-3" stroke="#edfff7" stroke-width="4.5" />
          <path d="M15 13q7-2 9-9" stroke="#387ca9" stroke-width="2.1" />
        </g>
        <g :id="id + '-eye'">
          <ellipse rx="19" ry="22" fill="#ffcc5e" stroke="none" />
          <ellipse cx="-4" cy="-3" rx="13" ry="17" fill="#182036" stroke="none" />
          <circle cx="-9" cy="-10" r="5.3" fill="#fffdf0" stroke="none" />
          <circle cx="1" cy="3" r="2.2" fill="#fffdf0" stroke="none" />
          <path d="M12 7q-2 5-7 8" stroke="#fff3b5" stroke-width="2.8" />
        </g>
        <g :id="id + '-wheel'">
          <path d="M-10-74H9L5-7H-6Z" fill="#758fa3" />
          <path d="M-7-49h14v28H-7Z" fill="#ffc94c" />
          <ellipse rx="25" ry="28" fill="#253256" />
          <ellipse cx="4" rx="20" ry="27" fill="#3a4d71" />
          <ellipse cx="5" rx="10" ry="15" :fill="gold" />
          <path d="M0-19q6-4 11 0M7 0v3" stroke="#fff3bb" stroke-width="2.6" />
        </g>
      </defs>

      <!-- Little wakes of foam and light behind the pilot. -->
      <g v-for="([x, y, scale], n) in sparks" :key="n" :transform="`translate(${x} ${y}) scale(${scale})`">
        <use class="spark" :href="'#' + id + '-spark'" :style="{ animationDelay: -n * .55 + 's' }" stroke-width="2.8"
          :fill="n % 2 ? '#fffce3' : '#ffcf3d'" />
      </g>
      <g class="foam">
        <use :href="'#' + id + '-orb'" transform="translate(50 55) scale(.38)" />
        <use :href="'#' + id + '-orb'" transform="translate(175 36) scale(.22)" />
        <use :href="'#' + id + '-orb'" transform="translate(55 355) scale(.49)" />
        <use :href="'#' + id + '-orb'" transform="translate(486 373) scale(.45)" />
        <use :href="'#' + id + '-orb'" transform="translate(570 53) scale(.21)" />
      </g>
      <g class="streaks" stroke="#fffef2" stroke-width="4">
        <path d="M110 292q-29-6-61-18m49 23-13-3m139 73 32 13m4-7 18 6m-20 15 26 8M479 308l75 13m-62-1 36 8" />
      </g>
      <g class="takeoff" @animationend.self="flying = false">
        <g class="cruise">
          <g transform="rotate(11 285 235)">
            <!-- Rainbow streamer and port wing. -->
            <g class="ribbon" stroke-width="7.8">
              <path d="M480 205C516 239 568 192 540 103" stroke="#ff7364" />
              <path d="M478 211C518 247 575 197 550 111" stroke="#ffcd48" />
              <path d="M476 217C524 257 582 202 560 121" stroke="#48c6af" />
              <path d="M473 223C527 267 591 209 569 132" stroke="#7390ef" />
            </g>
            <path d="M195 212Q139 179 83 132Q68 117 89 108l56-6q24-3 34 6l113 87Z" :fill="red" />
            <path d="M101 149q15-6 108-13l-31-24-95 13Z" fill="#fff3c7" stroke-width="2.8" />
            <path d="M101 140q27-7 94-11" stroke="#3ec3b6" stroke-width="7" />
            <path d="M127 166q44-13 85-13m-71 20 15 13" stroke="#ffb590" stroke-width="2.2" />
            <use :href="'#' + id + '-wheel'" transform="translate(134 348) rotate(10) scale(.87)" />
            <!-- Tail fin and stabiliser. -->
            <path d="M392 207Q427 181 453 136C467 114 505 119 510 145L524 214Z" :fill="red" />
            <path d="M438 164q12-15 18-26l52 7 4 25Z" fill="#fff6ce" stroke-width="2.7" />
            <path d="M448 154l59 5" stroke="#2fbaa8" stroke-width="7" />
            <path d="M473 177q29 2 38 7l3 17" stroke-width="2" />
            <path d="M447 207q27-18 68-22l15 2-17 15Z" fill="#ee5032" />

            <!-- Hand-painted body with the cockpit recessed into the enamel. -->
            <path d="M137 176C232 146 302 170 357 187Q462 209 515 199C546 196 553 223 526 235C416 277 303 357 130 318Z" :fill="red" />
            <path d="M148 301Q358 339 525 219Q365 356 145 319Z" fill="#a82935" stroke="none" opacity=".68" />
            <path d="M158 308q134 29 250-35l-166 53-86-6Z" :fill="hatch" stroke="none" opacity=".6" />
            <path d="M186 194Q343 247 513 211L451 240Q321 265 183 237Z" fill="#fff3c9" stroke-width="2.7" />
            <path d="M208 224q146 26 238 6" stroke="#47baad" stroke-width="6" />
            <path d="M362 205q52 15 88 11m-89 61 92-33" stroke="#ffac77" stroke-width="2.4" />
            <path d="M478 218q10-3 25 2l65 15q25 6 5 17l-39 6q-13 1-25-6l-38-22q-12-9 7-12Z" :fill="red" />
            <path d="M523 227q23 12 31 26l-20 1q-13-16-42-34Z" fill="#fff1bf" stroke-width="2.3" />
            <path d="M519 237l15 12" stroke="#35b6a3" stroke-width="6" />
            <path d="M185 190Q201 133 334 177q29 9 31 25Q304 249 185 190Z" fill="#7c3541" stroke-width="5" />

            <!-- A silk scarf and a very happy pilot. -->
            <g class="scarf">
              <path d="M312 168c67-77 106 22 147-49l-1 19 21 8c-51 43-84-23-139 43Z" fill="#ffc134" />
              <path d="M391 148q29 9 50-2M414 150l2 10m9-11 3 10" stroke="#fff4be" stroke-width="3.8" />
              <path d="M325 173q32-55 72-9l-11 3 4 14q-30-18-52 1Z" fill="#ffae24" />
              <path d="M353 166q21-10 28-4" stroke-width="2" />
            </g>
            <path d="M208 191q18-58 60-53 69 8 79 70l-64 8Z" fill="#222a44" />
            <g class="pilot">
              <g transform="rotate(-20 273 120)">
                <path d="M204 150q25 45 120 20l23 17q-53 36-128 3Z" fill="#ffa626" />
                <path d="M241 185q54 10 89-7" stroke="#ffe177" stroke-width="5" />
                <path d="M193 104Q187 37 275 35Q368 30 370 136Q387 198 328 178Z" fill="#ac5b34" />
                <path d="M235 62q23-30 71-17m29 17q21 8 24 59" stroke="#f6bd78" stroke-width="3" />
                <path d="M184 120q-4-24 7-50l19 5q54-43 115-5l21-2q13 19 9 50C375 213 151 210 184 120Z" fill="#1e263e" />
                <path class="ears" d="M208 96q-16-29-7-58 26 5 45 35m51-2q24-29 49-31 7 41-11 55" fill="#1e263e" />
                <path d="M211 77q-7-18-4-29 17 6 28 22Zm97-5q12-15 31-23-1 22-10 32Z" fill="#ff9f91" stroke-width="2.8" />
                <path d="M231 69q34-26 84 2" stroke="#99552e" stroke-width="15" />
                <path d="M314 98q18 2 31-11m-28 19 14-3M235 112l8-4m10 1 8-3" stroke="#76829a" stroke-width="2" />
                <path d="M207 88q-5 25-19 39c-19-12-9-50 14-65ZM326 69q25-3 43 27l-12 44q-4 32-27 36-15-8-9-34l14-30Z" fill="#c57a3f" />
                <path d="M336 80q12 3 17 11l-6 37-12 21m17-52-8 30" stroke="#ffe1a4" stroke-width="2.5" stroke-dasharray="5 5" />
                <ellipse cx="352" cy="139" rx="22" ry="28" fill="#af6034" />
                <ellipse cx="356" cy="140" rx="17" ry="23" :fill="gold" />
                <path d="M351 128q-7 9-4 17" stroke="#fff8be" />
                <path d="M209 77q45-12 107 0" stroke-width="13" />
                <path d="M209 77q45-12 107 0" stroke="#ffdb73" stroke-width="7" />
                <use :href="'#' + id + '-lens'" transform="translate(218 80) rotate(-6) scale(.93)" />
                <use :href="'#' + id + '-lens'" transform="translate(302 79) rotate(3)" />
                <g class="eyes">
                  <use :href="'#' + id + '-eye'" transform="translate(217 130) scale(.88)" />
                  <use :href="'#' + id + '-eye'" transform="translate(287 132)" />
                </g>
                <path class="happy" d="M202 137q14-20 29 0m39 1q17-23 34 0" stroke="#fffbe4" stroke-width="5" />
                <path d="M245 141h10l-5 6Z" fill="#ffbc94" stroke="#ffbc94" stroke-width="2" />
                <path d="M236 151q6 6 14-2 6 7 14 2m-23 3q9 24 18 0l-9-3Z" fill="#fa7069" stroke="#fff3d8" stroke-width="2.8" />
                <path d="M202 151h11m78 3h12" stroke="#ff9586" stroke-width="5" />
                <path d="M198 133q-24-10-46-5m44 14q-27-4-41 4m155-10 38-4m-38 12 36 5" stroke-width="2.8" />
                <path d="M197 133l-14-4m13 13-11-1m125-5 20-3m-20 11 17 2" stroke="#fff3cd" stroke-width="2.2" />
              </g>
            </g>
            <!-- Cockpit rim, screen and paw. -->
            <path d="M184 177Q218 208 289 209q52 4 73-13 8-1 7 9-25 23-85 17-68-3-109-36Z" :fill="gold" />
            <path d="M146 171q16-47 54-46-9 35 9 71-26 0-63-25Z" fill="#89e8ee" fill-opacity=".81" />
            <path d="M164 161q5-14 22-23m-16 27 10-12" stroke="#f4fffc" stroke-width="4" />
            <path d="M255 204q19-28 44-3c10 29-44 36-44 3Z" fill="#1e263e" />
            <path d="M264 218q-2-6 1-11m7 14q-1-7 3-12m6 12q0-6 4-11" stroke="#fff4dc" stroke-width="2.2" />
            <use :href="'#' + id + '-wheel'" transform="translate(198 355) rotate(-10)" />

            <!-- Near wing with hand-lettered trim and a lucky star. -->
            <path d="M188 281Q168 261 216 254l86-7q18-2 26 8l103 81q26 26-4 33l-90 16q-22 4-31-5Z" fill="#ce3134" />
            <path d="M190 273q-7-15 22-21l94-10q14 0 23 8l105 84q13 18-7 22l-98 17q-14 1-23-6Z" :fill="red" />
            <path d="M251 324q56 2 139-22l29 23q-52 22-134 25Z" fill="#fff5cf" stroke-width="2.7" />
            <path d="M273 337q61-2 128-23" stroke="#49bdac" stroke-width="8" />
            <path d="M342 366q55 2 89-13m-13-20-83 20m-90-96 42-3" stroke="#ffaf88" stroke-width="2.4" />
            <g transform="translate(296 283) rotate(-7) skewX(23)">
              <ellipse rx="44" ry="30" fill="#fff4ca" stroke-width="2.8" />
              <use :href="'#' + id + '-star'" transform="scale(1.93 1.55)" fill="#ffbd2c" stroke-width="1.8" />
            </g>
            <g stroke-width="2.1" fill="#ffb68e">
              <circle v-for="i in 5" :key="i" :cx="334 + i * 15" :cy="363 - i * 2.6" r="2.2" />
            </g>

            <!-- Rounded cowl and spinning wooden propeller. -->
            <path d="M111 168l43 2q78 29 49 120-9 28-45 35l-48-3Z" fill="#fff2c0" />
            <path d="M155 174q60 23 48 104l-36 24Z" fill="#ffcf62" stroke="none" />
            <path d="M141 320q42-13 62-47l-3 19q-12 21-40 30Z" :fill="hatch" stroke="none" opacity=".58" />
            <ellipse cx="118" cy="245" rx="67" ry="78" :fill="red" />
            <path d="M112 177q35-1 49 26m4 8 3 6" stroke="#ffb27f" stroke-width="4.5" />
            <path d="M166 287q-17 25-46 28m42-33q-15 22-36 25" stroke="#af2f36" stroke-width="2.5" />
            <ellipse cx="105" cy="244" rx="46" ry="61" fill="#ffcb59" />
            <ellipse cx="102" cy="244" rx="39" ry="55" fill="#243654" />
            <path d="M126 212v64m-10-76v87m-13-91v96m-14-89v79" stroke="#70889f" />
            <path d="M55 202q-24 43-4 85m106 21q18-32 9-63" stroke="#fffbea" stroke-width="3" />
            <g transform="translate(85 243) scale(.57 1)">
              <g class="rotor">
                <g v-for="n in 3" :key="n" :transform="`rotate(${n * 120 + 15})`">
                  <path d="M-9-8Q-32-67-10-95c15-21 38-9 35 17L9-6Z" :fill="gold" stroke-width="4.8" />
                  <path d="M-16-84q3-11 16-18t23 8l2 11Z" fill="#f45039" stroke-width="4" />
                  <path d="M-12-67q-3 17 4 36" stroke="#fff3ce" stroke-width="5.5" />
                  <path d="M-82-70q15-20 41-31m-24 25 10-10" stroke="#fffdf1" stroke-width="4.4" />
                </g>
              </g>
            </g>
            <path d="M96 226q-18-12-41 4-16 13-2 27 20 16 43 4 14-17 0-35Z" :fill="red" />
            <path d="M56 240q6-9 19-8" stroke="#ffc4a2" stroke-width="4" />
          </g>
        </g>
      </g>
      <!-- The smiling bubble is a separate invitation to play. -->
      <g transform="translate(491 71)">
        <g class="big">
          <use :href="'#' + id + '-orb'" />
          <g class="face" transform="rotate(8)">
            <path d="M-26 2q6-12 12 0M14 2q6-12 12 0M-8 8q8 12 16 0" stroke-width="4" />
            <path d="M-30 9h7m46 0h7" stroke="#f38e92" stroke-width="5" />
          </g>
          <use :href="'#' + id + '-spark'" transform="translate(39 -43) scale(.82)" fill="#fff9b8" stroke-width="2.7" />
        </g>
      </g>
      <g class="shower">
        <g v-for="i in 14" :key="i" :transform="`translate(283 225) rotate(${i * 360 / 14})`">
          <use :href="'#' + id + (i % 2 ? '-star' : '-spark')" :fill="['#ffd340', '#fff4be', '#56dcb9'][i % 3]" stroke-width="2.4" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.children-studio { width: 100%; position: relative; aspect-ratio: 600 / 440; isolation: isolate; user-select: none; }
svg { display: block; width: 100%; height: auto; overflow: visible; }
button { position: absolute; z-index: 1; border-radius: 47%; touch-action: manipulation; }
.plane { inset: 12% 24% 11% 9%; }
.soap-bubble { width: 22%; aspect-ratio: 1; top: 1.4%; left: 70.8%; }
.happy, .shower { opacity: 0; }
.flying .happy { opacity: 1; }
.flying .eyes { opacity: 0; }
.flying .takeoff { animation: flash .7s ease; }
.dark .face { stroke: #fffde4; }
.dark .spark { stroke: #ffefa2; }
.dark .ears { stroke: #9cbfe3; stroke-width: 2.2; }
@keyframes flash { 50% { opacity: .9; } }
@media (prefers-reduced-motion: no-preference) {
  .cruise { animation: bob 5.2s ease-in-out infinite; transform-origin: 257px 214px; }
  .pilot { animation: peek 5.2s ease-in-out infinite; transform-origin: 293px 201px; }
  .scarf { animation: wind 2.1s ease-in-out infinite; transform-origin: 320px 165px; }
  .ribbon { animation: wave 3.6s ease-in-out infinite; transform-origin: 474px 215px; }
  .eyes { animation: blink 5.5s ease-in-out infinite; transform-origin: 255px 131px; }
  .rotor { animation: spin 1.45s linear infinite; }
  .big { animation: float 4s ease-in-out infinite; transition: scale .3s var(--ease); }
  .foam { animation: float 6.4s ease-in-out -2s infinite reverse; }
  .spark { animation: shine 2.8s ease-in-out infinite; }
  .flying .takeoff { transform-origin: 260px 223px; animation: fly 1.68s var(--ease); }
  .flying .shower { opacity: 1; }
  .flying .shower use { animation: burst 1.32s ease-out .12s both; }
  .flying .shower g:nth-child(even) use { animation-delay: .32s; }
  .flying .rotor { animation-duration: .67s; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .soap-bubble:hover ~ svg .big { scale: 1.08; }
  .plane:hover ~ svg .streaks { stroke-width: 6px; }
}
@keyframes bob { 50% { transform: translateY(-8px) rotate(1.5deg); } }
@keyframes peek { 50% { transform: translateY(3px) rotate(2deg); } }
@keyframes wind { 50% { transform: rotate(5deg) scaleY(.88); } }
@keyframes wave { 50% { transform: rotate(-5deg); } }
@keyframes blink {
  0%, 41%, 46%, 100% { transform: scaleY(1); }
  43% { transform: scaleY(.04); }
}
@keyframes spin { to { transform: rotate(-360deg); } }
@keyframes float { 50% { transform: translate(3px, 10px); } }
@keyframes shine { 50% { opacity: .52; transform: scale(.68); } }
@keyframes fly {
  16% { transform: translate(12px, 14px) rotate(-5deg); }
  47% { transform: translate(-38px, -44px) rotate(9deg); }
  77% { transform: translate(7px, 5px) rotate(-3deg); }
}
@keyframes burst {
  0% { opacity: 0; transform: translateY(-92px) scale(.1); }
  33% { opacity: 1; }
  60% { transform: translateY(-207px) scale(1.18) rotate(120deg); }
  100% { opacity: 0; transform: translateY(-265px) scale(.25) rotate(230deg); }
}
</style>
