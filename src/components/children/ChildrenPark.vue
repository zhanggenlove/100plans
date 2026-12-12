<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const gondolas = ['#f8584b', '#ffcf47', '#49cbb7', '#ff8a62', '#7ca9ef', '#ffcb4e', '#fa697c', '#67ceb1']
</script>

<template>
  <div class="park" aria-hidden="true">
    <svg class="horizon" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <defs>
        <g :id="id + '-tree'">
          <path fill="var(--leaf)" d="M-8-13q-14-2-11-17 0-7 6-10-1-16 11-19 13-2 17 16 14 8 6 22-6 12-29 8Z" />
          <path d="M-1-32 0 0m0-21-9-8m8 18 9-11" stroke="var(--bark)" stroke-width="4" stroke-linecap="round" fill="none" />
        </g>
        <g :id="id + '-flower'">
          <path d="M0 0v13M-5 6l5 4 6-4" fill="none" stroke="var(--bark)" stroke-width="2" stroke-linecap="round" />
          <path d="M-3-3C-3-9 5-8 4-3 10-3 9 4 4 3 5 9-4 9-3 3-9 5-11-4-3-3Z" />
          <circle r="3.1" fill="#ffb520" />
        </g>
        <g :id="id + '-car'" stroke="#263657" stroke-linejoin="round" stroke-width="2">
          <path d="M0 0v4m-7 0v9H7V4" fill="#fff9df" />
          <path d="M-10 12h20l-2 6q-8 4-16 0Zm1-7Q0-4 9 5Z" />
          <path d="M0 7v4" />
        </g>
        <path :id="id + '-fence'" d="M0 0h84M0 8h84M7-7v26M20-7v26M33-7v26M46-7v26M59-7v26M72-7v26"
          fill="none" stroke="#fff6d0" stroke-width="4" stroke-linecap="round" />
      </defs>
      <!-- Billowing layers stay below the page copy. -->
      <path fill="var(--shade)" d="M0 113q50-80 117-19 36-29 75 13 18-7 44 7 33-32 70 6 32-16 50 12 56-6 64 9 84-14 168-7t165-7 130 9 183 3q41-20 62-11 36-39 63-18 28-38 74-12 24-26 66-13 54-76 109 5v110H0Z" />
      <path fill="var(--cream)" d="M0 116q20-31 63-22 32-33 74-7 27-4 41 29 31-13 59 17 46-29 80 2 17-8 36 6 26-13 58-4 51-8 92 11 46-29 83-14 40-29 82-2 23-9 55 7 36-20 66-11 44-21 79 7 27-9 60 0 42-18 70 2 49-34 91-13 39-24 83-5 21-23 48-11 18-26 49-32 36-6 58 14 26-32 64-18 14-11 49-5v133H0Z" />
      <path fill="var(--far)" d="M0 131Q91 96 258 141q88-28 204 1 81 23 205 6 132-23 225 2 147 20 286-20 175-43 262-21v91H0Z" />
    </svg>

    <svg class="side circus" viewBox="0 0 400 200" stroke-linecap="round" stroke-linejoin="round">
      <use :href="'#' + id + '-tree'" transform="translate(131 146) scale(.77)" />
      <use :href="'#' + id + '-tree'" transform="translate(151 139) scale(.48)" />
      <use :href="'#' + id + '-tree'" transform="translate(272 150) scale(.36)" />
      <g stroke="#253452" stroke-width="2.4" transform="translate(6 0)">
        <path d="M51 51V15" />
        <path class="flag" d="M51 16q12-7 26-2l-8 6 9 5q-11-3-27 5Z" fill="#ffce4b" />
        <circle cx="51" cy="13" r="3" fill="#ffe68c" />
        <path d="M5 85h93l4 58H0Z" fill="#fff7d7" />
        <path d="m5 91-4 51h14l4-52m15 1-6 51h46l-6-52m14 1 5 51h14l-4-51" fill="#f8594e" stroke="none" />
        <path d="M35 143q14-13 16-49 1 30 18 49Z" fill="#39466f" />
        <path d="M38 130h6m15 0h7" stroke-width="5" stroke="#ffcd48" />
        <!-- Each stripe tapers towards the gold star on the centre pole. -->
        <path d="M-5 86Q35 70 51 37q15 33 56 49Z" fill="#fff9da" />
        <path d="M-3 85Q33 70 51 38 39 71 17 85Zm39 0q11-14 15-47 4 28 15 47Zm49 0Q62 68 51 38q17 32 54 47Z" fill="#f75045" stroke="none" />
        <path v-for="n in 6" :key="n" :fill="n % 2 ? '#ff6557' : '#fff8db'" :transform="'translate(' + (n * 18 - 21) + ' 86)'"
          d="M0 0h18v6q-8 14-18 0Z" stroke-width="2" />
        <path d="m51 35 4 9 10 2-8 7 2 10-8-5-9 5 2-10-7-7 10-2Z" fill="#ffce38" />
        <path d="m10 106-3 32m85-31 3 30" stroke="#ffb295" stroke-width="2" />
      </g>
      <path fill="var(--green)" d="M0 124q13-14 26 0 3-7 11-3 7 1 6 13l61 3q14-23 33-7 17-5 26 11 34-9 60 6 36-16 45 4l132 24H0Z" />
      <use :href="'#' + id + '-fence'" transform="translate(174 136) rotate(6) scale(.84)" />
      <use :href="'#' + id + '-flower'" fill="#fffdf3" x="114" y="124" />
      <use :href="'#' + id + '-flower'" fill="#fc7375" x="131" y="129" />
    </svg>

    <svg class="side wheel" viewBox="0 0 400 200" stroke-linecap="round" stroke-linejoin="round">
      <g fill="none" stroke="var(--ride)">
        <path d="M72 152C132 155 160 104 194 118s47 12 75-3" stroke-width="3.5" />
        <path d="M114 144v10m19-21v19m19-29v29m19-36v34m22-32v32m22-26v21m22-20v17m19-22v18" stroke-width="2.4" />
      </g>
      <g stroke="#375b7e" stroke-width="1.7" transform="translate(153 121) rotate(-22)">
        <path d="M-8-8h16l-2 8H-6Z" fill="#ffca41" />
        <path d="M-25-8h15l-1 8h-12Z" fill="#ff7867" />
      </g>
      <g transform="translate(331 69)">
        <path d="M-32 78 0 0l30 78" fill="none" stroke="#273959" stroke-width="10" />
        <path d="M-32 78 0 0l30 78" fill="none" stroke="#ffc95a" stroke-width="5" />
        <g class="spin">
          <circle r="43" stroke="var(--ride)" stroke-width="4" fill="none" />
          <circle r="38" stroke="#ffb63c" stroke-width="2" fill="none" />
          <path d="M-51 0H51M0-51V51M-36-36l72 72m-72 0 72-72" stroke="var(--ride)" stroke-width="2.5" />
          <circle r="43" stroke="#fff8de" stroke-dasharray=".7 8.3" stroke-width="2.7" fill="none" />
          <!-- Opposite rotation keeps the cabins level throughout the ride. -->
          <g v-for="(color, i) in gondolas" :key="i" :transform="'translate(' + 51 * Math.sin(i * Math.PI / 4) + ' ' + 51 * Math.cos(i * Math.PI / 4) + ')'">
            <use class="cabin" :href="'#' + id + '-car'" :fill="color" />
          </g>
        </g>
        <circle r="11" fill="#fa6057" stroke="#253452" stroke-width="2.3" />
        <path d="m0-8 2.5 5 6 1-5 4 1 6L0 5l-5 3 1-6-5-4 6-1Z" fill="#ffe26f" />
      </g>
      <use :href="'#' + id + '-tree'" transform="translate(257 140) scale(.76)" />
      <use :href="'#' + id + '-tree'" transform="translate(233 148) scale(.52)" />
      <use :href="'#' + id + '-tree'" transform="translate(403 148) scale(.96)" />
      <path fill="var(--green)" d="M0 180q116-34 162-32 11-22 32-9l30-1q20-19 28-6 19-14 26 0l70 5q11-18 29-12 9-10 23-11v66Z" />
      <use :href="'#' + id + '-flower'" x="373" y="129" fill="#fffdf6" />
      <use :href="'#' + id + '-flower'" x="211" y="136" fill="#ff7170" />
    </svg>

    <svg class="horizon" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <path fill="var(--lawn)" d="M0 135q124-5 292 17c133 20 230-9 338-6s233 20 375 9c92-11 282-4 435-25v70H0Z" />
      <path fill="var(--paper)" d="M0 165q85 8 171-1c222-22 322 32 562 4 139-16 231-3 352 1q227 9 355-15v46H0Z" />
      <path d="M71 152h16m9 0h3m166 8h7m136 2h10m188-6h18m49 1h4m191 0h9m138 3h20m11 0h4m202-6h20m97-4h8" stroke="var(--cream)" opacity=".87" stroke-width="3" stroke-linecap="round" />
    </svg>
  </div>
