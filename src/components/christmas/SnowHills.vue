<script setup lang="ts">
import { useId } from 'vue'

const fir = useId()
</script>

<template>
  <div class="hills" aria-hidden="true">
    <svg class="ridge" viewBox="0 0 1440 195" preserveAspectRatio="none">
      <path fill="var(--winter-haze)" opacity=".42" d="M0 22Q210 144 457 117T841 100Q1143 152 1440 12V195H0Z" />
      <path fill="var(--snow-shade)" opacity=".6" d="M0 50C227 111 400 96 640 124S1132 164 1440 66V195H0Z" />
    </svg>
    <svg v-for="side in ['left','right']" :key="side" class="grove" :class="side" viewBox="0 0 418 178">
      <defs v-if="side === 'left'">
        <g :id="fir">
          <path d="M0 0Q-6 24-18 39L-9 37Q-15 52-26 63L-14 61Q-23 80-35 91L-5 89L-4 102H4L5 90L34 94Q20 76 15 62L25 65Q15 53 10 37L18 39Q7 21 0 0Z" />
          <path fill="var(--snow)" opacity=".92" d="M0 0Q-6 24-18 39L-5 32Q-1 38 5 32L18 39Q7 21 0 0M-26 63L-6 55L-1 60L9 54L25 65L8 62L-1 66L-9 62ZM-35 91L-15 82L-7 87L7 80L34 94L9 89L-3 93L-16 88Z" />
        </g>
      </defs>
      <g fill="var(--winter-haze)">
        <use :href="'#'+fir" transform="translate(52 58) scale(.78)" />
        <use :href="'#'+fir" transform="translate(151 89) scale(.55)" />
        <use :href="'#'+fir" transform="translate(188 74) scale(.82)" />
        <use :href="'#'+fir" transform="translate(317 115) scale(.39)" />
        <use :href="'#'+fir" transform="translate(343 106) scale(.46)" />
      </g>
      <g fill="var(--pine)">
        <use :href="'#'+fir" transform="translate(10 3) scale(1.42)" />
        <use :href="'#'+fir" transform="translate(87 31) scale(.92)" />
        <use :href="'#'+fir" transform="translate(121 66) scale(.69)" />
        <use :href="'#'+fir" transform="translate(227 73) scale(.74)" />
      </g>
    </svg>
    <svg class="drifts" viewBox="0 0 1440 195" preserveAspectRatio="none">
      <path fill="var(--snow)" d="M0 89C205 99 240 167 498 130Q672 104 861 136C1101 164 1260 94 1440 86V195H0Z" />
      <path fill="var(--snow-shade)" opacity=".46" d="M0 108Q225 168 516 135T985 143Q1189 166 1440 109V195H0Z" />
      <path fill="var(--paper)" d="M0 148C204 102 398 190 689 144S1159 176 1440 122V195H0Z" />
      <path fill="none" stroke="var(--winter-haze)" opacity=".7" stroke-width="2" stroke-linecap="round"
        d="M172 150q28-2 57 1m9 1 8 1M579 165l39-1m11 0 15-1M1160 169q17 1 32 0m13-1 38-2" />
    </svg>
  </div>
</template>

<style scoped>
.hills {
  position: absolute;
  inset: auto 0 -1px;
  height: clamp(122px, 13.5vw, 228px);
  overflow: hidden;
  pointer-events: none;
}
.hills svg { position: absolute; bottom: 0; }
.ridge, .drifts { width: 100%; height: 100%; }
.grove { width: min(30%, 55vh, 510px); }
.right { right: 0; transform: scaleX(-1); }
.dark .hills { --snow: #375b60; --snow-shade: #193e42; }
.dark .grove { --snow: #92bcc0; }
@media (max-width: 900px) {
  .grove { width: 330px; }
  .left { left: -5%; }
  .right { right: -5%; }
}
@media (max-width: 700px) {
  .hills { height: 90px; }
  .grove { width: 195px; }
}
</style>
