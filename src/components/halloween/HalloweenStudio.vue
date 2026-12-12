<script setup lang="ts">
import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ treat: [] }>()
const { t } = useI18n()
const id = useId()
const casting = ref(false)
const hatch = `url(#${id}-hatch)`
const glow = `url(#${id}-glow)`

const sparks = [
  [65, 136, .98], [69, 263, .54], [177, 373, .7], [318, 388, 1.2],
  [377, 335, .55], [475, 81, .55], [579, 218, .8], [56, 171, .45],
  [120, 75, .42], [430, 167, .62], [547, 58, 1], [37, 311, .5],
]
</script>

<template>
  <div class="halloween-studio" :class="{ casting }">
    <button type="button" class="witch-cat" :title="t('halloween.cat')" :aria-label="t('halloween.cat')" @click="casting = true" />
    <button type="button" class="candy-bucket" aria-haspopup="dialog" :title="t('halloween.bucket')"
      :aria-label="t('halloween.bucket')" @click="$emit('treat')" />
    <svg viewBox="0 0 600 440" role="img" :aria-label="t('halloween.scene')" xmlns="http://www.w3.org/2000/svg"
      stroke="#251831" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none">
      <defs>
        <pattern :id="id + '-hatch'" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M-1 1 1-1M0 5 5 0M4 6 6 4" stroke-width="1" />
        </pattern>
        <radialGradient :id="id + '-glow'">
          <stop stop-color="#fff2a0" stop-opacity=".95" />
          <stop offset=".4" stop-color="#ffcd58" stop-opacity=".65" />
          <stop offset="1" stop-color="#ffba54" stop-opacity="0" />
        </radialGradient>
        <linearGradient :id="id + '-moon'" x2=".3" y2="1">
          <stop stop-color="#fff9d0" />
          <stop offset=".7" stop-color="#ffe89a" />
          <stop offset="1" stop-color="#ffcc6b" />
        </linearGradient>
        <path :id="id + '-star'" d="M0-14 4-5 13-4 6 3 8 13 0 8-9 12-7 2-14-5-4-5Z" />
        <path :id="id + '-spark'" d="M0-15Q2-1 12 0Q1 2 0 16Q-2 1-12 0Q-2-1 0-15Z" />
        <g :id="id + '-bat'" stroke-width="2.5" fill="#302036">
          <path d="M-6-1Q-24-20-46-9Q-35-7-35 5Q-25-1-20 10Q-7 8 0 19Q7 8 20 10Q25-1 35 5Q35-7 46-9Q24-20 6-1L5-9 1-5H-2L-6-9Z" />
          <path d="M-31-9q8-1 16 4M30-8q-7-1-14 3" stroke="#a485cb" stroke-width="1.5" />
          <path d="M-3 2v1m6-1v1" stroke="#ffe993" />
        </g>
        <g :id="id + '-eye'">
          <ellipse rx="19" ry="22" fill="#ffcb56" stroke-width="2" />
          <ellipse cx="3" cy="-3" rx="13" ry="17" fill="#21182c" stroke="none" />
          <circle cx="-3" cy="-11" r="5.1" fill="#fffdf0" stroke="none" />
          <circle cx="9" cy="3" r="2.1" fill="#fffdf0" stroke="none" />
          <path d="M-12 7q1 5 7 8" stroke="#fff7c7" stroke-width="2.2" />
        </g>
        <g :id="id + '-sweet'" stroke-width="3.2">
          <path d="M-9 0-26-10l2 8-3 4 3 9Zm18 0 17-10-1 7 2 7-3 7Z" fill="currentColor" />
          <path d="m-21-2 10 3m31-3-10 3" stroke-width="1.8" />
          <rect x="-14" y="-11" width="28" height="22" rx="10" fill="currentColor" />
          <path d="M-11 3-4-8m0 16L6-8M5 7l6-9" stroke="#fff7dd" />
        </g>
      </defs>

      <!-- The rising harvest moon, with a broken rim of ochre ink. -->
      <circle cx="299" cy="192" r="248" :fill="glow" stroke="none" />
      <circle cx="299" cy="192" r="174" :fill="`url(#${id}-moon)`" stroke="#eca551" stroke-width="2.4" />
      <path d="M130 171A169 169 0 0 1 425 79m6 6 4 6m32 115q-3 28-16 55" stroke="#fffef1" stroke-width="5" />
      <g fill="#ffc56c" stroke="none" opacity=".48">
        <circle cx="376" cy="72" r="18" /><circle cx="397" cy="90" r="6" />
        <circle cx="351" cy="64" r="5" /><circle cx="420" cy="209" r="17" />
        <circle cx="443" cy="193" r="7" /><circle cx="319" cy="317" r="27" />
        <circle cx="182" cy="248" r="21" /><circle cx="163" cy="216" r="9" />
      </g>
      <g fill="#fff7ed" stroke="none" opacity=".77" class="clouds">
        <path d="M11 191q1-8 30-8c14-7 36-7 48 0q23-1 28 6l113 3-143 3Z" />
        <path d="M345 239q9-9 61-6 7-8 34-7l22 7 86 4-140 5Z" />
        <path d="M146 326q40-11 82-6 21-17 49-2 17-5 30 3l105 3-100 4Z" />
      </g>
      <g v-for="([x, y, scale], n) in sparks" :key="n" :transform="`translate(${x} ${y}) scale(${scale})`">
        <use class="twinkle" :href="'#' + id + '-spark'" :style="{ animationDelay: -n * .61 + 's' }"
          :fill="n % 2 ? '#fff7df' : '#ffd45e'" stroke="#59354e" stroke-width="2.5" />
      </g>
      <g class="stars" stroke="#754074" stroke-width="3">
        <path d="M25 248h12m-6-6v12m109 5h10m-5-5v10M161 19h9m-4-5v10m168 325h9m-4-5v10M568 101h12m-6-6v12" />
        <path d="m26 149 1 1m46-57 1 1m52 193 1 1m390-237 1 1m-143 320 1 1" stroke-width="5" />
      </g>
      <g class="bats">
        <use :href="'#' + id + '-bat'" transform="translate(72 57) rotate(-15) scale(.82)" />
        <use :href="'#' + id + '-bat'" transform="translate(34 105) rotate(14) scale(.46)" />
        <use :href="'#' + id + '-bat'" transform="translate(457 40) rotate(12) scale(.72)" />
      </g>

      <!-- A little ghost trying to keep up with the broom. -->
      <g class="ghost">
        <path d="M481 126C486 91 535 86 553 112Q563 125 561 150C559 169 569 177 583 173Q577 196 555 188C548 207 530 204 522 194C512 213 490 207 490 187Q469 193 474 166L457 153C443 141 453 122 481 139Z" fill="#fffcf4" />
        <path d="M487 187q3-7 2-15 13 23 31 3 21 16 32-2-4-26 2-34 4 44 24 38-11 15-24 8-10 20-33 6-18 26-28-7Z" stroke="none" fill="#dbcef9" />
        <path d="M559 138q19-23 27-8 5 12-22 28" fill="#fffcf4" />
        <path d="M489 129q3-14 13-18m3-2 3-1" stroke="#d8c6f1" stroke-width="2.3" />
        <g transform="rotate(-8 516 148)">
          <path d="M494 148q5-13 12 0m20 0q4-13 11 0" stroke-width="4" />
          <path d="M510 155q7 2 13-1-5 17-13 1Z" fill="#e94e68" stroke-width="2.6" />
          <path d="M488 156h8m41-1h8" stroke="#ffa294" stroke-width="5" />
        </g>
      </g>

      <g class="spell" @animationend.self="casting = false">
        <g class="flight">
          <!-- Bent hazel twig, and a fan of straw tied with silk. -->
          <path d="M130 335Q161 328 193 310C272 266 347 276 393 249Q427 229 468 234Q495 235 527 215C539 209 548 228 530 234C473 258 457 234 403 263C339 298 267 286 203 324L141 352Z" fill="#bb6c37" />
          <path d="M153 334q60-27 97-39m96-26 33-9m21-8q34-18 62-14m19 0q22-3 48-18" stroke="#ffcb6d" stroke-width="3" />
          <path d="M356 278q35-10 45-18m51-16q47-1 62-9m-82 6q10-3 13-2" stroke-width="1.7" />
          <path d="M155 309C92 290 67 352 10 333Q24 360 55 361L25 367Q42 389 63 386L42 395Q74 416 107 395L93 412Q149 400 168 342Z" fill="#eaa345" />
          <path d="M155 309q-27-10-64 8t-73 22q21 14 47 13 9 21 43-9t47-25Z" fill="#ffc85e" stroke="none" />
          <path d="M157 327q-21 56-84 66l8-8q-19 5-30-4 58-1 69-37Z" :fill="hatch" stroke="none" opacity=".58" />
          <g stroke-width="2.4">
            <path d="M21 345q30 18 76-8m-46 25q38 1 79-43M45 375q32 6 51-11m-35 22q38-5 72-48m-29 57q24-11 38-47" />
            <path d="M108 337q6-11 19-17m-19 38 19-22m-45 60 19-9m-11-40 5-4m-40 10 18-5" stroke="#fff0a4" />
          </g>
          <path d="M150 303q24 1 28 39l-16 9q-5-25-26-38Z" fill="#8457ac" />
          <path d="M147 308q17 8 23 36" stroke="#edb1f6" stroke-width="2.8" />
          <path d="M158 302q18 5 24 34m-43-23q16 6 21 35" stroke-width="2" />

          <!-- Inky fur, curled tail and a dangling hind paw. -->
          <g class="tail">
            <path class="fur" d="M226 276C194 275 165 263 164 215C161 154 77 162 80 214C82 253 134 246 118 218C105 196 134 192 133 216C131 268 169 302 218 306" fill="#272137" />
            <path d="M89 219q-10-31 21-39m39 11q9 6 9 22m-12 29q11 39 54 50" stroke="#f7d7af" stroke-width="2.8" />
            <path d="M94 213q-3-19 10-24m-6 20q0-13 8-17m45 45 11 25m-11-15q4 15 12 21" stroke="#a387a5" stroke-width="1.7" />
          </g>
          <path class="fur" d="M231 213C146 253 184 340 238 315L339 286Q336 242 310 222Z" fill="#272137" />
          <path d="M198 254q-20 32 4 52m6-57-8 16m1 25q4 11 15 14m-13-22q3 11 12 15" stroke="#f7d7af" stroke-width="1.8" />
          <path class="fur" d="M256 268Q299 273 288 328C285 351 247 352 246 327L233 298" fill="#272137" />
          <path d="M241 307l11 15m7 17q-3-6 0-11m10 13q-3-6 0-11m10 7q-2-6 1-9" stroke="#f7d7af" stroke-width="2.3" />
          <path class="fur" d="M303 237q-14 10-11 48c2 25 34 24 36-6l9-30m-3 9c-10 49 30 46 31 12l-16-54-36 10" fill="#272137" />
          <path d="M300 293q-2-8 2-13m7 18q-3-6 2-12m5 10q0-7 4-11m20 2 1-8m8 9q-1-6 2-10m5 6 2-8" stroke="#f7d7af" stroke-width="2" />

          <!-- A pumpkin orange scarf and a tiny bell. -->
          <path d="M262 232C209 206 188 245 164 232L166 257 148 267C184 282 207 240 257 259Z" fill="#f26b33" />
          <path d="M241 243q-37 1-65 22m5-28 4 23m6-24 4 18" stroke="#ffbc4e" stroke-width="5" />
          <path d="M235 221q35 31 97 14l-8 19q-46 28-88-6Z" fill="#ff8136" />
          <path d="M244 244q33 18 78 3" stroke="#ffdc79" />
          <circle cx="287" cy="268" r="12.5" fill="#ffce50" />
          <path d="M279 267q0-6 6-6" stroke="#fffddd" stroke-width="3" />
          <path d="M292 278l-3-7m0 0h-1" />

          <!-- The broad brim curls up behind two pointy ears. -->
          <g transform="rotate(-6 270 133)">
            <path d="M175 109C152 118 118 125 93 102C90 147 139 170 241 167C338 182 439 151 437 119Q405 131 370 112Z" fill="#614089" />
            <path d="M108 123C179 128 328 98 419 135Q369 172 243 166Q133 169 108 123Z" fill="#44315e" stroke-width="2.6" />
            <path d="M121 130q61 3 158-3l118 12q-87 41-186 25-56 0-90-34Z" :fill="hatch" stroke="none" />
            <path d="M182 125Q196 107 208 63Q183 52 124 83C153 44 217 14 262 10Q281 8 306 36Q339 72 383 119Q279 145 182 125Z" fill="#8351b3" />
            <path d="M125 82q52-38 111-31l-29 13q-32-7-82 18Z" fill="#4c3167" stroke-width="2.6" />
            <path d="M197 106q19-30 45-39l-15-4q49-8 80-28l42 47Z" fill="#a172d4" stroke="none" />
            <path d="M311 45q7 40 54 61l-53 18q-25-23-87-11l56-28-48 1q57-14 78-41Z" fill="#653d93" stroke="none" />
            <path d="M273 112q19-23 27-41l68 36-84 16Z" :fill="hatch" stroke="none" opacity=".6" />
            <path d="M173 54q62-31 88-34m-21 8 14-4m-67 27 23-10" stroke="#e4b9f9" stroke-width="2.5" />
            <path d="M203 81q49-22 146-2l27 34q-90-19-192 4Z" fill="#f37939" />
            <path d="M203 88q73-21 145-3" stroke="#ffcf75" stroke-width="3.5" />
            <path d="m187 111 10-18 29 12m112-14 24 16-28-4Z" :fill="hatch" stroke="none" />
            <g transform="translate(285 91) rotate(6)">
              <rect x="-24" y="-19" width="48" height="38" rx="5" fill="#ffcd49" />
              <rect x="-14" y="-10" width="28" height="20" rx="2" fill="#622e3c" stroke-width="2.8" />
              <path d="M0 0h17" stroke="#ffca49" stroke-width="5" />
              <path d="M-19-6v-8h12" stroke="#fffbd5" stroke-width="2.5" />
            </g>
            <path d="M94 103q22 26 93 10 114-23 209 5 22 6 42 0c-5 16-42 21-96 14-67-12-130 3-188 1q-56-2-60-30Z" fill="#9766cb" />
            <path d="M113 119q30 7 68 0m45-7q38-4 70-3m81 11q29 10 44 6" stroke="#e8b7ff" stroke-width="2.6" />
            <path d="M272 36q-10 20 14 20-21 17-27-2-3-14 13-18Z" fill="#ffe683" stroke-width="2" />
            <path d="M300 42v13m-6-6h12m-68 1v7m-4-3h9" stroke="#fff5ae" stroke-width="2.5" />
            <g class="charm">
              <path d="M128 79q3 12 1 18" stroke-width="2.5" />
              <use :href="'#' + id + '-star'" transform="translate(129 103) rotate(6)" fill="#ffce47" stroke-width="2.7" />
            </g>
          </g>

          <g transform="rotate(-4 286 196)">
            <path class="fur" d="M193 173Q175 133 185 98Q222 111 243 137Q290 123 339 136Q361 110 389 102Q397 145 382 174C417 267 164 281 193 173Z" fill="#272137" />
            <path d="M203 165q-13-23-9-51l37 29q-17 5-28 22ZM350 142q16-20 31-24-1 19-9 42Z" fill="#f88f87" stroke-width="2.8" />
            <path d="M199 127q0 15 6 23m171-19-4 15m-5 3 2-6" stroke="#ffa981" stroke-width="2.5" />
            <path d="M264 141q20-7 43-3m-26 4 18-1M201 213q3 14 19 20m-15-23 8 13m164-42 3 8m-8-6 1 6" stroke="#a28ba8" stroke-width="2" />
            <g class="open">
              <use :href="'#' + id + '-eye'" transform="translate(249 188)" />
              <use :href="'#' + id + '-eye'" transform="translate(339 188)" />
            </g>
            <path class="happy" d="M232 193q15-23 31 0m60 0q15-23 31 0" stroke="#fff8dc" stroke-width="5" />
            <path d="M278 213q7 9 16-2 8 10 16 1" stroke="#fff7ce" stroke-width="3.8" />
            <path d="M288 202q5-2 12 0l-6 6Z" fill="#ffa997" stroke="#ffa997" />
            <path d="M228 211h11m108 0h11" stroke="#ff8883" stroke-width="6" />
            <g stroke-width="2.5">
              <path d="M215 195q-39-14-67-4m64 14q-33-7-57 2m60 8q-27-1-43 7m252-34q-18-5-57 7m56 10q-23-7-54-1m44 17q-19-9-45-7" />
              <path d="M214 195l-23-7m21 17-21-3m24 13-19 1m171-21 18-5m-16 14 16-2m-17 12h15" stroke="#ffe8ba" />
            </g>
          </g>

          <!-- A loop of licorice holds the pumpkin to the broom. -->
          <g class="bucket">
            <path d="M419 350Q401 257 478 245Q555 255 546 345" stroke-width="8" />
            <path d="M419 350Q401 257 478 245Q555 255 546 345" stroke="#8265a7" stroke-width="3.4" />
            <path d="M477 229q5 7 1 18" stroke-width="7" />
            <path d="M477 229q5 7 1 18" stroke="#916cb3" stroke-width="2.5" />
            <circle class="lantern" cx="487" cy="368" r="111" :fill="glow" stroke="none" />
            <ellipse cx="484" cy="328" rx="68" ry="22" fill="#773947" />
            <g transform="translate(504 290) rotate(20)">
              <path d="M0 0v54" stroke-width="7" />
              <path d="M0 0v54" stroke="#fff9cd" stroke-width="3" />
              <circle r="23" fill="#f65b76" />
              <path d="M0 1q-6-5-1-8c9-6 17 8 7 15C-10 22-23-3-10-13Q-1-21 12-14" stroke="#fff7dc" stroke-width="4.7" />
            </g>
            <g transform="translate(452 305) rotate(-28)">
              <path d="M-18 16-6-23q6-14 12 0l12 39Z" fill="#ffca45" />
              <path d="M-11-3h22l-4-15H-7Z" fill="#fc7a27" stroke="none" />
              <path d="M-7-18q6-23 14 0Z" fill="#fff9e2" stroke-width="2" />
            </g>
            <use :href="'#' + id + '-sweet'" transform="translate(432 320) rotate(21)" color="#9bc880" />
            <use :href="'#' + id + '-sweet'" transform="translate(481 319) rotate(31) scale(1.15)" color="#9970d6" />
            <use :href="'#' + id + '-sweet'" transform="translate(539 312) rotate(-42) scale(1.2)" color="#f55e72" />
            <path d="M417 318Q480 342 550 318C598 331 573 421 524 408Q500 426 484 414Q462 425 441 410C388 420 373 327 417 318Z" fill="#f7792e" />
            <path d="M441 409q-37-40-6-85l30 5q-19 57 6 86Z" fill="#ff983c" stroke-width="2.2" />
            <path d="M492 417q20-50 5-88l40-6q22 60-13 85Z" fill="#ff8e39" stroke-width="2.3" />
            <path d="M405 388Q475 420 548 382L572 350Q569 415 525 405Q504 422 481 411Q463 421 441 407Q423 411 405 388Z" fill="#dc5231" stroke="none" />
            <path d="M401 364q-2-18 13-32m33 3-6 9m15-7-4 6m109-11q8 8 8 17" stroke="#ffcf64" />
            <path d="M409 393q21 14 44 7l19 16-30-7q-22 0-33-16Zm126 10 34-36q-8 37-34 36Z" :fill="hatch" stroke="none" opacity=".6" />
            <g fill="#fff398">
              <path d="M436 365q9-14 23-22l7 23Z" />
              <path d="m503 365 6-24q15 7 24 21Z" />
              <path d="M480 371l6-10 7 10Z" stroke-width="2.8" />
              <path d="M440 373l20 7 1 7 10 2v-7q31 2 59-11-8 17-29 23l-2-6-11 1-1 8q-32 2-47-24Z" />
            </g>
            <path d="M423 371h9m108-1 8-2" stroke="#e8413b" stroke-width="6" />
            <circle cx="415" cy="340" r="5" fill="#ffcb51" stroke-width="2.8" />
            <circle cx="554" cy="339" r="5" fill="#ffcb51" stroke-width="2.8" />
          </g>
        </g>
      </g>

      <!-- The little witch leaves a shower of stars behind when tapped. -->
      <g class="fireworks" stroke-width="2.7">
        <g v-for="n in 12" :key="n" :transform="`translate(271 206) rotate(${n * 30})`">
          <use :href="'#' + id + (n % 2 ? '-star' : '-spark')" :fill="n % 3 ? '#ffd65f' : '#fff5dc'" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.halloween-studio {
  isolation: isolate;
  position: relative;
  width: 100%;
  aspect-ratio: 600 / 440;
  user-select: none;
}
svg { display: block; width: 100%; height: auto; overflow: visible; }
button { position: absolute; z-index: 1; border-radius: 50%; touch-action: manipulation; }
.witch-cat { inset: 3% 30% 21% 15%; }
.candy-bucket { inset: 60% 3% 4% 65%; }
.dark .stars { stroke: #ffdaa1; }
.dark .bats use { stroke: #c899e6; }
.dark .clouds { opacity: .28; }
.dark .fur { stroke: #563d63; }
.happy, .fireworks { opacity: 0; }
.casting .happy, .casting .fireworks { opacity: 1; }
.casting .open { opacity: 0; }
.casting .spell { animation: flash .75s ease; }
.casting .fireworks use { transform: translateY(-182px); }
@keyframes flash { 50% { opacity: .89; } }
@media (prefers-reduced-motion: no-preference) {
  .flight { animation: glide 5.5s ease-in-out infinite; transform-origin: 285px 239px; }
  .bucket { animation: swing 5.5s ease-in-out infinite; transform-origin: 478px 245px; }
  .ghost { animation: boo 4.5s ease-in-out infinite; transform-origin: 517px 148px; }
  .open { animation: blink 6.3s ease-in-out infinite; transform-origin: 293px 188px; }
  .tail { animation: swish 5.2s ease-in-out infinite; transform-origin: 204px 292px; }
  .charm { animation: swing 2.6s ease-in-out infinite; transform-origin: 128px 79px; }
  .twinkle { animation: twinkle 3.3s ease-in-out infinite; }
  .lantern { animation: glow 2.9s ease-in-out infinite; }
  .casting .spell { transform-origin: 275px 233px; animation: leap 1.36s var(--ease); }
  .casting .fireworks use { animation: burst 1.25s ease-out both; }
  .fireworks g:nth-child(even) use { animation-delay: .1s; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .witch-cat:hover ~ svg .happy { opacity: 1; }
  .witch-cat:hover ~ svg .open { opacity: 0; }
  .candy-bucket:hover ~ svg .bucket { scale: 1.055; }
  .bucket { transition: scale .3s var(--ease); }
}
@keyframes glide { 50% { transform: translateY(-8px) rotate(-1deg); } }
@keyframes swing {
  0%, 100% { transform: rotate(4deg); }
  50% { transform: rotate(-4deg); }
}
@keyframes boo { 50% { transform: translate(-6px, -13px) rotate(5deg); } }
@keyframes blink {
  0%, 47%, 51%, 55%, 100% { transform: scaleY(1); }
  49%, 53% { transform: scaleY(.04); }
}
@keyframes swish { 20%, 65% { transform: rotate(-4deg); } 45% { transform: rotate(6deg); } }
@keyframes twinkle { 50% { transform: scale(.65); opacity: .42; } }
@keyframes glow { 50% { opacity: .38; } }
@keyframes leap {
  12% { transform: translate(-10px, 9px) rotate(3deg); }
  46% { transform: translate(32px, -42px) rotate(-8deg); }
  76% { transform: translate(-6px, 5px) rotate(1.5deg); }
}
@keyframes burst {
  0% { opacity: 0; transform: translateY(-65px) scale(.15); }
  28% { opacity: 1; }
  57% { transform: translateY(-196px) scale(1.3) rotate(80deg); }
  100% { opacity: 0; transform: translateY(-248px) scale(.15) rotate(155deg); }
}
</style>