</template>

<style scoped>
.park {
  --shade: #d5edf6;
  --cream: #fffdf6;
  --far: #abe5d2;
  --leaf: #57be94;
  --bark: #2a8375;
  --green: #69cdb2;
  --lawn: #91ddbb;
  --ride: #527493;
  position: absolute;
  inset: auto 0 -1px;
  overflow: hidden;
  pointer-events: none;
  height: clamp(127px, 13vw, 200px);
}
.dark .park {
  --shade: #475f9c;
  --cream: #6379b6;
  --far: #357489;
  --leaf: #2e9b8e;
  --bark: #153e5d;
  --green: #255a78;
  --lawn: #214867;
  --ride: #aacaf6;
}
svg { position: absolute; bottom: 0; height: 100%; }
.horizon { width: 100%; }
.side { width: auto; max-width: none; }
.circus { left: 0; }
.wheel { right: 0; }
@media (min-width: 701px) and (max-width: 1120px) {
  .park { height: 132px; }
}
@media (max-width: 700px) {
  .park { height: clamp(73px, 20vw, 118px); }
}
@media (prefers-reduced-motion: no-preference) {
  .spin, .cabin { animation: turn 36s linear infinite; }
  .cabin { animation-direction: reverse; }
  .flag { transform-origin: 51px 24px; animation: flutter 2.3s ease-in-out infinite alternate; }
}
@keyframes turn { to { transform: rotate(360deg); } }
@keyframes flutter { to { transform: skewY(11deg) scaleX(.88); } }
</style>
