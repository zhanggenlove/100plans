<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <div class="hills" aria-hidden="true">
    <!-- Only the ridges stretch. The two settlements keep their proportions. -->
    <svg class="valley" viewBox="0 0 1440 190" preserveAspectRatio="none">
      <defs>
        <g :id="id + '-window'" fill="#ffcf72">
          <path d="M0 12V5C0-1 8-2 8 5v7Z" />
          <path d="M4 0v12M0 6h8" stroke="var(--roof)" stroke-width="1.5" />
        </g>
        <g :id="id + '-tree'">
          <path d="M-11 0Q-3-12-5-25l-18-9-7-19 10 15 14 5-2-22 7-18-1 24 5 8 7-8 4-21 2 22L6-33 5-17 12 0Z" />
          <path d="M-4-50l-13-8-3-16 7 14 12 4m-23 19-14-3-6-9 8 7 13 1m27 12 14-7 9-18-1 13 10-5-11 10-21 14Z" />
        </g>
        <g :id="id + '-pumpkin'" stroke="var(--hedge)" stroke-width="1.7" stroke-linejoin="round">
          <path d="M-2-6q3-8-4-11l5-1q5 4 3 12Z" fill="var(--hedge)" />
          <path d="M0-11C17-18 19 9 5 9q-5 2-10 0C-21 10-17-17 0-11Z" fill="#f58334" />
          <path d="M-6-10q-8 10 0 18m12-18q7 12 0 18" stroke="#c14d30" stroke-width="1.2" fill="none" />
          <path d="m-6 0 3-5 2 4m3 0 2-4 3 5M-7 2l4 1v2l3-1 7-2Q1 12-7 2" stroke="none" fill="#fff2a0" />
        </g>
        <g :id="id + '-fence'" fill="var(--hedge)">
          <path d="M-2-16q34 2 87-1l1 4-88 1Zm-1 8 89-2v4L-2-4Z" />
          <path d="m4 2-3-23 3-4 4 4 2 24Zm20 2-1-24 4-5 3 5-1 23Zm19 1 5-27 3-3 3 4-5 26Zm23-4-2-22 3-5 4 4 1 24Z" />
        </g>
        <path :id="id + '-bat'" d="M-13-4q8-1 11 4l1-4 2 2 2-2 0 4q5-6 11-4-5 1-4 6-6-2-9 4-3-5-9-4 1-4-5-6Z" />
      </defs>

      <path fill="var(--far)" opacity=".45" d="M0 85q152 19 288 57 110 18 227-2t221-3c200 22 263 2 375 3q107-3 329-66v116H0Z" />
      <path fill="var(--far)" opacity=".55" d="M0 119c155-32 264 26 451 28q179 3 317-5c175-16 278 21 453-10 113-24 143-35 219-28v86H0Z" />
      <path fill="var(--near)" opacity=".68" d="M0 102q168 13 234 30t190 24c187-5 227-21 425-4 229 25 367-56 591-43v81H0Z" />
    </svg>

    <!-- The crooked house on the left hill. -->
    <svg class="end west" viewBox="0 0 374 190" stroke-linejoin="round">
      <g fill="var(--far)">
        <use :href="'#' + id + '-tree'" transform="translate(123 133) rotate(12) scale(.58)" />
        <path d="M70 136v-20l17-11 20 11-4 19m38-1 1-12-4 1 11-14 1-8 2 8 9 12h-3v16l10-2 1-8 13-9 10 10-3 12Z" />
      </g>
      <g fill="var(--roof)">
        <path d="m27 126-1-64 37 5-2 28 18-7 18 14-3 22Z" fill="var(--wall)" />
        <path d="m23 71-11 2Q38 49 44 10q4 23 32 55-14-3-28 2L22 77Zm18-43 4-26 2 30Z" />
        <path d="M45 6c8-1 11 4 22-1-4 9-15 5-22 6Z" />
        <path d="M39 47q0-11 11-12 7 2 8 9l-1 14-18 2Z" fill="var(--wall)" />
        <use :href="'#' + id + '-window'" class="lamp" transform="translate(44 42) rotate(-6)" />
        <path d="m12 126-2-39 15 2-1 37Zm48-25q13-6 21-31 8 16 22 30l-9-2-11-10-13 11-10 5ZM5 94Q13 79 16 60q4 15 15 27Zm84-7 3-13-1-6 9 1-3 5-4 18Z" />
        <path d="m21 71 47-9m-44 8 3 54M62 68l-1 32m35-3-2 28" stroke="var(--roof)" stroke-width="3" />
        <path d="M39 126v-18q3-14 13-6 4 5 3 24Z" fill="var(--roof)" />
        <g class="lamp">
          <use :href="'#' + id + '-window'" transform="translate(33 77) skewY(-7)" />
          <use :href="'#' + id + '-window'" transform="translate(48 75) skewY(-7)" />
          <use :href="'#' + id + '-window'" transform="translate(76 99) rotate(6)" />
          <path d="m15 97 4-1 1 10-4 1Z" fill="#ffdb82" />
        </g>
        <path d="m0 106 14 5q41 3 94 12l31 8 25-4 34 11 30 8 53 5 53 14H0Z" />
        <use :href="'#' + id + '-bat'" transform="translate(78 44) rotate(9) scale(.63)" />
        <use :href="'#' + id + '-bat'" transform="translate(92 32) rotate(-13) scale(.34)" />
      </g>
      <path fill="var(--hedge)" d="M0 95q14-4 20 18 28 2 47 11 26-6 50 5c20-2 39 16 68 10q9-9 17 0 10-7 13 5l100 17 32 8H0Z" />
      <use :href="'#' + id + '-fence'" transform="translate(115 139) rotate(7) scale(.83)" />
      <use :href="'#' + id + '-pumpkin'" transform="translate(82 124) rotate(-8) scale(1.04)" />
      <use :href="'#' + id + '-pumpkin'" transform="translate(102 131) rotate(11) scale(.72)" />
      <path fill="var(--paper)" d="M0 132q61-6 137 8t157 16l80 9v25H0Z" />
    </svg>

    <!-- A leaning bell tower, bare orchard and warm porch lights. -->
    <svg class="end east" viewBox="0 0 374 190">
      <g fill="var(--far)">
        <path d="M110 158v-16l7-8 7 4 3-10 12 8 1 10 12-1 1-20-4 2 12-14 1-7 3 7 8 13 5-2 10 8v18Z" />
        <use :href="'#' + id + '-tree'" transform="translate(271 124) rotate(-8) scale(.88)" />
      </g>
      <g fill="var(--roof)">
        <path d="m288 118 5-39-5 2q12-14 19-33 4 17 13 30l-6 1-1 42Z" />
        <path d="m316 119 12-60 30 3-3 54Z" fill="var(--wall)" />
        <path d="M316 64q28-29 34-61 1 36 21 67-26-10-55-6Zm33-44V2h2v18Z" />
        <path d="M327 52q14-5 31 4m-28-9q12-4 25 3" stroke="var(--wall)" stroke-width="1.4" fill="none" />
        <path d="M257 136v-24l-5 2 12-19 9 12 13-20 11 13 15 3v24Z" />
        <path d="M314 122q11-43 12-60l3 1-9 57 34-1 1-56 3-1 1 63Z" />
        <g class="lamp">
          <circle cx="341" cy="77" r="8" fill="#ffdb82" stroke="var(--roof)" stroke-width="2" />
          <path d="M341 72v5l-4 1" stroke="var(--roof)" stroke-width="2" fill="none" stroke-linecap="round" />
          <use :href="'#' + id + '-window'" transform="translate(301 81) rotate(4)" />
          <use :href="'#' + id + '-window'" transform="translate(283 102) scale(.74)" />
          <use :href="'#' + id + '-window'" transform="translate(335 91) scale(1.24)" />
        </g>
        <use :href="'#' + id + '-bat'" transform="translate(308 27) rotate(-10) scale(.63)" />
        <use :href="'#' + id + '-bat'" transform="translate(281 49) rotate(10) scale(.45)" />
        <path d="M0 167q97-22 173-30l27-8 20 4q27-15 55-14l99-14v58Z" />
        <use :href="'#' + id + '-tree'" transform="translate(206 144) rotate(-9) scale(.72)" />
      </g>
      <g fill="var(--hedge)">
        <use :href="'#' + id + '-tree'" transform="translate(375 113) rotate(1) scale(1.08)" />
        <use :href="'#' + id + '-fence'" transform="translate(237 139) rotate(-12) scale(.91)" />
        <path d="M0 173q76-17 149-20l127-26q50-10 65-21 16-4 33-6v75Z" />
        <use :href="'#' + id + '-pumpkin'" transform="translate(226 138) rotate(9) scale(.83)" />
        <use :href="'#' + id + '-pumpkin'" transform="translate(319 121) rotate(-12) scale(.9)" />
        <use :href="'#' + id + '-pumpkin'" transform="translate(345 113) rotate(8) scale(1.12)" />
      </g>
      <path fill="var(--paper)" d="M0 168q120-12 190-18c60-4 117-30 184-28v68H0Z" />
    </svg>
    <svg class="valley" viewBox="0 0 1440 190" preserveAspectRatio="none">
      <path fill="var(--paper)" d="M0 159q198 7 378 1Q638 143 861 157t579-3v36H0Z" />
    </svg>
  </div>
</template>

<style scoped>
.hills {
  --far: #b593b9;
  --near: #9680ac;
  --wall: #73598c;
  --roof: #543d70;
  --hedge: #39285a;
  position: absolute;
  inset: auto 0 -1px;
  height: clamp(128px, 13vw, 196px);
  overflow: hidden;
  pointer-events: none;
}
.dark .hills {
  --far: #72528b;
  --near: #473262;
  --wall: #392852;
  --roof: #26193e;
  --hedge: #170f29;
}
svg { position: absolute; bottom: 0; height: 100%; }
.valley { width: 100%; }
.end { width: auto; max-width: none; }
.west { left: 0; }
.east { right: 0; }
.lamp { filter: drop-shadow(0 0 4px #ffb44caa); }
@media (min-width: 701px) and (max-width: 960px) {
  .west { left: -17px; }
  .east { right: -12px; }
}
@media (max-width: 700px) {
  .hills { height: clamp(80px, 24vw, 116px); }
}
</style>
