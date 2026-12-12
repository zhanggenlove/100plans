<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowLeftRight, ChevronDown } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/types/product'
import { platforms } from './platforms'

const { t, locale } = useI18n()
const labels = computed(() => ({
  en: { roles: ['From', 'To'], swap: 'Swap platforms', demo: 'Playlist transfer preview' },
  zh: { roles: ['来源平台', '目标平台'], swap: '交换平台', demo: '歌单迁移演示' },
  ja: { roles: ['移行元', '移行先'], swap: '移行元と移行先を入れ替える', demo: 'プレイリスト移行のデモ' },
})[locale.value as Locale])

const pair = ref([0, 1])
const progress = ref(0)
let frame = 0

function preview() {
  cancelAnimationFrame(frame)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 100
    return
  }
  const start = performance.now()
  function advance(now: number) {
    progress.value = Math.max(0, Math.min(100, Math.floor((now - start) / 40)))
    if (progress.value < 100) frame = requestAnimationFrame(advance)
  }
  frame = requestAnimationFrame(advance)
}

function swap() {
  pair.value.reverse()
  preview()
}

function select(side: number, event: Event) {
  const index = Number((event.target as HTMLSelectElement).value)
  if (index === pair.value[1 - side]) return swap()
  pair.value[side] = index
  preview()
}

onMounted(preview)
onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="deck" :class="{ moving: progress < 100 }">
    <div class="face" aria-hidden="true">
      <svg viewBox="0 0 560 284" width="100%" fill="none">
        <rect x="1" y="1" width="558" height="282" rx="20" fill="#eae4d9" stroke="#262422" stroke-width="2" />
        <rect x="7" y="7" width="546" height="270" rx="15" stroke="#262422" opacity=".36" />
        <path d="M8 181H552V225H8Z" fill="#e94f30"/>
        <path d="M8 232H552M8 239H552" stroke="#e94f30" stroke-width="4"/>
        <g v-for="x in [24, 536]" :key="x" :transform="`translate(${x} 0)`" stroke="#262422">
          <circle v-for="y in [24, 260]" :key="y" :cy="y" r="5" />
          <path d="M-2.5 21.5L2.5 26.5M-2.5 262.5L2.5 257.5"/>
        </g>
        <g transform="translate(280 142)">
          <rect x="-36" y="-68" width="72" height="92" rx="5" fill="#272625"/>
          <path d="M-23 -52H23M-23 -43H23M-23 -34H23" stroke="#eae4d9" stroke-width="1" opacity=".48"/>
          <path class="needle" d="M0 -17L13 -49" stroke="#ff723b" stroke-width="2.5"/>
          <circle cy="-17" r="4" fill="#d8d0be"/>
          <g stroke="#fef9ee" stroke-width="2">
            <path d="M-24 4H24M17 -3L24 4L17 11"/>
          </g>
        </g>
        <g v-for="x in [128, 432]" :key="x" :transform="`translate(${x},142)`">
          <circle r="108" cy="4" fill="#29251e" opacity=".24"/>
          <circle r="107" fill="#22211f" stroke="#171614" stroke-width="3"/>
          <circle v-for="r in 19" :key="r" :r="46 + r * 3" stroke="#605e57" stroke-width=".85" :opacity="r % 4 ? .5 : .9" />
          <g class="vinyl">
            <path d="M-94 -48A106 106 0 0 1 -58 -88L58 88A106 106 0 0 1 94 48Z" fill="#fff" opacity=".09"/>
            <path d="M38 -98A106 106 0 0 1 52 -92L-52 92A106 106 0 0 1 -38 98Z" fill="#fff" opacity=".07"/>
            <circle r="101" stroke="#ddd7c8" stroke-width="2" stroke-dasharray="1 8" opacity=".75"/>
          </g>
          <circle r="47" fill="#f9f5ed" stroke="#151515" stroke-width="3"/>
          <circle r="41" stroke="#272625" stroke-opacity=".62"/>
        </g>
      </svg>
      <div v-for="(index, side) in pair" :key="index" class="label" :class="{ right: side === 1 }">
        <img :src="`/images/platforms/${platforms[index].logo}.png`" class="app-icon" alt="" />
      </div>
    </div>
    <div class="routing">
      <label v-for="(index, side) in pair" :key="side">
        <span>{{ labels.roles[side] }}</span>
        <span class="value">{{ t(`ms.platform${platforms[index].key}`) }} <ChevronDown :size="15" /></span>
        <select :value="index" :aria-label="labels.roles[side]" @change="select(side, $event)">
          <option v-for="(item, i) in platforms" :key="item.key" :value="i">{{ t(`ms.platform${item.key}`) }}</option>
        </select>
      </label>
      <button type="button" :aria-label="labels.swap" :title="labels.swap" @click="swap">
        <ArrowLeftRight :size="19" />
      </button>
    </div>
    <div class="progress">
      <span>{{ labels.demo }}</span>
      <div class="track" aria-hidden="true"><div :style="{ transform: `scaleX(${progress / 100})` }" /></div>
      <span>{{ progress }}%</span>
    </div>
  </div>
</template>

<style scoped>
.deck {
  overflow: hidden;
  border-radius: 25px;
  padding: clamp(15px, 2vw, 28px);
  border: 1px solid var(--line);
  background: var(--soft);
}
.face { position: relative; filter: drop-shadow(0 5px 0 rgb(31 27 17 / 16%)); }
.label {
  position: absolute;
  top: 50%;
  left: 22.86%;
  width: 10.7%;
  translate: -50% -50%;
  transition: left .55s var(--ease);
}
.label.right { left: 77.14%; }
.label img { width: 100%; aspect-ratio: 1; }
.moving .vinyl { animation: spin 4s ease-in-out forwards; }
.needle { transform-origin: 0 -17px; }
.moving .needle { animation: meter .5s alternate infinite; }
@keyframes spin { to { transform: rotate(720deg); } }
@keyframes meter { to { transform: rotate(-46deg); } }
.routing {
  display: grid;
  grid-template-columns: 1fr 44px 1fr;
  align-items: center;
  gap: 12px;
  margin-block: 24px 18px;
}
.routing label {
  position: relative;
  display: grid;
  text-align: center;
  gap: 4px;
  padding-block: 5px;
  color: var(--muted);
  font-size: 12px;
  border-radius: 10px;
  transition: background-color .2s;
}
.routing label:last-of-type { grid-column: 3; }
.routing label:hover, .routing button:hover { background-color: var(--surface); }
.routing label:focus-within { outline: 2px solid var(--accent); }
.routing .value {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  font-size: clamp(14px, 1.28vw, 17px);
  color: var(--ink);
  font-weight: 600;
}
.value svg { flex-shrink: 0; }
.routing select, .routing button { cursor: pointer; }
.routing select { opacity: 0; position: absolute; inset: 0; width: 100%; height: 100%; }
.routing button {
  grid-area: 1 / 2;
  border-radius: 100%;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  height: 44px;
  transition: background-color .25s, transform .45s var(--ease);
}
.routing button:hover { transform: rotate(180deg); }
.progress { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--muted); }
.progress span:last-child { min-width: 4ch; text-align: right; font-variant-numeric: tabular-nums; }
.track { height: 3px; flex: 1; background: var(--line); }
.track div { background: var(--accent); height: 100%; transform-origin: left; }
@media (max-width: 500px) {
  .routing { gap: 6px; }
  .routing .value { font-size: 12px; gap: 2px; }
}
@media (prefers-reduced-motion: reduce) {
  .moving .vinyl, .moving .needle { animation: none; }
  .routing button:hover { transform: none; }
}
</style>
