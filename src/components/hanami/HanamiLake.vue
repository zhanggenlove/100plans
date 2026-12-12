<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
defineProps<{ footer?: boolean }>()
</script>

<template>
  <div class="lake" :class="{ footer }" aria-hidden="true">
    <svg class="panorama" viewBox="0 0 1440 240" preserveAspectRatio="none">
      <defs>
        <linearGradient :id="id + '-water'" x2="0" y2="1">
          <stop stop-color="var(--blue)" />
          <stop offset=".52" stop-color="var(--foam)" />
          <stop offset="1" stop-color="var(--paper)" />
        </linearGradient>
        <g :id="id + '-sakura'">
          <path fill="var(--bark)" d="M-7 2q7-22-6-32l-15-6 3-4 19 7L-3-50h6L1-30l10-8 18-8v5L9-30Q0-14 7 1Z" />
          <path fill="var(--pink)" d="M-8-31q-6 4-11 0-7 6-12 1-13 2-12-6-7-6 4-12 2-7 11-6-1-9 11-11 3-7 13-5 8-9 17 0 14-3 15 12 10-1 13 6 9 6 2 12 4 9-10 9-5 6-14 1-6 4-10 1-11 5-17-2Z" />
          <path fill="var(--blush)" d="M-43-40q0-9 12-8 3-12 17-7 5-9 14-4 8-8 21-2 7-6 12 3-6-2-9 6-7 4-20 0-5 8-14 5-8 9-19 4-12 8-14 3Zm55 0q1-9 8-7 7-8 13-1 8-1 7 5-11-2-15 4Z" />
          <path fill="var(--petal)" d="M-31-51q-4-6 4-8-1-7 8-7 5-10 13-5 12-8 18-2 11 0 10 9-7-4-12 3-11-3-15 4-11-4-18 4Zm-19 9q0-9 10-8 6-7 11-1l-11 4-5 6Z" />
          <path stroke="var(--petal)" stroke-width="4.8" stroke-linecap="round" d="M-26-39h1m14-1h1m31-9h1m16-1h1M3-64h1" />
        </g>
        <g :id="id + '-house'">
          <path fill="#ffdfa2" d="M-18 0v-22h36V0Z" />
          <path stroke="var(--bark)" stroke-width="2.5" d="M-17 0v-18M17 0v-18M-7 0v-19M7 0v-18M0 0v-18m-18 9h36" />
          <path fill="var(--ink-blue)" d="m-27-14 9-12 1-5h33l1 4 11 13Z" />
          <path fill="var(--slate)" d="m-24-17 10-11h27l-4 11Z" />
          <path stroke="#ffe2ab" stroke-width="1.4" d="M-12-20h13M-8-24H5" />
        </g>
        <g :id="id + '-tier'">
          <path fill="#c63025" d="M-23 0v18h46V0Z" />
          <path fill="#ffdc8f" d="M-20 3h8v9h-8Zm14 0H6v9H-6Zm18 0h8v9h-8Z" />
          <path d="M-1 2v11m-31-2h64m-62-3v7m58-7v7" stroke="#dc402a" stroke-width="2" />
          <path d="M-31 15h62M-31 3h62" stroke="var(--bark)" stroke-width="3" />
          <path fill="var(--ink-blue)" d="M-48-13Q-30-7-15-22h30Q29-8 48-13L32 1h-64Z" />
          <path fill="var(--slate)" d="M-43-11Q-32-7-14-20h25L1-11Z" />
          <path d="M-44-10Q0-2 44-10M-30-3h60" fill="none" stroke="#ffd598" stroke-width="1.6" />
        </g>
      </defs>
      <path fill="var(--mist)" d="M0 117q54-21 158-6t225 21q142-6 194-4t126-15q59 4 100-8l31 9 34-6q77 14 137 11 110-28 155-15l27-5 65 12q77-22 188-16v70H0Z" />
      <path :fill="'url(#' + id + '-water)'" d="M0 159H1440V240H0Z" />
    </svg>

    <!-- Preserve the shape of the summit and the setting sun at every aspect ratio. -->
    <svg class="fuji" viewBox="0 0 580 240" stroke-linejoin="round">
      <circle cx="427" cy="116" r="34" fill="var(--sun)" />
      <g :id="id + '-summit'">
        <path fill="var(--mountain)" d="M6 160Q134 139 201 103q46-25 65-42l9-2 7 2 13-2 9 3 7-2q49 44 138 72l117 28Z" />
        <path fill="var(--slate)" d="M66 154q112-23 181-65l23-21-36 44 46-31-41 50 60-68 13 28-10-7 24 54-20-22 4 38Z" />
        <path fill="var(--shade)" d="M553 160q-144-30-242-100l30 41-24-16 34 45-37-31 37 61Z" />
        <path fill="var(--snow)" d="M174 117q48-23 92-56l9-2 7 2 13-2 9 3 7-2q35 31 84 51l-44-12 12 11-29-16 10 17-27-23 10 20-16-15-2 9-11-21-8 14-1-9-15 24 4-19-22 21 6-17-27 23 16-24-44 24 21-17Z" />
        <path fill="var(--ice)" d="m280 70-23 27 22-18 4 9 14-17 14 14-7-15 15 8-12-13-16 4ZM206 113l32-19-13 12Zm141-21 21 13-20-8Z" />
        <path fill="none" stroke="var(--snow)" stroke-width="2.2" d="m145 134 69-24m12 8-40 20m86-32-13 17m84-12 24 16m6-16 36 12" opacity=".68" />
      </g>
      <use :href="'#' + id + '-summit'" transform="translate(0 250) scale(1 -.56)" opacity=".26" />
      <path fill="none" stroke="var(--snow)" stroke-linecap="round" stroke-width="4" opacity=".84"
        d="M72 108h104m-72-7h42m39 7h28m172 14h105m-63 6h91" />
      <path stroke="#ffeabb" stroke-width="2.6" stroke-linecap="round"
        d="M385 164h80m-67 8h47m-36 7h32m-11 7h13m-25 9h9" />
    </svg>

    <svg class="panorama" viewBox="0 0 1440 240" preserveAspectRatio="none">
      <path fill="var(--ridge)" d="M0 136q120-14 227-2t190 23q69-16 135-6l54-7q42 4 76-6t62-5l52-12q45 11 71 9l69 6q85 19 199-8t180-3l125-19v53H0Z" />
      <path fill="var(--pine)" d="M0 102q53 6 108 36 59 11 108 4t100 9l111 8H0Zm639 57q29-13 65-8 37-9 97 0l55 3 64-8q29-7 76 3l108 10Zm443 0q112-5 163-22 63 0 154-33l41 8v47Z" />
      <path fill="none" stroke="var(--foam)" stroke-width="2.3" opacity=".84" stroke-linecap="round"
        d="M0 160h1440M295 168h64m30 0h128m-98 7h76m-98 6h132m-104 9h68m-13 7h28m65-33h81m81 12h65m22-7h70m53 24h56m24-21h50" />
    </svg>

    <svg class="bank west" viewBox="0 0 436 240" stroke-linejoin="round" stroke-linecap="round">
      <use :href="'#' + id + '-sakura'" transform="translate(210 158) scale(.4)" />
      <use :href="'#' + id + '-house'" transform="translate(243 159) scale(.64)" />
      <use :href="'#' + id + '-house'" transform="translate(212 159) scale(.75)" />
      <use :href="'#' + id + '-house'" transform="translate(170 159) scale(.88)" />
      <use :href="'#' + id + '-sakura'" transform="translate(110 154) scale(.68)" />
      <use :href="'#' + id + '-sakura'" transform="translate(145 167) scale(.7)" />
      <use :href="'#' + id + '-sakura'" transform="translate(8 166) scale(1.55)" />
      <path d="M0 137q30-7 64 9t70 6q50 11 73 6l98 4q-49 9-108 6l-91 14-106-2Z" fill="var(--bark)" />
      <g :id="id + '-torii'">
        <path fill="#e84525" stroke="var(--ink-blue)" stroke-width="2" d="M23 181 30 82h12l-5 99Zm64 0-6-99h12l8 99Z" />
        <path d="M27 178h6l6-90m49 1 7 89M17 101h88v9H17Z" fill="#ca2c19" stroke="#bb3023" stroke-width="2" />
        <path d="M18 103h86M32 115l-4 44m57-44 4 44" fill="none" stroke="#fd995a" stroke-width="2" />
        <path d="M20 181h20v-20H23Zm65 0h18l-2-20H84Z" fill="var(--ink-blue)" />
        <path d="M6 73q55 11 111 0l-8 16q-44 6-95 0Z" fill="#e84429" />
        <path fill="var(--ink-blue)" d="M3 68Q60 79 120 68l-5 8Q59 88 8 76Z" />
        <path d="M55 86h13v21H55Z" fill="#3b3440" stroke="#fac572" stroke-width="2" />
      </g>
      <use :href="'#' + id + '-torii'" transform="translate(0 244) scale(1 -.35)" opacity=".23" />
      <path stroke="var(--foam)" stroke-width="2" d="M2 185h40m8 0h64M14 198h57m7 0h22" />
      <use :href="'#' + id + '-sakura'" transform="translate(-20 242) scale(1.23)" />
      <use :href="'#' + id + '-sakura'" transform="translate(24 235) scale(.78)" />
    </svg>

    <svg class="bank east" viewBox="0 0 436 240">
      <use :href="'#' + id + '-house'" transform="translate(188 158) scale(.65)" />
      <use :href="'#' + id + '-house'" transform="translate(219 159) scale(.78)" />
      <use :href="'#' + id + '-sakura'" transform="translate(270 160) scale(.82)" />
      <g transform="translate(371 0)">
        <!-- Five distinct, shallow eaves below the nine-ring finial. -->
        <path stroke="var(--ink-blue)" d="M0 4v52" stroke-width="3" />
        <path stroke="var(--ink-blue)" d="M-5 39H5M-5 15H5" stroke-width="2.6" />
        <path stroke="var(--ink-blue)" d="M-4 18H4m-8 3H4m-8 3H4m-8 3H4m-8 3H4m-8 3H4m-8 3H4" stroke-width="2" />
        <circle cy="7" r="3.5" fill="#edb45b" />
        <g v-for="n in 5" :key="n" :transform="'translate(0 ' + (34 + n * 22) + ') scale(' + (.59 + n * .11) + ' .64)'">
          <use :href="'#' + id + '-tier'" />
        </g>
      </g>
      <path fill="var(--bark)" d="M0 163q84-9 177-6l259-6v69q-78-36-165-44Z" />
      <use :href="'#' + id + '-sakura'" transform="translate(310 176) scale(1.05)" />
      <use :href="'#' + id + '-sakura'" transform="translate(421 201) scale(1.1)" />
      <use :href="'#' + id + '-sakura'" transform="translate(366 225) scale(.8)" />
      <use :href="'#' + id + '-sakura'" transform="translate(424 262) scale(1.45)" />
      <g v-if="!footer" transform="translate(31 178)">
        <g class="skiff">
          <path d="M0-8Q28-3 68-9l-9 9H12Z" fill="var(--ink-blue)" />
          <path d="M16-10h31l5 4H12Z" fill="#e7a478" />
          <path d="M38-10 51 3m-13-13-2-6" stroke="var(--ink-blue)" stroke-width="2" />
          <circle cx="36" cy="-17" r="3" fill="var(--ink-blue)" />
        </g>
      </g>
    </svg>

    <svg class="panorama" viewBox="0 0 1440 240" preserveAspectRatio="none">
      <g class="ripples" stroke-linecap="round" stroke-width="3.1" fill="none">
        <path stroke="var(--gleam)" d="M135 188h33m-14 6h42m144-6h49m7 0h7m124-8h74m-33 7h29m75-20h42m37 16h58m229-11h81m-67 8h30m107 13h21m9 0h9m93-7h45" />
        <path stroke="#ff91ae" d="M71 185h6m49 11h20m6-1h5m98-20h18m-36 8h4m410 0h11m10 0h18m228-10h8m-46 16h19m-32 7h5m301-11h15m6-1h7m28 10h24m29-2h4" />
      </g>
      <path d="M0 197q126 23 292 17t406 2 355-2 387-15v41H0Z" fill="var(--paper)" />
    </svg>
  </div>
