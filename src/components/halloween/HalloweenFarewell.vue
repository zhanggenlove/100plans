<script setup lang="ts">
import { onScopeDispose, ref, useId } from 'vue'
import HalloweenHills from './HalloweenHills.vue'

const id = useId()
const magic = ref(false)
const charms = [
  { x: -84, y: -46, sprite: 'bat' },
  { x: 108, y: -20, sprite: 'sweet' },
  { x: -122, y: -4, sprite: 'sweet' },
  { x: 134, y: 19, sprite: 'bat' },
  { x: -81, y: 47, sprite: 'sweet' },
  { x: 68, y: -63, sprite: 'bat' },
]
let timer: number
function castSpell() {
  if (magic.value) return
  magic.value = true
  timer = window.setTimeout(() => { magic.value = false }, 1800)
}
onScopeDispose(() => window.clearTimeout(timer))
</script>

<template>
  <div class="farewell">
    <HalloweenHills />
    <p>{{ $t('halloween.wish') }}</p>
    <button class="ghost-friend" :class="{ magic }" type="button"
      :title="$t('halloween.ghost')" :aria-label="$t('halloween.ghost')" @click="castSpell">
      <svg viewBox="0 0 180 158" aria-hidden="true" focusable="false"
        fill="none" stroke="#332343" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <defs>
          <path :id="id + '-shine'" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z" fill="#ffd35f" stroke-width="1.7" />
          <g :id="id + '-sweet'" stroke-width="2.1">
            <path d="M-7 0l-9-7-2 6 2 7 9-4M6-1l12-7-2 8 1 6L6 1" fill="#ffb5b2" />
            <circle r="9" fill="#ff7154" />
            <path d="M-5 6q8-14 10-12M2 6l4-5" stroke="#fff0bd" stroke-width="3" />
          </g>
          <g :id="id + '-bat'" fill="#57427f" stroke-width="2">
            <path d="M-5-3q-5-7-15-6 4 4 3 11 5-3 11 3M5-3q5-7 15-6-4 4-3 11-5-3-11 3" />
            <path d="m-7-9 4 4h6l4-4c6 23-19 23-14 0Z" />
            <path d="M-3 0v1m6-1v1" stroke="#ffe998" />
          </g>
        </defs>
        <ellipse cx="87" cy="151" rx="35" ry="4" fill="#593e6f" opacity=".22" stroke="none" />
        <g v-if="magic" transform="translate(90 86)">
          <g v-for="(item, i) in charms" :key="i" class="charm"
            :style="{ '--x': item.x + 'px', '--y': item.y + 'px', '--tilt': (i % 2 ? 1 : -1) * 20 + 'deg', animationDelay: i * 45 + 'ms' }">
            <use :href="'#' + id + '-' + item.sprite" />
          </g>
        </g>
        <g class="hovering">
          <g class="spirit">
            <!-- A velvet cape with a scalloped hem. -->
            <path d="M48 94Q25 89 23 61q23 23 65 13t60-21q5 22-21 41 3 19 26 32-21-2-28 8-19-6-31 6-15-11-34-3-11-10-33-7 17-16 21-36Z" fill="#65449a" />
            <path d="M43 121q12-14 12-28m63-3 18 32M30 73q15 9 26 8" stroke="#b790dc" stroke-width="2" />
            <path d="m125 115 2 4 6 2-5 2-2 5-2-5-5-2 5-2Z" fill="#ffcf6b" stroke-width="1.5" />
            <!-- Wavy sheet, sleepy eyes, peach cheeks. -->
            <path d="M44 68C41 5 120-3 129 55c4 23-6 48 7 59 3 8-11 11-19 5-4-3-6-1-10 4-5 8-14 12-25 3-4-3-9-6-15 0-9 12-25 4-24-11 1-14-5-19-13-27-14-14 2-24 14-10Z" fill="#fffaf0" />
            <path d="M113 31c25 21-4 68 19 85q-6 4-13-1-8-6-14 6-8 12-22 1c-10-9-16-3-23 3q-5 5-11-3 8 2 15-8 8-9 22 1 7 4 13-7l8-9c5-4 3-18 3-26q10-13 3-42Z" stroke="none" fill="#e1d9f7" />
            <path d="M53 47q4-13 16-18m5-2 4-1M36 80q-5-4-7-1" stroke="#fff" stroke-width="4" />
            <g fill="#ffa690" stroke="none">
              <ellipse cx="66" cy="71" rx="9" ry="4.5" />
              <ellipse cx="114" cy="67" rx="8" ry="4.5" />
            </g>
            <g v-if="!magic" fill="#332343" stroke="none" class="eyes">
              <ellipse cx="70" cy="58" rx="5" ry="7" />
              <ellipse cx="110" cy="55" rx="5" ry="7" />
              <path stroke="#fff" d="M71 55v.5m40-3.5v.5" />
            </g>
            <path v-else d="M63 62q5-13 14-4m26-2q8-11 13 1" stroke-width="4" />
            <path d="M83 65q7 2 15-2Q92 83 83 65Z" fill="#fe826f" stroke-width="2.5" />
            <!-- Orange collar and moon clasp. -->
            <path d="m43 89 11-6q37 14 72-6l-3 11-30 11-7 1q-31-1-43-11Z" fill="#ee7739" />
            <path d="M92 87q-4 10 8 9-3 10-13 5c-9-6-4-17 5-14Z" fill="#ffd464" stroke-width="2" />
            <g class="wand">
              <path d="m125 101 22-54" stroke-width="8" />
              <path d="m125 101 22-54" stroke-width="3" stroke="#f19752" />
              <path class="tip" d="m151 26 4 11 12 3-9 8 1 11-11-6-10 5 2-12-8-9 13-1Z" fill="#ffcc54" />
              <path d="m146 40 4-1 1-4" stroke="#fff9c3" stroke-width="2.5" />
              <path d="M112 92c-4-9 13-21 21-10q6 11-14 15" fill="#fffaf0" />
            </g>
          </g>
        </g>
        <use :href="'#' + id + '-shine'" x="33" y="34" />
        <use :href="'#' + id + '-shine'" x="161" y="88" />
        <path d="M15 105h10m-5-5v10m102-94h8m-4-4v8M15 45h6m-3-3v6" stroke="#f28c3f" stroke-width="2.6" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.farewell {
  position: relative;
  overflow: clip;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(32px, 4vw, 64px) 0 clamp(48px, 4.8vw, 92px);
  gap: 1.25rem;
  background: linear-gradient(var(--paper), var(--sky) 48%, var(--horizon) 94%);
}
p {
  position: relative;
  font: italic 510 clamp(1.6rem, 2.8vw, 2.5rem)/1.3 var(--serif);
  text-align: center;
  text-wrap: balance;
  max-width: 90%;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.05rem, 2.05vw, 1.875rem); font-weight: 600; }
