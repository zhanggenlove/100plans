<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <div class="harbour" aria-hidden="true">
    <svg class="bay" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <defs>
        <linearGradient :id="id + '-sea'" x2="0" y2="1">
          <stop stop-color="var(--sea)" />
          <stop offset=".9" stop-color="var(--paper)" />
        </linearGradient>
        <g :id="id + '-flare'" stroke-linecap="round" fill="none">
          <g v-for="n in 12" :key="n" :transform="'rotate(' + n * 30 + ')'">
            <path d="M0-6Q-1-17 1-24" :stroke="n % 2 ? '#ff8764' : '#ffe283'" stroke-width="2.4" />
            <path d="M1-30v-1M6-16v-1" stroke="#fff6d6" stroke-width="3.4" />
          </g>
          <circle r="3" fill="#fff6c7" />
        </g>
        <pattern :id="id + '-glass'" width="8" height="14" patternUnits="userSpaceOnUse">
          <path fill="#ffdf99" d="M2 1h2v3H2Zm4 6h2v3H6Z" />
          <path fill="#fff6d1" d="M2 7h2v3H2Z" />
        </pattern>
        <g :id="id + '-skyline'" fill="var(--mist)">
          <path d="M0 144v-29h394v12h9v-11h21v11h8v-6h12v8h32v-15h13v-6h9v6h7v19h11v-7h19v-10h9v23h11v-9h15v-7h20v11h8v-20l13-4v23h9v-6h38v-6h9v17h13v-5h19v-6h10v8h15v-3h28v5h48v-8h9v-16h15v19h8v-11h24v10h15v-18h7v-9h3v9h9v19h18v-7h13v-17l21 6v10h16v12h19v-14h15v8h5v-16h17v3h435v28Z" />
        </g>
      </defs>
      <path fill="var(--mist)" opacity=".44" d="M0 67q281 24 390 39c115 17 145-7 241 12 137 26 240-27 371-16q153 9 438-33v74H0Z" />
      <use :href="'#' + id + '-skyline'" opacity=".67" />
      <path d="M0 143h1440v57H0Z" :fill="'url(#' + id + '-sea)'" />
      <use :href="'#' + id + '-skyline'" transform="translate(0 202) scale(1 -.4)" opacity=".28" />
      <path stroke="#fff1c4" stroke-width="1.7" stroke-linecap="round" opacity=".85" fill="none"
        d="M420 147h68m7 0h3m111 8h19m10-8h128m-84 7h45m22 0h5m-49 7h36m-31 5h8m-31 5h32m59-9h14m25-14h92m54 9h39" />
      <path fill="none" stroke="var(--sea)" stroke-width="2" stroke-linecap="round" d="M446 166h42m303 5h17m97-8h56m-36 5h17" />
    </svg>

    <!-- Shorelines keep their native aspect ratio, even on a narrow screen. -->
    <svg class="shore west" viewBox="0 0 365 200">
      <g transform="translate(43 37)"><use class="flare" :href="'#' + id + '-flare'" /></g>
      <g :id="id + '-west'">
        <path fill="var(--back)" d="M0 144V89h57V75l14-8v36h10V88h8v27h7v-15h16v10h12V92l13 2v24h22v-12h18v20h24v-12h12v-9h5v19h11v-6h9v14h16v-9h10v21Z" />
        <path fill="var(--front)" d="M0 144V81h8V52h10v8h5v55h4V82h3V71h4v-9h3V51h2v11h3v9h5v8h4v54h8v-25h9V98h4V87h3v10h9v24h6v-13l18-4v19h12v-8h16v19h29v10Z" />
        <path fill="var(--side)" d="M39 80h12v64H39ZM12 62h10v53H12Zm64 38h8v31h-8Zm21 10 10-3v24H97Z" />
        <path :fill="'url(#' + id + '-glass)'" d="M3 88h6v18H3Zm11-25h6v42h-6Zm18 20h6v29h-6Zm10 0h5v15h-5Zm19 31h17v18H61Zm30-2h14v14H91Zm36 7h7v10h-7Z" />
        <path fill="var(--pier)" d="M0 113h15v6h9v-12h16v20h11v-9h12v19h8v-10h18v7h22v-9h11v10h46v9H0Z" />
        <!-- A lit arch over the harbour entrance. -->
        <g stroke="var(--pier)" fill="none">
          <path stroke-width="3.4" d="M135 137q65-60 129-1m0 0q36-36 76 1m-209 0h221" />
          <path stroke-width="1.8" d="M150 125v11m12-19v19m12-24v24m12-28v28m12-29v29m12-29v29m12-26v26m12-21v21m12-14v14m35-11v11m11-16v16m11-17v17m12-14v14m12-9v9" />
          <path stroke-width="5" d="M145 137v7m118-7v7m77-7v7" />
        </g>
        <path stroke="#ffe4a0" fill="none" stroke-dasharray="1 6" stroke-linecap="round" stroke-width="2.3" d="M44 136h305M143 127q54-47 114 0" />
      </g>
      <use :href="'#' + id + '-west'" transform="translate(0 195) scale(1 -.35)" opacity=".25" />
    </svg>

    <svg class="shore east" viewBox="0 0 365 200">
      <g transform="translate(295 43) scale(.94)"><use class="flare" :href="'#' + id + '-flare'" /></g>
      <g :id="id + '-east'">
        <path fill="var(--back)" d="M139 144v-15h12v-9h8v4h16v-8h19v13h6v-25h14v-6h6v22h13V99h7V86h6v36h21V79h6v5h13v18h13V67h9V52h3v16h6V56h11v18h37v70Z" />
        <path fill="var(--front)" d="M211 144v-25h11v-7h15v13h13V94h17v34h8V92l15-10v36h6v-13h9v27h18V93h6V62h-4l-6-9 7-6 4-25 3 24 8 6-5 10h-3v31h6v11h7V76h7V61l12 3v80Z" />
        <path fill="var(--side)" d="M254 98h13v30h-13Zm30-8 6-6v30h-6Zm47-27h2v36h-2Zm25 0 8 3v55h-8Z" />
        <path :fill="'url(#' + id + '-glass)'" d="M213 121h19v13h-19Zm41-18h10v23h-10Zm23-7h9v21h-9Zm79-28h6v37h-6Z" />
        <path stroke="#ffd489" stroke-width="2.6" stroke-linecap="round" d="M323 54h15m-12 4h9m-4-33v-2m-7 74h13" />
        <path fill="var(--pier)" d="M365 144H132l29-6 7-6h16v5h22v-6h21v-4h12v6h6v-10h14v6h9v-14h12v18h9v-10h8v-10h14v6h10v5h7v-15h11v10h16v-8h10Z" />
        <path stroke="#ffe4a0" stroke-dasharray="2 7" stroke-width="2.4" stroke-linecap="round" d="M164 140h201m-67-19h11m24-6h5" />
        <path fill="var(--pier)" d="M30 141h37l-7 4H35ZM49 138V99q4 18 15 36ZM45 138H31l14-24Z" />
        <path fill="#ffce7d" d="M51 103v-5l9 3Z" />
      </g>
      <use :href="'#' + id + '-east'" transform="translate(0 195) scale(1 -.35)" opacity=".25" />
    </svg>

    <svg class="bay" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <path class="ripples" stroke="#ffdd93" stroke-width="2.5" stroke-linecap="round" fill="none"
        d="M10 151h17m4 0h8m-14 7h26m-16 7h13m-8 6h3m31-21h26m-11 7h8m97-7h13m51 2h15m-11 7h9m931-7h45m26-3h9m5 9h14m34-6h38m-24 7h11m6 7h12m-7 5h5m20-21h22m-19 8h8" />
      <path fill="none" stroke="var(--sea)" stroke-width="2" stroke-linecap="round"
        d="M0 147h68m13 0h80m-95 6h66m-78 9h59m-111 6h31m290-11h64m682 2h35m70 5h60m28-18h102m22 3h52m-142 6h91m-32 7h75m-193 5h106m27 3h50" />
    </svg>
  </div>