</template>

<style scoped>
.lake {
  --mist: #d0d5d1;
  --mountain: #759cc0;
  --slate: #587ba5;
  --shade: #47668c;
  --snow: #fffdf9;
  --sun: #ff9d8b;
  --ice: #bfd3e5;
  --ridge: #a1b6b5;
  --pine: #668c84;
  --bark: #48645d;
  --ink-blue: #2e3853;
  --blue: #acd1db;
  --foam: #d4e6e8;
  --gleam: #fff6df;
  --pink: #df7794;
  --blush: #ffafc1;
  --petal: #ffdaeb;
  position: absolute;
  inset: auto 0 -1px;
  height: clamp(144px, 15vw, 224px);
  overflow: hidden;
  pointer-events: none;
}
.dark .lake {
  --mist: #57537a;
  --mountain: #4f5c92;
  --slate: #414b7a;
  --shade: #313765;
  --snow: #fff0ed;
  --sun: #ffcc86;
  --ice: #b1bce3;
  --ridge: #313c60;
  --pine: #262e4f;
  --bark: #17203e;
  --ink-blue: #181731;
  --blue: #364878;
  --foam: #2b3156;
  --gleam: #ffc89d;
  --pink: #a55077;
  --blush: #e089a7;
  --petal: #ffbfce;
}
svg { position: absolute; bottom: 0; height: 100%; }
.panorama { width: 100%; }
.bank, .fuji { width: auto; max-width: none; }
.fuji { left: 34%; transform: translateX(-50%); }
.footer .fuji { left: 25%; }
.west { left: 0; }
.east { right: 0; }
@media (max-width: 700px) {
  .lake { height: clamp(94px, 22vw, 122px); }
  .fuji { left: 40%; }
  .footer { height: clamp(73px, 19vw, 105px); }
  .footer .fuji { left: 22%; }
}
@media (prefers-reduced-motion: no-preference) {
  .ripples { animation: shimmer 3s ease-in-out infinite alternate; }
  .skiff { animation: drift 8s ease-in-out infinite alternate; }
}
@keyframes shimmer { to { transform: translateX(7px); opacity: .48; } }
@keyframes drift { to { transform: translate(-25px, 2px); } }
</style>
