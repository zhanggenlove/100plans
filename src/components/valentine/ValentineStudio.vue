<script setup lang="ts">
import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ treat: [] }>()
const { t } = useI18n()
const riding = ref(false)
const id = useId()
const hatch = `url(#${id}-hatch)`
const red = `url(#${id}-red)`
const gold = `url(#${id}-gold)`
const mint = `url(#${id}-mint)`
const roses = [
  [67, 157, -29, .95, '#f75259'], [143, 146, 20, 1.1, '#e33148'], [109, 124, -8, .98, '#ff9297'],
  [98, 173, 13, 1.24, '#e3394d'], [152, 189, 36, .82, '#ff7c83'], [58, 199, -23, .7, '#ef5761'],
]
</script>

<template>
  <div class="valentine-studio" :class="{ riding }">
    <button class="scooter" type="button" :title="t('valentine.ride')" :aria-label="t('valentine.ride')" @click="riding = true" />
    <button class="love-letter" type="button" :title="t('valentine.letter')" :aria-label="t('valentine.letter')"
      aria-haspopup="dialog" @click="$emit('treat')" />
    <svg viewBox="0 0 600 440" role="img" :aria-label="t('valentine.scene')" xmlns="http://www.w3.org/2000/svg"
      fill="none" stroke="#3b222c" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5">
      <defs>
        <pattern :id="id + '-hatch'" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M-1 1 1-1M0 5 5 0M4 6 6 4" stroke-width="1" />
        </pattern>
        <linearGradient :id="id + '-red'" x1=".3" y1="0" x2=".55" y2="1">
          <stop stop-color="#ff6554" /><stop offset=".56" stop-color="#ef3549" /><stop offset="1" stop-color="#ba203e" />
        </linearGradient>
        <linearGradient :id="id + '-gold'" x2=".76" y2=".62">
          <stop stop-color="#ef9a38" /><stop offset=".51" stop-color="#ffed9b" /><stop offset="1" stop-color="#e8a140" />
        </linearGradient>
        <linearGradient :id="id + '-mint'" x1=".25" y1="0" x2=".42" y2="1">
          <stop stop-color="#b2f0d5" /><stop offset=".49" stop-color="#63ccb7" /><stop offset="1" stop-color="#2b9a8f" />
        </linearGradient>
        <radialGradient :id="id + '-light'">
          <stop stop-color="#fffbe9" /><stop offset=".36" stop-color="#ffe497" stop-opacity=".72" />
          <stop offset="1" stop-color="#ffc452" stop-opacity="0" />
        </radialGradient>
        <path :id="id + '-heart'" d="M0-7C-9-24-36-4 0 16C36-4 9-24 0-7Z" />
        <path :id="id + '-spark'" d="M0-15Q2-1 12 0Q1 1 0 15Q-1 1-12 0Q-1-1 0-15Z" />
        <g :id="id + '-wheel'">
          <circle r="52" fill="#362632" />
          <circle cx="6" r="50" fill="#56404a" />
          <circle cx="6" r="40" fill="#fff7df" />
          <circle cx="6" r="31" :fill="mint" />
          <circle cx="6" r="19" fill="#38867b" stroke-width="2" />
          <circle cx="6" r="10" :fill="gold" />
          <path d="M-29 28q11 15 30 16m-41-30 4 7m50 3q11-6 14-14" stroke="#fff3d9" stroke-width="2.2" />
          <path d="M-33 36q-6-4-11-16m4 16 8 5" stroke="#92717e" stroke-width="1.8" />
        </g>
        <g :id="id + '-leaf'" stroke-width="2.7">
          <path d="M0 0q-25-14-5-46Q20-26 0 0Z" fill="#25816a" />
          <path d="M0 10-3-34m2 17-7-6m8 13 5-12" stroke-width="1.9" />
          <path d="M-10-28l5-10" stroke="#85c895" stroke-width="2.3" />
        </g>
        <g :id="id + '-sprig'" stroke-width="2.1">
          <path d="M0 0q-1-19 4-46M1-21l-12-14m13 6 14-11" stroke="#20715d" />
          <g fill="#fffaf0">
            <circle cx="6" cy="-50" r="5" />
            <circle cx="-13" cy="-37" r="4.3" />
            <circle cx="19" cy="-42" r="5" />
            <circle cx="4" cy="-32" r="3.6" />
          </g>
        </g>
        <g :id="id + '-eye'" stroke="none">
          <ellipse rx="18" ry="23" fill="#ffd778" />
          <ellipse cx="-4" cy="-3" rx="12.5" ry="18" fill="#25212b" />
          <circle cx="-8" cy="-11" r="5.4" fill="#fffbef" />
          <circle cx="1" cy="5" r="2.4" fill="#fffbef" />
          <path d="M11 8q-2 6-8 9" stroke="#fff2ca" stroke-width="2.5" />
        </g>
        <clipPath :id="id + '-wicker'">
          <path d="M46 217h128l-12 56q-47 14-103-1Z" />
        </clipPath>
      </defs>

      <path d="M41 396q64-10 230-9t274 11q-16 15-256 16T41 396Z" fill="#793c53" stroke="none" opacity=".2" />
      <g class="accents" stroke-width="2.7">
        <use :href="'#' + id + '-heart'" transform="translate(59 58) rotate(-19)" :fill="red" />
        <use :href="'#' + id + '-heart'" transform="translate(204 76) rotate(14) scale(.78)" fill="#ff8e8f" />
        <use :href="'#' + id + '-heart'" transform="translate(458 30) rotate(9) scale(.66)" fill="#fc7d7e" />
        <use :href="'#' + id + '-spark'" transform="translate(122 46)" fill="#ffce77" />
        <use :href="'#' + id + '-spark'" transform="translate(31 316) scale(.82)" fill="#fffbdf" />
        <use :href="'#' + id + '-spark'" transform="translate(562 303) scale(.9)" fill="#ffce77" />
        <use :href="'#' + id + '-spark'" transform="translate(580 192) scale(.76)" fill="#fff4bc" />
      </g>
      <g fill="#f46d79" stroke-width="1.9">
        <path d="M34 381q8-16 30-11-6 20-30 11ZM246 413q-8-12 13-11 10 3 12 13-12-5-25-2Z" />
        <path d="M527 393q16-14 33-5-2 13-33 5Zm-129 21q-10-13-32-1 8 10 32 1Z" fill="#ffa494" />
      </g>
      <path class="trail" d="M469 269C576 308 598 221 563 227C532 234 553 288 579 245Q600 207 534 192Q511 189 503 137"
        stroke="#ce5363" stroke-width="2.8" stroke-dasharray="4 8" />

      <g class="dash" @animationend.self="riding = false">
        <g class="wheel front"><use :href="'#' + id + '-wheel'" transform="translate(146 349)" /></g>
        <g class="wheel back"><use :href="'#' + id + '-wheel'" transform="translate(445 349)" /></g>
        <g class="body">
          <!-- Swept leg shield and gently curved enamel body. -->
          <path d="M166 265q-24 54-28 84c-1 14 19 20 24 5l31-76Z" :fill="gold" />
          <circle cx="151" cy="349" r="7.4" fill="#278778" />
          <path d="M327 330q6-52 38-61 100-24 133 24l16 38q-26-27-76-13-35 6-50 43h-50Z" fill="#205f60" />
          <path d="M179 290q-9-61 29-98l39 2q-34 53-8 99c10 21 28 26 61 25q44 0 51-9l28-67 81 4q31 14 37 51l-136 49H234q-17-39-55-56Z" :fill="mint" />
          <path d="M199 293q-25-44 22-92m15 132h92" stroke="#ddf8d9" stroke-width="4" />
          <path d="M227 213c-27 51-6 94 33 109" stroke="#257469" stroke-width="2.8" />
          <path d="M229 337h126v10H232Z" :fill="gold" />
          <path d="M243 318q58 1 100-2l-3 12h-96Z" fill="#744444" />
          <path d="M88 319C112 273 196 255 224 313Q157 295 88 319Z" fill="#347970" />
          <path d="M70 331Q92 283 156 277q68-5 81 48c-22-5-57-18-104-12q-26 12-63 18Z" :fill="mint" />
          <path d="M93 311q38-31 78-27m8 1 11 2" stroke="#e3ffda" stroke-width="4.5" />
          <path d="M76 326q52-9 67-21 47-2 84 11" stroke="#ffefb5" stroke-width="4" />
          <path d="M337 334q-6-27 41-50 45-23 102-11 39 10 48 47 3 14-13 16l-159 13q-15 2-19-15Z" :fill="mint" />
          <path d="M343 333q74 7 180-11m-174 13q10 9 31 5l119-10" stroke="#277e75" stroke-width="2.4" />
          <path d="M356 307q49-36 111-30m10 1 12 4" stroke="#e8ffdf" stroke-width="4.3" />
          <path d="M426 296l56-5m-50 14 60-5m-57 14 60-5" />
          <path d="M356 321q13 3 28-5m11-2 21-4" stroke="#fff5c1" />
          <use :href="'#' + id + '-heart'" transform="translate(390 314) rotate(-9) scale(.79)" :fill="red" />
          <path d="M504 289l8-6q5-4 13 3l11 13q2 3-2 8l-6 5Z" :fill="red" />
          <path d="M515 288l7 6" stroke="#ffcfbd" stroke-width="3" />
          <path d="M359 245Q453 219 487 244q11 10-3 18l-126 8Z" fill="#28675e" />
          <path d="M341 240q53-12 92-5 59-17 65 11 1 13-25 14l-120 5q-25-4-12-25Z" fill="#824431" />
          <path d="M350 254q51 5 95-1l40-1" stroke="#ffcca6" stroke-width="2.5" stroke-dasharray="6 6" />

          <!-- The rose courier. A ribbon and a curved tail catch the breeze. -->
          <g class="tail">
            <path class="fur" d="M409 230q28 14 51-10c23-33 47-6 68-2 21 7 18 36 0 32-17-2-34-27-52-11q-36 43-81 8Z" fill="#262331" />
            <path d="M465 224q11-15 27-9m-23 13 10-6m44 20q8 4 11-4" stroke="#a88d9d" stroke-width="2" />
          </g>
          <path class="fur" d="M307 160q-26 39-7 79 15 36 99 8 19-32-19-94Z" fill="#262331" />
          <path class="fur" d="M369 234q-31 31-55 34l-15 34q-48 4-47 15 2 9 53 5 13-4 31-39l54-34Z" fill="#262331" />
          <path d="M256 319q1-7 9-9m1 10q3-6 10-8m40-9 12-23m-15 18 6-14" stroke="#e5ccd0" stroke-width="2.2" />
          <path d="M299 191q27 33 76 50l9-23q-44-11-73-42Z" fill="#bc723a" />
          <path d="M315 202q20 18 63 30" stroke="#ffe9ac" stroke-width="2" stroke-dasharray="4 5" />
          <g transform="rotate(10 388 238)">
            <rect x="348" y="205" width="78" height="58" rx="9" fill="#b36336" />
            <path d="M349 206q45-7 78-1l1 13q-39 32-81 3Z" fill="#e99951" />
            <path d="M356 219q28 21 65-2m-61 35q35 4 56-2" stroke="#ffdda3" stroke-width="2.1" stroke-dasharray="4 4" />
            <rect x="381" y="228" width="14" height="17" rx="3" :fill="gold" stroke-width="2.6" />
            <path d="M386 236h5" stroke-width="2" />
          </g>
          <g class="silk">
            <path d="M370 171c33-30 64 26 99-7l-6 17 13 3c-46 44-63-24-93 10Z" :fill="red" />
            <path d="M381 182q24-16 57 11l-12 5 4 14q-31-30-54-14Z" fill="#ec4458" />
            <path d="M445 178q15 10 10 16m-18-16 8 15m-30-8-2 9" stroke="#ffcac0" stroke-width="3" />
          </g>
          <path d="M274 149q66 17 124-2l-4 34q-38 27-117 2Z" :fill="red" />
          <path d="M301 183q42 12 74-2" stroke="#ff998a" stroke-width="3.4" />
          <g class="kitten">
            <g transform="rotate(-7 335 124)">
              <path class="fur" d="M241 101Q229 70 243 39q28 10 46 29 52-24 93-2l43-27q14 30 6 66C464 201 203 201 241 101Z" fill="#262331" />
              <path d="M249 86q-4-22 0-34 16 5 28 18Zm142-13 27-20q5 21-1 38Z" fill="#f49788" stroke-width="2.8" />
              <path d="M257 77l-4-14m158 9 4-9m-9 13 3-8" stroke="#ffb9a8" stroke-width="2.5" />
              <path d="M423 111q1 10-9 24m3-21-5 10m-40-33 10 6m-17-3 11 6m-119 30 7 9m-6-3 5 6" stroke="#a4899b" stroke-width="2" />
              <g class="eyes">
                <use :href="'#' + id + '-eye'" transform="translate(284 117) scale(.91)" />
                <use :href="'#' + id + '-eye'" transform="translate(359 118)" />
              </g>
              <path class="happy" d="M269 120q13-20 29 0m44 1q17-23 34 0" stroke="#fff6da" stroke-width="5.5" />
              <path d="M311 126h10l-5 5Z" fill="#ffb99a" stroke="#ffb99a" stroke-width="2" />
              <path d="M300 136q7 9 16-2 6 8 15 2m-26 3q11 23 21 0l-10-4Z" fill="#fb7873" stroke="#fff2d7" stroke-width="3" />
              <path d="M266 138h13m86 1h14" stroke="#f98789" stroke-width="6" />
              <path d="M262 117q-31-9-51-2m51 11q-30-4-49 4m168-12q34-9 56-4m-54 12q34-3 55 5" stroke-width="2.8" />
              <path d="M262 117l-25-4m25 13-25-1m144-7 50-5m-48 13 47 1" stroke="#f8e3d2" stroke-width="2.2" />
              <!-- Soft beret and miniature winged postage badge. -->
              <g transform="rotate(14 343 70)">
                <path d="M328 30q-16-27 4-25l9 23Z" fill="#ec3c42" />
                <path d="M263 69q-3-33 47-43 72-23 101 10 23 26-20 37Z" :fill="red" />
                <path d="M273 61q39-7 120 2l-2 17q-55-11-117-2Z" fill="#cf263e" />
                <path d="M279 70q42-6 105 2" stroke="#ff9686" stroke-width="2.2" stroke-dasharray="5 4" />
                <path d="M291 42q18-13 40-15m9-2 7-1" stroke="#ffaaa0" stroke-width="4.4" />
                <path d="M363 59q37-6 43-26 16 19-9 31Z" :fill="hatch" stroke="none" opacity=".65" />
                <g transform="translate(367 58) rotate(-10)" stroke-width="2.3">
                  <path d="M-9-3-25-7q1 14 20 13m14-9 16-4Q24 7 6 6" :fill="gold" />
                  <rect x="-13" y="-9" width="26" height="18" rx="3" :fill="gold" />
                  <path d="M-12-7 0 2 12-7" />
                </g>
              </g>
            </g>
          </g>

          <!-- The handlebar and headlamp. -->
          <path d="M180 206q4-36 21-40 38-9 59 16l-8 24q-43 14-72 0Z" :fill="mint" />
          <path d="M207 173q15-5 32 3" stroke="#e1ffe2" stroke-width="4" />
          <ellipse cx="193" cy="189" rx="22" ry="27" :fill="gold" />
          <ellipse cx="190" cy="188" rx="15" ry="20" fill="#fffbdb" stroke-width="2.7" />
          <circle class="light" cx="185" cy="188" r="39" :fill="`url(#${id}-light)`" stroke="none" />
          <path d="M231 185q23 11 37 4" stroke-width="14" />
          <path d="M231 185q23 11 37 4" stroke="#ffedab" stroke-width="7" />
          <rect x="253" y="181" width="63" height="20" rx="8" fill="#794131" />
          <path class="fur" d="M310 184q-38-16-50 7c-8 25 35 26 60 10" fill="#262331" />
          <path d="M267 204q-4-7 0-13m7 15q-4-7 0-13m8 13q-4-7 0-13" stroke="#fff0d5" stroke-width="2.3" />

          <!-- Hand-rolled roses, sprigs of baby's breath and a woven basket. -->
          <path d="M157 263q44-4 51-46m-58 8 55-11" stroke-width="8" />
          <path d="M157 263q44-4 51-46m-58 8 55-11" stroke="#ffd786" stroke-width="3.6" />
          <g transform="translate(0 -6)">
            <g class="flowers">
              <use :href="'#' + id + '-leaf'" transform="translate(78 142) rotate(-37) scale(1.23)" />
              <use :href="'#' + id + '-leaf'" transform="translate(143 134) rotate(35) scale(1.33)" />
              <use :href="'#' + id + '-leaf'" transform="translate(147 176) rotate(66)" />
              <use :href="'#' + id + '-leaf'" transform="translate(60 193) rotate(-81) scale(1.15)" />
              <use :href="'#' + id + '-sprig'" transform="translate(94 121) rotate(-16)" />
              <use :href="'#' + id + '-sprig'" transform="translate(161 145) rotate(36)" />
              <use :href="'#' + id + '-sprig'" transform="translate(63 171) rotate(-46)" />
              <path d="M41 193Q75 148 176 176l-16 62-91-7Z" fill="#1e6c59" />
              <g v-for="([x,y,angle,scale,color], i) in roses" :key="i"
                :transform="`translate(${x} ${y}) rotate(${angle}) scale(${scale})`" stroke-width="2.7">
                <path d="M-25 9q-12-13 1-23-1-12 14-12 17-9 25 2 13-1 13 13 11 11 1 19 2 12-11 15-10 11-21 4-12 6-17-6-10-3-5-12Z" :fill="String(color)" />
                <path d="M-23-3q3 21 31 16 14-3 19-16 0 26-22 28-20 3-28-28Z" fill="#b92343" stroke="none" opacity=".68" />
                <path d="M-23-7q11 27 34 15 16-9 3-23-12-10-21-1-10 9 3 14 9 4 11-6l-7 1M-17 0q-4-12 11-16M-22 12q16 15 28 0m11 8q1-8-4-11M21 4l7-7" stroke-width="2.25" />
                <path d="M-20-12q3-8 9-8M1 6q7 1 11-6" stroke="#ffb1a8" stroke-width="2.5" />
              </g>
              <use :href="'#' + id + '-leaf'" transform="translate(83 218) rotate(-61)" />
              <use :href="'#' + id + '-leaf'" transform="translate(113 216) rotate(28) scale(.85)" />
              <use :href="'#' + id + '-sprig'" transform="translate(122 211) rotate(8)" />
            </g>
            <path d="M46 217h128l-12 56q-47 14-103-1Z" fill="#e9aa60" />
            <g :clip-path="`url(#${id}-wicker)`" stroke="#91543c">
              <path d="M53 225q63 24 116 3m-20 3-11 54" stroke-width="13" opacity=".48" />
              <path v-for="n in 8" :key="n" :d="`M${n * 18 + 30} 225l${(4 - n) * 2} 53`" stroke-width="2.8" />
              <path v-for="n in 5" :key="n" :d="`M45 ${215 + 10 * n}q65 18 131 2`" stroke-width="2" />
            </g>
            <path d="M44 209q65 12 128 2 12 3 3 13-60 12-132-2-9-6 1-13Z" fill="#ffcf82" />
            <path d="M57 214q30 6 62 5m-54 49q23 8 51 7" stroke="#ffe6ad" stroke-width="3" />
            <use :href="'#' + id + '-heart'" transform="translate(109 250) scale(.94)" :fill="red" stroke-width="2.6" />
          </g>
        </g>
      </g>

      <!-- A sealed love letter floats on its own flight path. -->
      <g class="letter">
        <g transform="translate(517 108) rotate(13) scale(.96)">
          <rect x="-69" y="-48" width="138" height="96" rx="8" fill="#ffe7bf" />
          <path d="M-67 42-9-6Q0-13 12-4L67 43Q65 48 57 48H-60Z" fill="#fff5dd" stroke-width="2.4" />
          <path d="M-68-41 0 20 68-40v-2q-1-6-7-6H-63Z" fill="#fff8e1" />
          <path d="M-56-41H57M-55 40H57" stroke="#d89658" stroke-width="2.6" stroke-dasharray="5 6" />
          <path d="M-23 8q-5-8 0-14 0-12 12-13 6-9 17-5 12-2 16 10 9 5 4 15 4 13-3 18-4 12-16 10-8 7-16 0-14 2-15-11-5-6 1-10Z" :fill="red" stroke-width="2.8" />
          <circle cy="3" r="19" stroke="#9d233c" stroke-width="2.3" />
          <use :href="'#' + id + '-heart'" transform="translate(1 4) rotate(-6) scale(.85)" :fill="gold" stroke="#8f213d" stroke-width="2.4" />
          <path d="M-21-5q0-8 9-9l6-5" stroke="#ff9c8e" stroke-width="2.8" />
        </g>
        <path d="M544 44l6-15m9 20 12-12m-2 22 16-4" stroke="#eb5364" stroke-width="4" />
      </g>
      <g class="shower" stroke-width="2.25">
        <g v-for="i in 10" :key="i" :transform="`translate(310 141) rotate(${-98 + 20 * i})`">
          <use :href="'#' + id + (i % 3 ? '-heart' : '-spark')" :fill="['#ffc656', '#ff8a85', '#ef3a58'][i % 3]" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.valentine-studio { position: relative; width: 100%; aspect-ratio: 600 / 440; user-select: none; isolation: isolate; }