</template>

<style scoped>
.harbour {
  position: absolute;
  inset: auto 0 -1px;
  overflow: hidden;
  pointer-events: none;
  height: clamp(126px, 13vw, 201px);
  --mist: #acbbcc;
  --sea: #aecfe0;
  --back: #849fb9;
  --front: #5679a0;
  --side: #426189;
  --pier: #355379;
}
.dark .harbour {
  --mist: #376891;
  --sea: #254872;
  --back: #23486f;
  --front: #133259;
  --side: #0e2245;
  --pier: #091c37;
}
svg { position: absolute; bottom: 0; height: 100%; }
.bay { width: 100%; }
.shore { width: auto; max-width: none; }
.west { left: 0; }
.east { right: 0; }
.east .flare { animation-delay: -2.7s; }
@media (min-width: 701px) and (max-width: 960px) {
  .west { left: -17px; }
  .east { right: -11px; }
}
@media (max-width: 700px) {
  .harbour { height: clamp(80px, 25vw, 122px); }
}
@media (prefers-reduced-motion: no-preference) {
  .flare { animation: sparkle 5.4s ease-out infinite; }
  .ripples { animation: reflections 3s ease-in-out infinite alternate; }
}
@keyframes sparkle {
  0% { transform: translateY(6px) scale(.08); opacity: 0; }
  6% { opacity: 1; }
  26% { transform: scale(1); opacity: 1; }
  44% { transform: translateY(10px) scale(1.1); opacity: .15; }
  50%, 100% { transform: translateY(16px) scale(1.12); opacity: 0; }
}
@keyframes reflections { to { transform: translate(4px, 1px); opacity: .48; } }
</style>
