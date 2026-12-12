<script setup lang="ts">
import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ treat: [] }>()
const { t } = useI18n()
const dancing = ref(false)
const id = useId()
const gold = `url(#${id}-gold)`
const hatch = `url(#${id}-hatch)`
const sparks = [
  [84, 69, .94], [145, 44, .5], [32, 213, .57], [51, 286, .89],
  [379, 47, .66], [533, 119, .72], [552, 198, 1.1], [591, 289, .55],
]
</script>

<template>
  <div class="spring-studio" :class="{ dancing }">
    <button class="lion-dance" type="button" :aria-label="t('spring.lion')" :title="t('spring.lion')" @click="dancing = true" />
    <button class="red-envelope" type="button" aria-haspopup="dialog" :aria-label="t('spring.envelope')"
      :title="t('spring.envelope')" @click="$emit('treat')" />
    <svg viewBox="0 0 600 440" role="img" :aria-label="t('spring.scene')" xmlns="http://www.w3.org/2000/svg"
      fill="none" stroke="#48232a" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">
      <defs>
        <pattern :id="id + '-hatch'" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M-1 1 1-1M0 5 5 0M4 6 6 4" stroke-width="1" />
        </pattern>
        <linearGradient :id="id + '-gold'" x2=".72" y2=".7">
          <stop stop-color="#ffab28" /><stop offset=".4" stop-color="#ffe996" />
          <stop offset=".76" stop-color="#ffc137" /><stop offset="1" stop-color="#f18c27" />
        </linearGradient>
        <linearGradient :id="id + '-red'" x1=".15" y1="0" x2=".7" y2="1">
          <stop stop-color="#ff5836" /><stop offset=".6" stop-color="#ee3029" /><stop offset="1" stop-color="#c02532" />
        </linearGradient>
        <radialGradient :id="id + '-glow'">
          <stop stop-color="#fffad4" /><stop offset=".33" stop-color="#ffd464" stop-opacity=".86" />
          <stop offset="1" stop-color="#ffb637" stop-opacity="0" />
        </radialGradient>
        <path :id="id + '-spark'" d="M0-16Q1-2 13 0Q1 2 0 16Q-2 1-13 0Q-2-2 0-16Z" />
        <g :id="id + '-cloud'" stroke="#da852c" stroke-width="3" fill="#fff3d3">
          <path d="M-73 16q3-12 24-10c3-14 19-18 31-10C-3-42 38-32 32-10c20-12 33 1 25 14l34 4Q82 23 31 19H-58Z" />
          <path d="M-35 5q11-7 26 0C-3 8 22 8 21-9c0-14-20-10-20 0q0 8 9 4m18 9 12-4m-9 9 27 2" fill="none" />
        </g>
        <g :id="id + '-ingot'">
          <path d="M-65-14Q-6-48 65-16Q60 3 35 29Q0 39-38 29Q-63 3-65-14Z" fill="#f8a229" />
          <path d="M-65-13C-69 16 68 18 65-15L53-2C36 10-35 12-56-5Z" fill="#ffef9f" />
          <path d="M-52-4q6-39 51-39 43-1 53 39Q6 17-52-4Z" :fill="gold" />
          <path d="M-65-14Q-2 23 65-16Q60 3 35 29Q0 39-38 29Q-63 3-65-14Z" :fill="gold" />
          <path d="M38 1q1 14-21 30l18-2q24-30 27-41Z" :fill="hatch" stroke="none" opacity=".7" />
          <path d="M-35-17q9-14 25-16m7 0h4M-53-2q13 12 53 12" stroke="#fff9c6" stroke-width="4.5" />
          <path d="M-36 24q35 7 61 0" stroke="#d77a19" stroke-width="2.1" />
        </g>
        <g :id="id + '-coin'" stroke-width="2.8">
          <circle r="17" :fill="gold" />
          <circle r="13" stroke="#b86621" stroke-width="1.4" />
          <path d="M-5-5h10V5H-5Z" fill="#94312a" />
        </g>
      </defs>
      <circle cx="266" cy="222" r="220" :fill="`url(#${id}-glow)`" stroke="none" opacity=".6" />
      <g class="clouds">
        <use :href="'#' + id + '-cloud'" transform="translate(481 61) rotate(-4) scale(1.1)" />
        <use :href="'#' + id + '-cloud'" transform="translate(81 252) scale(-.82 .76)" />
        <use :href="'#' + id + '-cloud'" transform="translate(538 160) scale(.54)" />
      </g>
      <g v-for="([x, y, scale], n) in sparks" :key="n" :transform="`translate(${x} ${y}) scale(${scale})`">
        <use class="spark" :href="'#' + id + '-spark'" :style="{ animationDelay: -n * .55 + 's' }"
          :fill="n % 2 ? '#fff4bb' : '#ffca33'" stroke="#af5c20" stroke-width="2.6" />
      </g>
      <path d="M39 397q77-16 199-13l181 4q168 9 138 23-178 30-427 4Q-3 405 39 397Z" fill="#902236" stroke="none" opacity=".17" />

      <!-- A brocade coat, with two little white slippers peeking out. -->
      <g class="dance" @animationend.self="dancing = false">
        <path d="M147 255Q64 323 94 368Q155 414 362 400Q437 388 419 321L367 249Z" fill="#bd2031" />
        <path d="M95 363q43-10 93-93l154 16q30 41 75 62l-6 29q-115 57-315 1Z" :fill="hatch" stroke="none" />
        <g v-for="d in [1, -1]" :key="d" :transform="`translate(256 0) scale(${d} 1)`">
          <path d="M-89 345q-62 66 8 66 32 0 28-21l-6-35Z" fill="#242331" />
          <path d="M-113 401q2-8 9-10m4 17q0-9 8-13m5 13q0-6 7-11" stroke="#fff5d6" stroke-width="2.2" />
          <path d="M-21 273q-76-32-116 24t-36 61q69 32 111-17l62 6Z" fill="#eb382d" />
          <path d="M-159 333q34 28 71-10m-29-28q-30 26-6 32 16 5 14-9-2-8-11-1" stroke="#ffc345" stroke-width="4.7" />
          <path d="M-165 347q12 8 30 4c18 12 42-2 57-17l7 20-10 22q-13 6-26 2-19 12-33-2-19 6-26-3-33 4-25-14 0-15 15-10Z" fill="#fff5df" />
          <path d="M-161 361q3 6 16 6m9-2q15 9 22 0" stroke="#e0b48b" stroke-width="3" />
        </g>
        <path d="M192 297q-25 54-6 96 56 18 138 0 18-43-5-99Z" fill="#ef3c2b" />
        <path d="M187 383q67 16 138-1" stroke="#ffcb44" stroke-width="6" />
        <path d="M243 362v18h24v-19" fill="#be2630" stroke="#ffcc47" />
        <circle cx="255" cy="376" r="5" fill="#ffc440" stroke-width="2" />

        <g class="lion">
          <!-- Fluffy ears, silk ribbons and the embroidered crown. -->
          <g v-for="d in [1, -1]" :key="d" :transform="`translate(256 0) scale(${d} 1)`">
            <g class="ear">
              <path d="M-111 128q-19-21-56-23l-30 9-13-7q-9 6-5 23-11 19 1 33-3 22 19 26 12 18 49-1Z" fill="#fff6df" />
              <path d="M-129 133q-30-24-74-8-5 67 55 47Z" fill="#ef3d2c" />
              <path d="M-138 148q-26-26-53-13-1 26 43 32Z" fill="#126b5a" stroke-width="2.8" />
              <path d="M-181 140q12 2 21 13" stroke="#ffdd66" />
            </g>
            <path d="M-148 154q-12-49 46-70 15-31 59-19Q-21 37 2 52v139Z" fill="#e83029" />
            <path d="M-97 107q-16-26 8-34c18-5 20 16 11 17-6 1-9-5-6-9m18 6q5-14 19-14" stroke="#ffce4f" stroke-width="4.3" />
          </g>
          <path d="M201 88q21-38 55-37 34-4 59 34l-59 87Z" fill="#e83228" stroke="none" />
          <g class="pom">
            <path d="M229 68q13-16 9-32h35q-5 16 10 33Z" :fill="gold" />
            <path d="M228 47q-16-5-8-19-2-16 13-14 8-12 21-5 10-9 20 3 19-3 18 13 10 14-4 21-4 14-19 9-10 11-21 1-16 3-20-9Z" fill="#e62d2b" />
            <path d="M228 31q0-11 10-9 2-9 10-7m8 8 5-6m-20 17 4-8" stroke="#ff9a71" stroke-width="3.3" />
            <path d="M230 42q34 4 57-12-3 29-32 24Z" :fill="hatch" stroke="none" />
          </g>
          <path d="M107 209Q99 85 255 87q157 3 152 122l-37 99H142Z" fill="#f2422f" />
          <circle cx="256" cy="98" r="36" :fill="gold" />
          <circle cx="256" cy="98" r="26" fill="#11826a" />
          <circle cx="256" cy="98" r="19" fill="#4fb79a" stroke="#95efd0" stroke-width="2.8" />
          <path d="M242 98q16 2 28 0m-14-14v28m-11-25 22 22m-1-21-20 20" stroke="#fff3b0" stroke-width="2.6" />
          <circle cx="256" cy="98" r="5" fill="#ffcf4a" stroke-width="2" />

          <!-- A velvet black face under the lion's muzzle. -->
          <path d="M148 233C92 363 194 354 253 344C365 361 421 331 364 236Z" fill="#bf2532" />
          <path d="M142 250C107 358 402 366 370 241Q248 174 142 250Z" fill="#242331" />
          <g transform="translate(256 294)">
            <path d="M-68 2q13-26 30 0M38 2q12-27 30 0" stroke="#fff5d9" stroke-width="6" />
            <path d="M-16 12q7 10 16 0 9 9 17-2" stroke="#fff6da" stroke-width="3.6" />
            <path d="M-6 4h12l-6 6Z" fill="#ffb2a1" stroke="#ffb2a1" stroke-width="2.2" />
            <path d="M-9 16q8 19 19 0l-10-2Z" fill="#ff8278" stroke="#fff6da" stroke-width="2.3" />
            <path d="M-74 14h14m120 0h14" stroke="#ff8974" stroke-width="6" />
            <path d="M-86 4l-40-7m40 15-38 7m210-15 40-7m-40 15 38 7" stroke="#ffefd8" stroke-width="2.4" />
          </g>

          <!-- Mirrored swirls, gold eyes, sweeping eyebrows and cheek fringe. -->
          <g v-for="d in [1, -1]" :key="d" :transform="`translate(256 0) scale(${d} 1)`">
            <path d="M-137 180q-45 3-34 40-16 22 2 43-1 28 20 39 7 17 28 22-8-17 5-38 13-21 9-47Z" fill="#fff5df" />
            <path d="M-156 236q-18 34 14 57m-11-32 11 13m10 5q-9 21 1 30" stroke="#e4be93" stroke-width="3.2" />
            <path d="M-153 179q-31 78 31 86 39 4 77-33l33-36Z" fill="#e92f2b" />
            <path d="M-144 213q-13 36 19 39c32 4 30-30 10-27-11 0-13 13-4 14m20 5q10 1 23-9" stroke="#ffbf3f" stroke-width="5" />
            <path d="M-47 125Q-25 119-11 147l-15 47Z" fill="#137f64" stroke-width="2.5" />
            <path d="M-25 140q14 20-4 35" stroke="#ffe8a1" />
            <circle cx="-93" cy="169" r="63" fill="#ffbd3e" />
            <g transform="translate(-93 169)">
              <circle r="55" fill="#fff7df" />
              <g class="eye">
                <circle r="49" :fill="gold" />
                <path v-for="n in 16" :key="n" :transform="`rotate(${n * 22.5})`" d="M0-44v6" stroke="#bc5822" stroke-width="2.7" />
                <circle cx="4" cy="2" r="34" fill="#231f2a" />
                <path d="M-20 10Q-7 32 18 18" stroke="#497d77" stroke-width="4.4" />
                <circle cx="13" cy="-11" r="11.5" fill="#fffefa" stroke="none" />
                <circle cx="-9" cy="3" r="5" fill="#fffefa" stroke="none" />
              </g>
              <path class="wink" d="M-41 7q35-40 80-6" stroke-width="10" />
            </g>
            <path d="M-26 143q-13-18-40-18-41-12-73 23-18 14-35-1 16-5 14-24 0-13 13-17 1-14 18-14 7-13 23-8 15-11 28 3 21-4 29 13 15-1 18 15 13 11 5 28Z" fill="#fff6df" />
            <path d="M-152 139q6-28 38-30m-19 12q11-10 31-9m8-10q31-6 48 20m-11-3-13-6" stroke="#e3b383" stroke-width="3" />
            <path d="M-22 228q-46-14-79 21-23 24-37 14 1 21 25 19 12 10 22 0 16 5 25-10 19 0 36-19Z" fill="#fff5df" />
            <path d="M-113 274q13 1 29-13m-3 11 20-14" stroke="#e3b383" stroke-width="3" />
          </g>
          <!-- Rounded red nose with a pair of jade scrolls and ivory teeth. -->
          <path d="M211 238q40-9 89 0l-6 18Q255 267 217 255Z" fill="#fff9d9" />
          <path d="M236 246v12m19-9v10m21-14v13" stroke-width="2.4" />
          <path d="M251 189q-25-13-42 1c-26-1-28 42-1 46q13 2 25-5c9 22 39 20 45 0 23 16 48 2 45-18-1-16-9-22-25-23q-15-11-34 0Z" fill="#ffbb38" />
          <path d="M227 197q30-27 59 0 11 17-12 32-23 22-42-2-18-15-5-30Z" fill="#ed3328" />
          <path d="M235 203q8-10 19-9" stroke="#ffaf81" stroke-width="4" />
          <path d="M248 227q21 5 33-17" stroke="#ab2430" stroke-width="3" />
          <g v-for="d in [1,-1]" :key="d" :transform="`translate(256 0) scale(${d} 1)`">
            <path d="M-28 211c-15-32-41-2-23 12 15 10 26-2 15-11-6-4-11 1-9 5" fill="#21836a" stroke-width="2.8" />
          </g>
        </g>

        <!-- Gong xi, gong xi! -->
        <g class="salute">
          <path d="M223 331q-20-10-28 18t18 28l24-7m52-41q26-5 26 23t-33 15" fill="#212331" />
          <path d="M221 339q-14-12-19 9m78-6q22-21 28 8" stroke="#ffca50" stroke-width="3.3" />
          <path d="M222 346q-3-30 29-20c38-26 62 31 18 38l-33 2q-14-1-14-20Z" fill="#242331" />
          <path d="M225 352q-7-31 23-26 18 7 12 31m-20-28q-8 1-11 9m19-2q-10-1-13 10m19-2q-9-1-12 9m37-25q8 2 8 10" stroke="#fff0cc" stroke-width="2.5" />
        </g>
      </g>

      <use :href="'#' + id + '-ingot'" transform="translate(85 367) rotate(8) scale(1.04)" />
      <use :href="'#' + id + '-coin'" transform="translate(131 393) rotate(-23)" />
      <g class="packet">
        <g transform="translate(488 308) rotate(12)">
          <path d="M-65-83q1-9 11-9H53q11 0 11 10V87q0 9-11 9H-54q-10 0-10-10Z" :fill="`url(#${id}-red)`" />
          <path d="M-62 92q86-7 123-118V88q-2 7-9 7h-99Z" :fill="hatch" stroke="none" opacity=".55" />
          <path d="M-57-79H56V74H47v11h-94V74h-10Z" stroke="#ffe283" stroke-width="2.7" />
          <path d="M-65-81q0-11 9-11H53q10 0 11 11v20Q0-4-65-60Z" fill="#fa4931" />
          <path d="M-57-67Q0-20 55-67" stroke="#ffdc64" stroke-width="3" />
          <circle cy="-40" r="12" :fill="gold" stroke-width="2.5" />
          <path d="M-4-44h8v8h-8Z" fill="#da3520" stroke="none" />
          <rect x="-36" y="-17" width="72" height="72" rx="6" transform="rotate(45 0 19)" :fill="gold" stroke-width="2.7" />
          <!-- 福 is drawn as strokes so the seal does not depend on the OS font. -->
          <g transform="translate(0 18)" stroke="#a92320" stroke-width="4.6">
            <path d="M-21-23l5 5m-9 6h15L-26 7m10-10v24m0-21 6 6M-4-20h27M-1-13h21v9H-1Z" />
            <path d="M-4 3h27v19H-4ZM9 3v19M-3 12h25" stroke-width="4" />
          </g>
          <path d="M-47-28v16m-7-8h14M43 49v15m-7-8h14" stroke="#ffea92" />
        </g>
        <g class="rays" stroke="#e69723" stroke-width="4.2">
          <path d="M477 203l-6-10m29 7 2-14m84 49 9-11m-18 2 3-9" />
        </g>
      </g>
      <use :href="'#' + id + '-ingot'" transform="translate(394 392) rotate(-9) scale(.89)" />
      <use :href="'#' + id + '-coin'" transform="translate(87 410) rotate(6) scale(1 .38)" />
      <g class="shower" stroke-width="2.4">
        <g v-for="n in 14" :key="n" :transform="`translate(256 211) rotate(${n * 360 / 14})`">
          <use :href="'#' + id + (n % 2 ? '-coin' : '-spark')" fill="#fff4aa" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.spring-studio { width: 100%; position: relative; aspect-ratio: 600 / 440; isolation: isolate; user-select: none; }
