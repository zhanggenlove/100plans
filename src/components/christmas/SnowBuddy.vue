<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const label = computed(() => ({
  zh: '和小雪人一起扔雪球',
  ja: '雪だるまと雪玉を投げる',
}[locale.value] ?? 'Throw a snowball with the snowman'))
const id = useId()
const playing = ref(false)
let reset: ReturnType<typeof setTimeout>

function toss() {
  if (playing.value) return
  playing.value = true
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  reset = setTimeout(() => { playing.value = false }, still ? 550 : 1440)
}
onBeforeUnmount(() => clearTimeout(reset))
</script>

<template>
  <button
    type="button"
    class="snow-buddy"
    :class="{ playing }"
    :aria-label="label"
    :title="label"
    @click="toss"
  >
    <svg
      viewBox="0 0 168 168" fill="none"
      stroke="#192a26" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round"
      aria-hidden="true" focusable="false"
    >
      <defs>
        <g :id="id + '-ball'" stroke-width="2.7">
          <path d="M-12 1C-13-15 10-17 12-2C15 15-10 16-12 1Z" fill="white" />
          <path d="M-9 1Q-5 8 5 3Q9 1 9-3C13 9-7 15-9 1Z" fill="#b0d9e5" stroke="none" />
          <path d="M-7-4l2-2" stroke-width="1.7" stroke="#85b9cd" />
        </g>
        <path :id="id + '-star'" d="M0-10Q1-2 8 0Q1 1 0 10Q-1 2-8 0Q-1-2 0-10Z" fill="#ffc459" stroke-width="2.1" />
      </defs>

      <path d="M5 156Q13 150 58 150C79 148 139 150 147 155Q154 162 92 163Q-1 165 5 156Z" fill="#98c9d8" stroke="none" opacity=".62" />
      <path d="M10 158h29m49 0 42-1m-17 5h22" stroke="#6eabbd" stroke-width="1.9" />
      <g class="spark"><use :href="'#' + id + '-star'" x="134" y="33" /></g>
      <g class="spark small"><use :href="'#' + id + '-star'" transform="translate(19 54) scale(.67)" /></g>

      <!-- One open mitten balances the snowball. Both arms pivot at the shoulders. -->
      <g class="throw-arm">
        <path class="twig" d="M105 116q18-2 35-20m-14 12 1-11" stroke-width="5.7" />
        <g class="held"><use :href="'#' + id + '-ball'" x="146" y="70" /></g>
        <path d="M131 91C126 84 126 78 131 78Q135 77 139 84C146 80 155 77 158 84C162 93 152 100 140 101Z" fill="#d63440" />
        <path d="M143 87q6-4 10-2" stroke="#ff9890" stroke-width="2.1" />
        <path d="M126 91q2-4 6-3l12 13q2 3-5 7l-15-13Z" fill="#fffbec" />
      </g>
      <g class="wave">
        <path class="twig" d="M54 115Q38 110 22 92m16 16-11 1" stroke-width="5.7" />
        <path d="M15 97Q3 89 6 78C8 70 17 71 23 81Q27 73 31 78Q35 84 27 94Z" fill="#d63440" />
        <path d="M10 83q-1-3 2-5" stroke="#ff9890" stroke-width="2.1" />
        <path d="M13 97q1-4 15-10 4-1 6 7l-17 10Z" fill="#fffbec" />
      </g>

      <!-- Packed snow, a blue crescent of shade and two pieces of coal. -->
      <path d="M41 113C50 95 65 90 87 91C113 92 131 123 117 145C108 160 52 161 41 147Q31 134 41 113Z" fill="white" />
      <path d="M49 105Q34 145 80 149Q107 151 119 134Q116 156 76 154C42 154 29 138 49 105Z" fill="#bcdfeb" stroke="none" />
      <path d="M70 108q13 14 38 1l-3-5H70Z" fill="#bcdfeb" stroke="none" />
      <path d="M51 137l-4 2m8 2-4 3m9 0-3 2m51-6 3-3" stroke-width="1.6" stroke="#42859c" />
      <g fill="#192a26" stroke="none">
        <path d="M85 119q6-2 6 5-1 5-6 4-7-3 0-9Z" />
        <path d="M84 136q5-1 5 4-1 6-7 4-6-6 2-8Z" />
      </g>

      <g class="head">
        <path d="M40 73C40 52 58 40 81 40C100 40 116 55 115 74Q114 101 78 101C56 101 40 91 40 73Z" fill="white" />
        <path d="M56 50Q34 96 95 94C59 108 21 73 56 50Z" fill="#bcdfeb" stroke="none" />
        <g fill="#fc9885" stroke="none">
          <ellipse cx="59" cy="82" rx="6" ry="4" />
          <ellipse cx="104" cy="81" rx="5" ry="3.6" />
        </g>
        <g class="eyes" fill="#192a26" stroke="none">
          <ellipse cx="69" cy="69" rx="4.4" ry="5.6" />
          <ellipse cx="98" cy="66" rx="4.2" ry="5.5" />
          <circle cx="70" cy="67" r="1.4" fill="white" />
          <circle cx="99" cy="64" r="1.4" fill="white" />
        </g>
        <path d="M73 84q10 10 21-1" />
        <path d="M82 81q-4-5 0-10 3-2 22 5-11 5-22 5Z" stroke-width="2.5" fill="#ff8c2c" />
        <path d="M87 72v3m5 2v2" stroke-width="1.5" />

        <!-- A slightly crooked hand-knit cap. -->
        <g transform="rotate(-7 77 53)">
          <path d="M43 48C39 31 50 17 63 15Q99 10 109 46Z" fill="#127058" />
          <path d="M48 30q23-7 50-1m-53 8q26-8 58-1" stroke="#ffc459" stroke-width="3" />
          <path d="M47 41q1-11 9-18m-2 17 4-12" stroke="#192a26" stroke-width="1.7" />
          <path d="M41 43Q70 34 107 41Q114 42 114 52Q114 57 108 57Q65 52 43 61Q37 62 36 55Q34 46 41 43Z" fill="#127058" />
          <path d="M42 49l1 6m8-9 1 7m8-8 1 6m8-7 1 7m8-7v6m9-6v6m9-5v6m10-5-1 6" stroke="#82c9a7" stroke-width="2.4" />
        </g>
        <g class="pompom">
          <path d="M44 11Q46 3 54 6Q62 0 67 9Q74 13 68 20Q70 28 61 27Q55 33 50 27Q41 28 43 20Q37 15 44 11Z" fill="#fffdf3" />
          <path d="M46 17q-1 5 6 5 2 6 9 1" stroke="#9fcad6" stroke-width="2.7" />
        </g>
      </g>

      <path d="M44 88Q66 103 106 90Q114 86 115 98Q117 106 98 109Q72 116 46 106Q38 104 39 94Q40 89 44 88Z" fill="#d63440" />
      <path d="M81 98q-1 4 1 11m6-12q-1 6 1 10" stroke="#ffc459" stroke-width="3" />
      <path d="M99 97q6-1 9-3" stroke="#ff9890" stroke-width="2.4" />
      <g class="fringe">
        <path d="M63 98C57 92 51 95 48 104Q45 116 31 118L38 134Q63 129 63 98Z" fill="#d63440" />
        <path d="M37 118l6 12m-1-14 6 11" stroke="#ffc459" stroke-width="2.8" />
        <path d="M31 121l-4 2m6 3-4 3m7 1-4 4" stroke-width="2.8" />
      </g>
      <use :href="'#' + id + '-ball'" x="27" y="145" />
      <use :href="'#' + id + '-ball'" transform="translate(44 151) scale(.77)" />
      <path d="M122 152l5-3m0 5 5-2m-118-2-6 2" stroke-width="2" stroke="#5795a8" />

      <g v-if="playing" class="action">
        <g class="flight">
          <g class="arc"><use :href="'#' + id + '-ball'" x="146" y="70" /></g>
        </g>
        <g transform="translate(394 149)">
          <g class="splash">
            <path d="M-28 3Q-31-5-18-7Q-26-22-8-14Q-1-33 9-15Q27-25 21-9Q37-5 28 3Q4 8-28 3Z" fill="white" stroke-width="2.5" />
            <path d="M-18-2Q-2 6 20-2" stroke="#bcdfeb" stroke-width="4.5" />
            <g stroke-width="2.4" fill="white">
              <circle cx="-30" cy="-17" r="4" />
              <circle cx="29" cy="-24" r="3" />
              <circle cx="42" cy="-8" r="5" />
            </g>
            <use :href="'#' + id + '-star'" x="-12" y="-36" />
            <use :href="'#' + id + '-star'" x="13" y="-32" />
          </g>
        </g>
      </g>
    </svg>
  </button>
