<script setup lang="ts">
import { onScopeDispose, ref, useId } from 'vue'
import ValentineParis from './ValentineParis.vue'

const id = useId()
const delivering = ref(false)
let timer: number
function deliver() {
  if (delivering.value) return
  delivering.value = true
  timer = window.setTimeout(() => { delivering.value = false }, 3600)
}
onScopeDispose(() => window.clearTimeout(timer))
</script>

<template>
  <div class="farewell">
    <ValentineParis />
    <p>{{ $t('valentine.wish') }}</p>
    <button type="button" class="postbox" :class="{ delivering }" @click="deliver"
      :aria-label="$t('valentine.postbox')" :title="$t('valentine.postbox')">
      <svg viewBox="0 0 300 200" stroke="#472838" stroke-width="3.4" stroke-linecap="round"
        stroke-linejoin="round" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient :id="id + '-red'">
            <stop stop-color="#dc3853" />
            <stop offset=".3" stop-color="#f85864" />
            <stop offset=".68" stop-color="#ed425c" />
            <stop offset="1" stop-color="#b62243" />
          </linearGradient>
          <path :id="id + '-heart'" d="M0 12C-29-4-9-19 0-7 9-21 29-4 0 12Z" fill="#ff6277" stroke-width="2.4" />
          <g :id="id + '-rose'">
            <path fill="#da3350" d="M-9-2q-4-7 4-8 6-6 10 0 9-1 8 9 4 8-6 11-4 6-13 0-10-1-7-9Z" />
            <path stroke="#ff9893" stroke-width="2.8" d="M-4-6c10-5 14 7 4 7q-5-1 0-4M-8-1q3 10 12 7" />
          </g>
          <path :id="id + '-shine'" fill="#ffcd68" stroke-width="2" d="M0-10Q2-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" />
        </defs>
        <ellipse cx="148" cy="188" rx="138" ry="8" fill="#763547" stroke="none" opacity=".14" />

        <!-- A fluted letter box with gold trim and a tiny brass plaque. -->
        <g class="box">
          <path d="M213 130h39l6 41h-51Z" fill="#a62342" />
          <path d="M220 143v19m12-19v19m12-19v19" stroke="#ef605d" stroke-width="4" />
          <path d="M206 170h53l8 13h-70Z" fill="#ec4760" />
          <path d="M202 180h60q7 0 6 7h-74q0-7 8-7Z" fill="#99405a" />
          <path d="M212 28h42q18 0 18 22v72q1 16-13 16h-52q-15 0-15-16V50q0-22 20-22Z" :fill="'url(#' + id + '-red)'" />
          <path fill="#ffcb76" d="M193 123q36 4 78 0v7q-37 4-78 0Z" stroke-width="2.4" />
          <path d="M200 50v66m63-67v65" stroke="#af2443" stroke-width="2.2" />
          <path d="M204 55v57m60 3v-13" stroke="#ff9990" stroke-width="2" />
          <path d="M228 21v-8h8v8" fill="#ed405d" />
          <circle cx="232" cy="11" r="5.7" fill="#ffcf74" />
          <path d="M189 41q8-22 43-22t43 22Z" :fill="'url(#' + id + '-red)'" />
          <path d="M203 34q6-6 21-8m6 0h2" stroke="#ffa69d" stroke-width="3" />
          <rect x="186" y="39" width="92" height="8" rx="4" fill="#ffcf7c" />
          <rect x="208" y="58" width="50" height="11" rx="4" fill="#5b2133" />
          <path d="m205 61 4-7q23-5 48 0l4 7Z" fill="#c52848" />
          <path d="M210 58h46" stroke="#ff817c" stroke-width="2.2" />
          <rect x="214" y="81" width="37" height="26" rx="3" fill="#ffe197" stroke-width="2.6" />
          <path d="m215 83 17 14 17-14m-33 21 10-10m14 0 10 10" stroke-width="2.1" />
          <path d="M228 114h8" stroke="#ffd280" />
        </g>
        <g fill="#51ad99">
          <path d="M210 185q-6-19-24-23 0 11 9 19-8-6-23 2 12 8 38 2Z" />
          <path d="M253 184q12-23 29-24 0 13-12 20 8-3 21 3-21 9-38 1Z" />
        </g>
        <use :href="'#' + id + '-rose'" x="193" y="179" />
        <use :href="'#' + id + '-rose'" x="260" y="174" />
        <use :href="'#' + id + '-rose'" transform="translate(274 183) scale(.68)" />

        <!-- The kitten watches the slot, then hugs the envelope. -->
        <g class="tail">
          <path d="M78 176c-33 15-79-9-66-34 8-11 18-4 16 8q-3 20 52 13Z" fill="#fffef6" />
          <path d="M14 157q10 16 35 16m6-1h4" stroke="#e5d6c8" stroke-width="4" />
        </g>
        <path d="M72 111q-27 20-17 61c-17 15-2 22 22 15h56q34 6 26-10l-6-6q7-37-13-59Z" fill="#fffdf3" />
        <path d="M54 180q9-9 20 1m-10 6v-4m9 4v-3m63-3q8-9 18-4m-14 11v-5m8 5v-5" stroke-width="2.5" />
        <path d="M75 120q-5 23-24 21l7-10-9-4q8-8 26-7Z" fill="#ed3e60" />
        <path d="M60 111q16 32 87 10l-2-16Z" fill="#ed3e60" />
        <path d="m59 124 6 6m12-9-2 4m10-3-2 5" stroke="#ffcb78" stroke-width="3" />
        <g class="head">
          <path d="M46 77q-4-17 2-47 1-8 7-4l28 16q20-6 48 1l20-18q8-7 11 3l6 42q7 21-13 36c-28 19-91 17-108-9q-7-10-1-20Z" fill="#fffef4" />
          <path d="m51 60 3-25 20 14Zm89-12 16-16 4 26Z" stroke="none" fill="#ffb1a7" />
          <path d="M49 90q21 27 71 21 32-3 45-23-5 29-64 29-43-1-52-27Z" stroke="none" fill="#eedecb" />
          <g class="eyes" fill="#412336" stroke="none">
            <ellipse cx="85" cy="79" rx="6.5" ry="8.5" />
            <ellipse cx="140" cy="75" rx="6.5" ry="8.5" />
            <path d="M87 75v1m55-5v1" stroke="#fff" stroke-width="4.5" />
          </g>
          <path v-if="delivering" class="smile" d="M77 82q6-14 16-3m38-4q10-12 17-1" stroke-width="4.5" />
          <path d="m71 92 12-1m57-4 10-1" stroke="#ff9b9f" stroke-width="9" />
          <path d="m107 85 5 4 5-5Zm-6 7q6 6 11-3 6 8 11 1M58 80l-22-4m22 11-24 4m122-17 21-7m-20 15 22 1" stroke-width="2.8" />
          <!-- The curved band tucks the beret in between the ears. -->
          <g transform="rotate(-11 99 39)">
            <path d="M87 19q-1-8-7-10 7-8 14 8Z" fill="#489789" />
            <path d="M61 45C13 22 82 7 113 16c20 4 43 21 15 28q-32-3-67 1Z" fill="#78c8b0" />
            <path d="M60 41q38-9 69-4v9q-41-3-68 5Z" fill="#3c998d" />
            <path d="M59 30q7-6 19-8m6-1h4" stroke="#ccf1d6" stroke-width="3.6" />
            <use :href="'#' + id + '-rose'" transform="translate(65 44) scale(.78)" />
          </g>
        </g>

        <g v-if="delivering" class="letter">
          <g transform="translate(107 148) rotate(-6)">
            <rect width="78" height="47" x="-39" y="-23" rx="4" fill="#fff3d5" />
            <path d="m-37 20 29-25h16l29 25" stroke-width="2.4" />
            <path d="M-37-21Q-9 6 0 8q13-4 37-29" fill="#fffdf3" />
            <use :href="'#' + id + '-heart'" transform="scale(.78)" />
          </g>
        </g>
        <path d="M61 140c0-10 9-11 15-6q15 12 4 22-13 9-21-5m90-14c-4-10-12-8-16-3-14 18 10 27 19 13" fill="#fffdf4" />
        <path d="m79 145 4-2m-4 8 4-2m50-7 5 1m-4 4 4 1" stroke-width="2" />
        <use :href="'#' + id + '-shine'" x="25" y="55" />
        <use :href="'#' + id + '-shine'" x="177" y="125" />
        <path d="M17 107h10m-5-5v10m257-43h10m-5-5v10" stroke="#f3a83d" />
        <g v-if="delivering" class="hearts">
          <g transform="translate(33 7) rotate(-19)"><use :href="'#' + id + '-heart'" /></g>
          <g transform="translate(182 16) rotate(19)"><use :href="'#' + id + '-heart'" /></g>
          <g transform="translate(6 31) scale(.7)"><use :href="'#' + id + '-heart'" /></g>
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
  gap: 2rem;
  padding: clamp(32px, 4.5vw, 66px) 0 clamp(50px, 5.6vw, 90px);
  background: linear-gradient(var(--paper), var(--sky) 50%, var(--horizon) 86%);
}
p {
  position: relative;
  font: italic 510 clamp(1.55rem, 2.7vw, 2.4rem)/1.3 var(--serif);
  text-align: center;
  text-wrap: balance;
  max-width: 90%;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.05rem, 2.05vw, 1.875rem); font-weight: 600; }
