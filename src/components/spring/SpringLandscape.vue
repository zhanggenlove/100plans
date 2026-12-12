<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <div class="landscape" aria-hidden="true">
    <svg class="valley" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <defs>
        <g :id="id + '-cloud'" stroke-linecap="round" stroke-width="2.3" fill="none" stroke="var(--silk)">
          <path d="M-4 9h52c11 0 10-13 1-12-7 0-6 8-1 7m-11 1H13C-4 5 2-14 14-9c8 4 0 11-3 6" />
          <path d="M18-6c0-17 26-20 27 1M22 0c-11-11 14-22 15-8 0 10-14 6-8 0m28 11h42M86 9h-9m-8 0H58" />
        </g>
        <g :id="id + '-lantern'">
          <path stroke="var(--gold)" stroke-width="1.8" d="M0 0V28" />
          <path fill="var(--gold)" d="M-4 6h8v3h-8Zm0 14h8v3h-8Zm2 6h4l1 7h-6Z" />
          <path d="M0 7c11 0 11 14 0 14S-11 7 0 7Z" fill="#f23824" stroke="var(--gold)" stroke-width="1.5" />
          <path stroke="#ffbe62" stroke-width="1.3" fill="none" d="M-2 8q-5 6 0 12M2 8q5 6 0 12" />
        </g>
        <g :id="id + '-eaves'" stroke-linejoin="round">
          <path d="M-55-10Q-36-1-19-26h38Q34-1 55-10l-9 11-10 5h-72l-10-5Z" fill="var(--tile)" />
          <path d="m-25-29 6 3h38l6-3M-55-10l8 7Q0 7 47-3l8-7M-36 5h72" stroke="var(--gold)" stroke-width="2.4" fill="none" />
          <path d="M-13-22q-4 9-13 15m19-15-6 16M0-22v17m7-17 6 16m0-16q4 9 13 15" fill="none" stroke="var(--gold)" stroke-width="1.8" opacity=".57" />
        </g>
        <g :id="id + '-storey'">
          <path fill="var(--wall)" d="M-34 4h68v40h-68Z" />
          <path fill="var(--gold)" d="M-26 11h12v20h-12Zm18 0H8v20H-8Zm22 0h12v20H14Z" />
          <path d="M-20 10v22M20 10v22M0 10v22m-28-15h56m-56 8h56" stroke="var(--wall)" stroke-width="1.9" />
          <path d="M-37 8h74m-75 27h76" fill="none" stroke="var(--gold)" stroke-width="2" />
        </g>
        <g :id="id + '-hall'">
          <use :href="'#' + id + '-storey'" />
          <use :href="'#' + id + '-eaves'" transform="scale(1 .76)" />
        </g>
        <g :id="id + '-pine'" fill="var(--tile)">
          <path d="M-8 0Q6-15-6-31l5-1 5 4 7-17 4-2-9 22Q12-11 0 0M4-19l16-4 11-9h3L23-20 5-15" />
          <path d="M-34-31q2-9 12-8 5-7 16-5 7 2 8 6 8-1 10 6-21-4-46 1m22-15q-1-8 8-9 4-7 12-5 5-9 18-2 10-1 10 7 6 0 8 5-21-3-56 4m27 17q4-6 12-6 4-8 16-3 8-2 12 6-13-1-40 3" />
        </g>
      </defs>
      <path fill="var(--ridge)" opacity=".55" d="M0 73q124-25 167 13c16 10 25 1 45 9l59 17q16-1 34-10l41 20q15 4 35-3l26 6c54 14 69-25 96-16l26-8q13-5 34 9l20 7 15-2 66 23q99 20 176-18l29-8 14 2c12 3 13-16 37-12l73 21 28-3 51-22 22 4 47-20q18-8 40 2l40 13 18-6 38 8 83-22 80 7v131H0Z" />
      <path fill="var(--ridge)" d="M0 95q134-8 205 22l40-7 33 14 23-1q56 25 146 9l29-7 23 6q73 22 128-5c9-6 17-5 36-8 17 2 24 1 35-6 28-10 62 24 100 22 46 4 63 17 142 2l66-15c47 0 64-24 111-14 27 8 42 9 58 6 33 6 55-27 123-21l142 16v92H0Z" />
      <path fill="var(--hill)" d="M0 71c105 51 145 9 218 57q17-4 41 9c44 21 126-6 188 9l61-7c70 12 80 20 130 17q29-4 47-1c70 5 80-17 130-14 71 6 72-20 115-7l38 10 116-18q35-1 77 8c60-3 102-42 160-30l119-24v120H0Z" />
    </svg>

    <!-- Near pavilions sit on either edge, keeping the middle low and open. -->
    <svg class="village west" viewBox="0 0 400 200">
      <g transform="translate(111 99) scale(.74)"><use class="cloud" :href="'#' + id + '-cloud'" /></g>
      <path fill="var(--hill)" d="M44 145q53-38 88-22 42-22 90 23l103 24H0Z" />
      <use :href="'#' + id + '-pine'" transform="translate(210 151) scale(.5)" />
      <use :href="'#' + id + '-hall'" transform="translate(128 128) scale(.53)" />
      <use :href="'#' + id + '-hall'" transform="translate(161 134) scale(.4)" />
      <path d="M-10 123h118v15H-10Zm10 15h178v17H0Z" fill="var(--wall)" />
      <path d="M41 8v21m-6-4h12" stroke="var(--tile)" stroke-width="3" />
      <circle cx="41" cy="9" r="4" fill="var(--gold)" />
      <use :href="'#' + id + '-hall'" transform="translate(41 39) scale(.73 .9)" />
      <use :href="'#' + id + '-hall'" transform="translate(41 77)" />
      <use :href="'#' + id + '-hall'" transform="translate(41 117) scale(1.26 .87)" />
      <use :href="'#' + id + '-lantern'" transform="translate(8 40) scale(.75)" />
      <use :href="'#' + id + '-lantern'" transform="translate(74 40) scale(.75)" />
      <use :href="'#' + id + '-lantern'" transform="translate(86 78) scale(.86)" />
      <use :href="'#' + id + '-lantern'" transform="translate(98 118)" />
      <path fill="var(--tile)" d="M0 139h68l56 5 70 3 18-5 16 3 16-1c65 4 65 17 156 31H0Z" />
      <path d="M0 139h74l32 5 62 1" stroke="var(--gold)" stroke-width="2" fill="none" />
      <use :href="'#' + id + '-cloud'" transform="translate(262 141) scale(.58)" />
    </svg>

    <!-- Tapered timber pagoda and its little hillside garden. -->
    <svg class="village east" viewBox="0 0 400 200">
      <g transform="translate(319 80) scale(-.64 .64)"><use class="cloud" :href="'#' + id + '-cloud'" /></g>
      <path d="M355 4v30" stroke="var(--tile)" stroke-width="2.7" />
      <path d="M350 21h10m-9-6h8m-6-6h4" stroke="var(--gold)" stroke-width="3" stroke-linecap="round" />
      <g v-for="n in 5" :key="n" :transform="'translate(355 ' + (18 + n * 20) + ') scale(' + (.36 + n * .096) + ' .61)'">
        <use :href="'#' + id + '-storey'" />
        <use :href="'#' + id + '-eaves'" :transform="n === 1 ? 'scale(1 .92)' : 'scale(1 .46)'" />
      </g>
      <use :href="'#' + id + '-pine'" transform="translate(271 143) scale(-.75 .75)" />
      <use :href="'#' + id + '-lantern'" transform="translate(317 119) scale(.72)" />
      <use :href="'#' + id + '-lantern'" transform="translate(393 119) scale(.72)" />
      <use :href="'#' + id + '-hall'" transform="translate(201 135) scale(.43)" />
      <use :href="'#' + id + '-hall'" transform="translate(165 144) scale(.36)" />
      <path fill="var(--tile)" d="M0 181q74-30 119-25l125-16 32-1 30-5h94v58H0Z" />
      <path d="M235 142q47-4 61-9h110m-106-4h105" stroke="var(--gold)" stroke-linecap="round" stroke-width="2" fill="none" />
      <use :href="'#' + id + '-cloud'" transform="translate(124 131) scale(-.63 .63)" />
    </svg>

    <svg class="mist" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <path fill="var(--silk)" opacity=".68" d="M0 155c61-20 108 4 207 1q54-6 87 4 40 9 112-7c92-14 173 16 302-4s178 14 270 9 125-11 215-7 170-16 247-3v52H0Z" />
      <path fill="var(--paper)" d="M0 148q106 38 247 14c140-9 224 19 370-2s228 26 410 1q100-15 223 0 85 10 190-10v49H0Z" />
      <path fill="none" stroke="var(--gold)" stroke-width="1.8" stroke-linecap="round" opacity=".8" d="M94 171q38 5 97-1m9-1 24-2M553 174q19-4 63-4m463 2q37-5 112-2m12 0 9 1" />
    </svg>
  </div>
</template>

<style scoped>
.landscape {
  --ridge: #f3c8a4;
  --hill: #e79c78;
  --tile: #962929;
  --wall: #ca4932;
  --gold: #ffda83;
  --silk: #fff2ce;
  position: absolute;
  inset: auto 0 -1px;
  overflow: hidden;
  pointer-events: none;
  height: clamp(126px, 13vw, 201px);
}
.dark .landscape {
  --ridge: #9a3835;
  --hill: #71222a;
  --tile: #401626;
  --wall: #a3312b;
  --gold: #ffbe59;
  --silk: #ce774b;
}
svg { position: absolute; bottom: 0; height: 100%; }
.valley, .mist { width: 100%; }
.village { width: auto; max-width: none; }
.west { left: 0; }
.east { right: 0; }
@media (min-width: 701px) and (max-width: 960px) {
  .west { left: -15px; }
  .east { right: -12px; }
}
@media (max-width: 700px) {
  .landscape { height: clamp(76px, 24vw, 112px); }
}
@media (prefers-reduced-motion: no-preference) {
  .cloud { animation: drift 7s ease-in-out infinite alternate; }
  .east .cloud { animation-delay: -5s; }
}
@keyframes drift { to { transform: translateX(20px); } }
</style>