svg { display: block; width: 100%; height: auto; overflow: visible; }
button { position: absolute; z-index: 1; border-radius: 40%; touch-action: manipulation; }
.scooter { inset: 9% 28% 8% 6%; }
.love-letter { inset: 12% 2% 65% 74%; border-radius: 12px; transform: rotate(13deg); }
.happy, .shower { opacity: 0; }
.riding .happy { opacity: 1; }
.riding .eyes { opacity: 0; }
.riding .dash { animation: flash .8s ease; }
.dark .fur { stroke: #e6c2a3; stroke-width: 2; }
.dark .trail { stroke: #ffafaf; }
.dark .accents { stroke: #fff1ce; }
@keyframes flash { 50% { opacity: .87; } }
@media (prefers-reduced-motion: no-preference) {
  .kitten { transform-origin: 333px 178px; animation: nod 4.8s ease-in-out infinite; }
  .eyes { transform-origin: 320px 117px; animation: blink 5.1s ease-in-out infinite; }
  .silk { transform-origin: 382px 178px; animation: flutter 2.6s ease-in-out infinite; }
  .tail { transform-origin: 404px 228px; animation: wave 4.7s ease-in-out infinite; }
  .body { animation: bounce 2s ease-in-out infinite; }
  .flowers { transform-origin: 110px 216px; animation: sway 3.7s ease-in-out infinite; }
  .light { animation: glow 3.4s ease-in-out infinite; }
  .letter { transform-origin: 509px 119px; animation: float 4.8s ease-in-out infinite; transition: scale .35s var(--ease); }
  .riding .dash { transform-origin: 440px 393px; animation: rush 1.75s var(--ease); }
  .riding .shower { opacity: 1; }
  .riding .shower use { animation: hearts 1.28s ease-out .15s both; }
  .riding .shower g:nth-child(2n) use { animation-delay: .36s; }
  .riding .wheel { transform-box: fill-box; transform-origin: center; animation: spin 1.75s var(--ease); }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .love-letter:hover ~ svg .letter { scale: 1.08; }
  .scooter:hover ~ svg .light { opacity: 1; animation: none; }
}
@keyframes nod { 50% { transform: rotate(4deg) translateY(2px); } }
@keyframes blink {
  0%, 40%, 45%, 100% { transform: scaleY(1); }
  42% { transform: scaleY(.04); }
}
@keyframes flutter { 50% { transform: rotate(8deg) scaleY(.83); } }
@keyframes wave { 55% { transform: rotate(-8deg); } 75% { transform: rotate(-3deg); } }
@keyframes glow { 0%, 100% { opacity: .15; } 50% { opacity: .58; } }
@keyframes bounce { 50% { transform: translateY(2px); } }
@keyframes sway { 50% { transform: rotate(-2.5deg); } }
@keyframes float { 50% { transform: translateY(-9px) rotate(-6deg); } }
@keyframes rush {
  17% { transform: translateX(18px) rotate(-1deg); }
  44% { transform: translateX(-26px) rotate(5deg); }
  72% { transform: translateX(5px); }
}
@keyframes spin { 17% { transform: rotate(20deg); } 44% { transform: rotate(-30deg); } }
@keyframes hearts {
  0% { opacity: 0; transform: translateY(-45px) scale(.12); }
  40% { opacity: 1; }
  64% { transform: translateY(-131px) scale(1.25) rotate(20deg); }
  100% { opacity: 0; transform: translateY(-194px) scale(.3) rotate(95deg); }
}
</style>