.postbox {
  position: relative;
  width: clamp(175px, 17vw, 247px);
  border-radius: 32px;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.postbox:is(:hover, :focus-visible) .box { filter: drop-shadow(0 0 9px #ff828958); }
.delivering .eyes { opacity: 0; }
@media (max-width: 700px) {
  .postbox { width: clamp(148px, 39vw, 184px); }
  .farewell { gap: 1.65rem; padding-bottom: 44px; }
}
@media (prefers-reduced-motion: no-preference) {
  .eyes { transform-origin: 113px 77px; animation: blink 4.5s infinite; }
  .tail { transform-origin: 72px 170px; animation: sway 2.6s ease-in-out infinite alternate; }
  .delivering .box { transform-origin: 232px 186px; animation: ring .55s ease-in-out; }
  .delivering .head { transform-origin: 105px 113px; animation: nuzzle 3.6s ease-in-out; }
  .delivering .eyes { animation: watch 1.15s step-end; }
  .smile { animation: watch 1.15s step-start; }
  .delivering .tail { animation-duration: .48s; }
  .letter { transform-origin: 107px 148px; animation: arrive 3.6s var(--ease) both; }
  .hearts use { animation: affection 1.95s 1.25s ease-out both; }
  .hearts g:nth-child(2) use { animation-delay: 1.42s; }
  .hearts g:nth-child(3) use { animation-delay: 1.58s; }
}
@keyframes blink { 60%, 66% { transform: scaleY(1); } 63% { transform: scaleY(.04); } }
@keyframes watch { from { opacity: 1; } to { opacity: 0; } }
@keyframes sway { to { transform: rotate(13deg); } }
@keyframes ring { 22%, 65% { transform: rotate(-2.5deg); } 45%, 80% { transform: rotate(2deg); } }
@keyframes nuzzle {
  12%, 28% { transform: rotate(6deg); }
  45%, 79% { transform: translateY(8px) rotate(-7deg); }
}
@keyframes arrive {
  0%, 7% { transform: translate(125px, -85px) scale(.38,.05); opacity: 0; }
  13% { opacity: 1; }
  22% { transform: translate(98px, -126px) rotate(18deg) scale(.72); animation-timing-function: ease-in; }
  30% { transform: translate(77px, -49px) rotate(-12deg) scale(.95); }
  39% { transform: translate(0, 2px) rotate(-4deg); }
  48%, 88% { transform: translateY(-3px); opacity: 1; }
  100% { transform: translateY(8px) scale(.75); opacity: 0; }
}
@keyframes affection {
  0% { transform: translateY(13px) scale(.15); opacity: 0; }
  28% { transform: scale(1.15); opacity: 1; }
  75% { opacity: 1; }
  100% { transform: translateY(-18px) scale(.78); opacity: 0; }
}
</style>