</template>

<style scoped>
.snow-buddy {
  display: block;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 35%;
  background: transparent;
  cursor: pointer;
  overflow: visible;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.dark .twig { stroke: #c69567; }
.spark, .eyes { transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: reduce) {
  .action { display: none; }
  .playing .spark { transform: scale(1.65); }
  .playing .eyes { transform: scaleY(.25); }
}
@media (prefers-reduced-motion: no-preference) {
  .spark { animation: twinkle 3.8s ease-in-out infinite; }
  .small { animation-delay: -1.8s; }
  .eyes { animation: blink 5.4s infinite; }
  .pompom { transform-origin: 62px 23px; animation: sway 4s ease-in-out infinite; }
  .wave, .fringe { transition: transform .45s cubic-bezier(.2,.8,.25,1.4); }
  .wave { transform-origin: 51px 114px; }
  .fringe { transform-origin: 59px 99px; }
  .snow-buddy:is(:hover, :focus-visible) .wave { transform: rotate(19deg); }
  .snow-buddy:is(:hover, :focus-visible) .fringe { transform: rotate(13deg); }

  /* The mitten passes its resting pose at release, 300 ms into the throw. */
  .playing .throw-arm { transform-origin: 105px 116px; animation: throw .6s ease-in-out; }
  .playing .head { transform-origin: 79px 96px; animation: follow .7s ease-in-out; }
  .playing .held { transform-origin: 146px 70px; animation: refill 1.4s linear; }
  .flight { animation: across .78s .3s linear both; }
  .arc { animation: gravity .78s .3s both; }
  .splash { animation: puff .36s 1.08s ease-out both; }
}
@keyframes blink { 0%, 62%, 66%, 100% { transform: scaleY(1); } 64% { transform: scaleY(.08); } }
@keyframes sway { 50% { transform: rotate(-8deg); } }
@keyframes twinkle { 50% { transform: rotate(14deg) scale(.72); opacity: .58; } }
@keyframes throw {
  31% { transform: rotate(-24deg); animation-timing-function: ease-in; }
  50% { transform: rotate(0); animation-timing-function: ease-out; }
  65% { transform: rotate(18deg); }
}
@keyframes follow { 26% { transform: rotate(-4deg); } 53% { transform: rotate(6deg); } }
@keyframes refill {
  0%, 21.4%, 100% { transform: scale(1); }
  21.5%, 79% { transform: scale(0); }
  93% { transform: scale(1.1); }
}
@keyframes across {
  0%, 100% { opacity: 0; }
  .1%, 99% { opacity: 1; }
  to { transform: translateX(248px); }
}
/* Horizontal speed stays constant. Two quadratic curves give a continuous vertical velocity. */
@keyframes gravity {
  from { transform: translateY(0); animation-timing-function: cubic-bezier(.333,.667,.667,1); }
  42% { transform: translateY(-79px); animation-timing-function: cubic-bezier(.333,0,.667,.333); }
  to { transform: translateY(79px); }
}
@keyframes puff {
  0% { transform: scale(.3); opacity: 0; }
  18% { opacity: 1; }
  56% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.18) translateY(-8px); opacity: 0; }
}
</style>