.ghost-friend {
  position: relative;
  width: clamp(132px, 12vw, 182px);
  border-radius: 48%;
  line-height: 0;
  touch-action: manipulation;
  user-select: none;
}
svg { display: block; width: 100%; overflow: visible; pointer-events: none; }
.ghost-friend:is(:hover, :focus-visible, .magic) .tip { filter: drop-shadow(0 0 8px #ffb832); }
.charm { transform: translate(var(--x), var(--y)) rotate(var(--tilt)); }
@media (max-width: 560px) {
  .ghost-friend { width: clamp(96px, 30vw, 132px); }
  .farewell { gap: 1rem; padding-bottom: 42px; }
}
@media (prefers-reduced-motion: no-preference) {
  .hovering { transform-origin: center; animation: drift 3.2s ease-in-out infinite; }
  .eyes { transform-origin: 90px 57px; animation: blink 4.7s infinite; }
  .wand { transform-origin: 117px 90px; animation: wag 3.2s ease-in-out infinite; }
  .magic .spirit { transform-origin: center; animation: cheer .76s var(--ease); }
  .charm { animation: surprise 1.5s ease-in-out both; }
}
@keyframes drift { 50% { transform: translateY(-7px) rotate(3deg); } }
@keyframes blink { 40%, 46% { transform: scaleY(1); } 43% { transform: scaleY(.04); } }
@keyframes wag { 24%, 45% { transform: rotate(-6deg); } 33% { transform: rotate(6deg); } }
@keyframes cheer {
  18% { transform: translateY(5px) scale(1.06,.93); }
  55% { transform: translateY(-12px) scale(.96,1.04) rotate(-8deg); }
}
@keyframes surprise {
  0% { transform: scale(0); }
  42% { transform: translate(var(--x), var(--y)) rotate(var(--tilt)); }
  65% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) translateY(-32px) rotate(15deg) scale(.6); }
}
</style>
