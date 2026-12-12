<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <div class="paris" aria-hidden="true">
    <svg class="river" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <defs>
        <linearGradient :id="id + '-seine'" x2="0" y2="1">
          <stop stop-color="var(--water)" />
          <stop offset=".9" stop-color="var(--paper)" />
        </linearGradient>
        <g :id="id + '-quartier'">
          <path d="M0 0v-26h8v-8h5v8h7v9h6v-11l6-10h19l5 10v17h5v-13h9v-12h5v12h7v6h7v-11h5v-7h5v7h19v18h6v-11l8-6 7 5v6h14v-8h12v7h15V0Z" />
          <path d="M12-14h1m32-9h1m-11 8h1m33-2h1m32-4h1m5 10h1m22-1h1m28-1h1" fill="none" stroke="#ffe8be" stroke-width="3" />
        </g>
        <g :id="id + '-lamp'" stroke="var(--iron)" stroke-linejoin="round" stroke-width="2.5">
          <path d="M0 0v-54" stroke-width="3.4" />
          <path d="M-6 0Q-2-5-2-21h4Q2-6 6 0ZM-3-54l-7-22q7-2 10-10 3 8 10 10L3-54Z" fill="var(--iron)" />
          <path d="M-8-74H8L4-56h-8Z" fill="#ffdb84" />
          <path d="M-3-70v8m3-7 1 5" fill="none" stroke="#fff8c4" stroke-linecap="round" />
          <circle cy="-87" r="2" fill="#f8c670" />
        </g>
        <g :id="id + '-roses'">
          <path fill="#397d6c" d="M0 4Q-16 6-18-6q5-2 10 3l-3-10Q-1-12 0-4q7-11 16-9l-6 9q6-3 10-1Q15 5 0 4Z" />
          <path fill="#cf3259" d="M-9-8c-1-5 8-9 11-5 6-5 14 3 9 7q3 6-4 7-5 3-9-2-9 3-7-5-4-2 0-2Z" />
          <path d="M-8-4q1-3 3-3m6-2q-4-1-4 2m8 1q2-4 4 0" stroke="#ffaaa4" stroke-width="2.8" stroke-linecap="round" fill="none" />
        </g>
        <g :id="id + '-quay'" stroke="var(--iron)" stroke-linecap="round" fill="none">
          <path stroke-width="2" d="M0 0h144M0 13h144M0-2v18M48-2v18M96-2v18M144-2v18" />
          <path v-for="n in 9" :key="n" :transform="'translate(' + (n - 1) * 16 + ' 0)'" d="M8 13C-11-1 12-2 8 6c-4-8 19-7 0 7Z" stroke-width="1.5" />
        </g>
      </defs>
      <!-- A second and third line of mansard roofs behind the quays. -->
      <path d="M0 144q184-58 483-15 144 20 283 3 188-25 365-6 137-32 309-25v62H0Z" fill="var(--roof)" opacity=".4" />
      <g fill="var(--roof)" opacity=".68">
        <use :href="'#' + id + '-quartier'" transform="translate(315 147) scale(1 .66)" />
        <use :href="'#' + id + '-quartier'" transform="translate(652 147) scale(-.94 .45)" />
        <use :href="'#' + id + '-quartier'" transform="translate(644 147) scale(.85 .46)" />
        <use :href="'#' + id + '-quartier'" transform="translate(790 147) scale(1.11 .79)" />
        <use :href="'#' + id + '-quartier'" transform="translate(1136 147) scale(-.85 .63)" />
        <path d="M690 144v-15h6q1-16 14-18v-5h3v-6h2v6h3v5q12 2 14 18h5v15Z" />
      </g>
      <path d="M0 142h1440v58H0Z" :fill="'url(#' + id + '-seine)'" />
      <path fill="none" stroke="var(--roof)" opacity=".7" stroke-width="4" stroke-linecap="round"
        d="M34 145h186m70 3h38m12 1h128m-55 7h60m38-11h102m15 5h15m40-4h64m-51 7h37m112-6h57m-23 4h16m42-5h89m42 7h26m80-7h55" />
      <path fill="none" stroke="#ffedbe" stroke-width="2" stroke-linecap="round"
        d="M240 157h103m34 5h16m33-12h24m46 10h11m39-10h62m36 8h33m9-9h19m24 12h39m17-15h39m-30 8h10m25 6h8m67-8h35m-18 5h5m102-8h91m-40 7h22m54-4h22" />
    </svg>

    <svg class="street west" viewBox="0 0 400 200" stroke-linecap="round" stroke-linejoin="round">
      <g fill="var(--roof)">
        <use :href="'#' + id + '-quartier'" transform="translate(236 144) scale(-1.1 1.2)" />
        <use :href="'#' + id + '-quartier'" transform="translate(218 144) scale(.92 .72)" />
      </g>
      <path fill="var(--stone)" d="M0 139h134l53 4 84 1-103 21L0 182Z" />
      <use :href="'#' + id + '-quay'" transform="translate(91 134) scale(.85 .87)" />
      <!-- Corner florist with a little wrought-iron balcony. -->
      <g stroke="#573143" stroke-width="2.2">
        <path d="M-4 31h18V10h8v23H0Z" fill="#cf776e" />
        <path d="M-4 47h79v87H-4Z" fill="#ffe0b6" />
        <path d="M-6 51V24l69 1 16 27Z" fill="#65556d" />
        <path d="M-2 47h73m-68-6h64M-4 77h77" stroke="#a49196" />
        <path d="M7 48V36l9-7 8 7v12Zm34 0V36l9-7 8 7v12Z" fill="#ffe5b6" />
        <path d="M13 39v5m6-5v5m28-5v5m6-5v5" />
        <path d="M11 76V59h13v17Zm31 0V59h13v17Z" fill="#f9997a" />
        <path class="lit" stroke="#fff7c0" stroke-width="3" d="M15 63v8m5-8v8m26-8v8m5-8v8" />
        <use :href="'#' + id + '-quay'" transform="translate(0 68) scale(.5 .55)" />
        <path d="M0 91h73v45H0Z" fill="#55ad9f" />
        <path d="M5 101h35v24H5Zm42 36v-36h18v36Z" fill="#ffca81" />
        <path class="lit" d="M8 104h29v17H8Zm42 1h12v17H50Z" fill="#fff2b5" stroke="none" />
        <path d="M22 102v23m26 0h16" />
        <path d="M-6 92 0 77h72l10 15Z" fill="#fff6da" />
        <path d="M0 78h10L7 92H-4Zm19 0h10v14H17Zm21 0h9l3 14H40Zm20 0h11l9 14H67Z" fill="#dc3b58" stroke="none" />
        <path v-for="n in 7" :key="n" :transform="'translate(' + (12 * n - 14) + ' 92)'"
          d="M0 0h12v3Q6 11 0 3Z" :fill="n % 2 ? '#e34b61' : '#fff8e9'" stroke-width="1.5" />
        <path d="M-2 125h42v13H-2Zm67 0h23l-3 14H68Z" fill="#ffbd83" />
      </g>
      <use :href="'#' + id + '-roses'" x="12" y="121" />
      <use :href="'#' + id + '-roses'" transform="translate(30 121) scale(.81)" />
      <use :href="'#' + id + '-roses'" x="76" y="122" />
      <use :href="'#' + id + '-lamp'" transform="translate(100 142) scale(.83)" />
      <path fill="var(--iron)" d="M0 138q86-4 188 11l-99 25H0Z" />
      <path d="M4 145q48-3 97 1m16 2h15" fill="none" stroke="#ffc194" stroke-width="2" />
    </svg>

    <svg class="street east" viewBox="0 0 400 200" stroke-linecap="round" stroke-linejoin="round">
      <g fill="var(--roof)">
        <use :href="'#' + id + '-quartier'" transform="translate(358 144) scale(-1 .96)" />
        <use :href="'#' + id + '-quartier'" transform="translate(54 144) scale(.74 .64)" />
      </g>
      <!-- Pont with low stone arches and the tower's iron lattice. -->
      <path fill="var(--stone)" d="M8 146v-12h218v12h-23q-21-16-43 0h-9q-23-16-44 0h-9q-23-16-44 0h-9q-15-12-32 0Z" />
      <path d="M12 136h191" stroke="#ffdc99" stroke-dasharray="1 7" stroke-width="2" />
      <path fill="var(--stone)" d="M95 146q171-10 305-15v49Z" />
      <g transform="translate(337 0)" stroke="var(--iron)" fill="none">
        <path d="M0 7v16M-5 24h10M-15 97h30m-40 19h50" stroke-width="5" />
        <path d="M-44 147Q-8 109-3 24h6q4 85 41 123H29q-5-26-29-26-23 0-29 26Z" fill="var(--iron)" stroke-width="2.3" />
        <path d="M0 39Q-1 74-8 93H8Q1 72 0 39Zm-10 62-6 11h32l-6-11Z" fill="var(--sunset)" stroke="none" />
        <path d="m-2 61 5 9-8 10L7 92M2 61l-5 9 8 10L-7 92m-5 10 12 10 12-10m-25 10 13-10 13 10" stroke-width="1.9" />
        <path d="M-4 27h8M-15 98h30m-41 20h52" stroke="#fbc38e" stroke-width="2" />
        <path d="m-33 137 6-4-1 6m61-2-6-4 1 6" stroke="var(--sunset)" stroke-width="2" />
        <path class="lit" d="M0 5v2M-23 114h46M-13 94h26" stroke="#fff3ad" stroke-dasharray="1 5" stroke-width="2.6" />
      </g>
      <use :href="'#' + id + '-quay'" transform="translate(196 136) scale(.72 .69)" />
      <use :href="'#' + id + '-lamp'" transform="translate(274 144) scale(.49)" />
      <use :href="'#' + id + '-lamp'" transform="translate(390 139) scale(.72)" />
      <path fill="var(--iron)" d="M139 150q154-3 261-12v43Z" />
      <path d="M260 148h14m14-1 81-4" stroke="#ffd59b" stroke-width="2" />
    </svg>
    <svg class="river" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <path fill="var(--paper)" d="M0 162c179 10 218-3 408 8s324 9 479 2 337 8 553-12v40H0Z" />
    </svg>
  </div>
</template>

<style scoped>
.paris {
  position: absolute;
  inset: auto 0 -1px;
  overflow: hidden;
  pointer-events: none;
  height: clamp(124px, 13vw, 192px);
  --roof: #db9fa6;
  --iron: #634153;
  --stone: #b6727f;
  --water: #f6c4c5;
  --sunset: #ffdfd2;
}
.dark .paris {
  --roof: #68304c;
  --iron: #371b30;
  --stone: #4f253f;
  --water: #a24c62;
  --sunset: #ce766c;
}
svg { position: absolute; bottom: 0; height: 100%; }
.river { width: 100%; }
.street { width: auto; max-width: none; }
.west { left: 0; }
.east { right: 0; }
@media (min-width: 701px) and (max-width: 1120px) {
  .paris { height: 128px; }
}
@media (max-width: 700px) {
  .paris { height: clamp(78px, 22vw, 112px); }
}
@media (prefers-reduced-motion: no-preference) {
  .lit { animation: glow 4.5s ease-in-out infinite alternate; }
  .lit:nth-child(odd), .east .lit { animation-delay: -3s; }
}
@keyframes glow { 0%, 10% { opacity: .36; } 85%, 100% { opacity: 1; } }
</style>