svg { display: block; width: 100%; height: auto; overflow: visible; }
button { position: absolute; z-index: 1; border-radius: 45%; touch-action: manipulation; }
.lion-dance { inset: 5% 30% 9% 12%; }
.red-envelope { inset: 48% 6% 6% 70%; border-radius: 12px; transform: rotate(12deg); }
.dark .clouds { opacity: .72; }
.wink, .shower { opacity: 0; }
.dancing .dance { animation: flash .8s ease; }
@keyframes flash { 50% { opacity: .87; } }
@media (prefers-reduced-motion: no-preference) {
  .lion { transform-origin: 256px 312px; animation: nod 5s ease-in-out infinite; }
  .pom { transform-origin: 256px 66px; animation: bob 4.2s ease-in-out infinite; }
  .spark { animation: twinkle 3s ease-in-out infinite; }
  .salute { animation: greet 4.8s ease-in-out infinite; }
  .clouds { animation: drift 10s ease-in-out infinite; }
  .packet { transform-origin: 487px 396px; transition: transform .42s var(--ease); }
  .dancing .dance { transform-origin: 256px 403px; animation: hop 1.85s var(--ease); }
  .dancing .ear { transform-origin: -140px 160px; animation: wiggle .34s ease-in-out 4; }
  .dancing .wink { animation: wink 1.85s ease; }
  .dancing .eye { animation: blink 1.85s ease; }
  .dancing .shower { opacity: 1; }
  .dancing .shower use { animation: burst 1.4s ease-out .2s both; }
  .dancing .shower g:nth-child(2n) use { animation-delay: .42s; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .red-envelope:hover ~ svg .packet { transform: rotate(-6deg) translateY(-9px); }
  .lion-dance:hover ~ svg .pom { animation-duration: 1.1s; }
}
@keyframes nod { 50% { transform: rotate(2deg) translateY(-4px); } }
@keyframes bob { 33% { transform: rotate(-8deg); } 70% { transform: rotate(9deg); } }
@keyframes twinkle { 50% { transform: scale(.65); opacity: .45; } }
@keyframes greet { 50%, 76%, 100% { transform: none; } 63%, 88% { transform: translateY(-8px); } }
@keyframes drift { 50% { transform: translateX(9px); } }
@keyframes hop {
  12% { transform: scale(1.025, .94) rotate(-2deg); }
  29% { transform: translate(-8px, -37px) rotate(-6deg); }
  46% { transform: scale(1.02, .95); }
  67% { transform: translate(12px, -27px) rotate(6deg); }
  84% { transform: scale(1.02, .96); }
}
@keyframes wiggle { 30% { transform: rotate(-12deg); } 70% { transform: rotate(7deg); } }
@keyframes wink { 0%, 10%, 29%, 51%, 72%, 100% { opacity: 0; } 15%, 25%, 56%, 68% { opacity: 1; } }
@keyframes blink { 0%, 6%, 32%, 47%, 76%, 100% { transform: scaleY(1); } 13%, 25%, 55%, 68% { transform: scaleY(.025); } }
@keyframes burst {
  0% { opacity: 0; transform: translateY(-113px) scale(.1); }
  33% { opacity: 1; }
  60% { transform: translateY(-199px) scale(1.15) rotate(130deg); }
  100% { opacity: 0; transform: translateY(-252px) scale(.25) rotate(235deg); }
}
</style>
