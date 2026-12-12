<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { downloadPng } from '../holiday/downloadPng'
import Brocade from './Brocade.vue'

const props = defineProps<{ fabric: number; wish: number; tied: boolean }>()
const id = useId()
const art = ref<SVGSVGElement>()
const pouch = 'M48 133Q48 126 54 120L91 83Q96 78 104 78H196Q204 78 209 83L246 120Q252 126 252 133V373Q252 389 236 389H64Q48 389 48 373Z'
const colors = [
  ['#9f2551', '#e77d9d', '#ffead0'], ['#152255', '#3b629c', '#ffde9a'],
  ['#12564d', '#58a18c', '#fff1ac'], ['#4e3177', '#9c7dbd', '#ffe6bc'],
] as const
const silk = computed(() => colors[props.fabric]!)
const inscription = computed(() => ['家内安全', '良縁成就', '学業成就', '開運招福'][props.wish]!)
const ribbon = 'M148 112C93 34 43 114 94 126Q124 131 152 110C210 35 256 112 207 126Q184 135 149 108M148 109C107 56 65 107 101 115Q122 118 148 109C186 53 233 108 201 115Q181 121 148 109M147 108Q95 127 92 157M151 111Q202 129 207 157'

defineExpose({
  save: () => downloadPng(art.value!, `100Plans-Hanami-${props.fabric+1}-${props.wish+1}.png`, 4),
})
</script>

<template>
  <svg ref="art" xmlns="http://www.w3.org/2000/svg" width="300" height="410" viewBox="0 0 300 410"
    role="img" :aria-label="$t('hanami.fabrics.'+fabric)+' · '+inscription" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id+'-silk'">
        <stop :stop-color="silk[0]"/><stop offset=".26" :stop-color="silk[1]"/>
        <stop offset=".75" :stop-color="silk[1]"/><stop offset="1" :stop-color="silk[0]"/>
      </linearGradient>
      <linearGradient :id="id+'-gold'" x1="0" y1="1" x2=".6" y2="0">
        <stop stop-color="#c08132"/><stop offset=".3" stop-color="#fff4bd"/><stop offset=".6" stop-color="#eeb55a"/><stop offset="1" stop-color="#fff6d0"/>
      </linearGradient>
      <clipPath :id="id+'-shape'"><path :d="pouch"/></clipPath>
      <pattern :id="id+'-thread'" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 4L4 0" stroke="#fffce7" stroke-width=".8"/>
        <path d="M0 0L4 4" stroke="#39172e" stroke-width=".8"/>
      </pattern>
      <path :id="id+'-knot'" :d="ribbon" />
    </defs>
    <g fill="none" stroke-width="9">
      <path d="M136 99C143 63 103 13 150 13S154 60 164 99" stroke="#925535"/>
      <path d="M136 99C143 63 103 13 150 13S154 60 164 99" :stroke="'url(#'+id+'-gold)'" stroke-width="6"/>
    </g>
    <path :d="pouch" :fill="silk[0]" transform="translate(0 5)" stroke="#502738" stroke-width="4"/>
    <path :d="pouch" :fill="'url(#'+id+'-silk)'" stroke="#632839" stroke-width="4"/>
    <g :clip-path="'url(#'+id+'-shape)'">
      <Brocade :fabric="fabric" :ink="silk[2]"/>
      <path :d="pouch" :fill="'url(#'+id+'-thread)'" opacity=".19"/>
      <path :d="pouch" stroke="#61213e" stroke-width="20" opacity=".22" fill="none"/>
      <path :d="pouch" fill="none" :stroke="'url(#'+id+'-gold)'" stroke-width="6"/>
      <path d="M59 131L101 89H199L241 131V369Q241 378 232 378H68Q59 378 59 369Z" stroke="#ffeaaf" fill="none" stroke-width="2.2" stroke-dasharray="4 4"/>
    </g>
    <g transform="translate(150 212)">
      <path d="M-32-65Q-17-65-15-79H15Q17-65 32-65V65Q17 65 15 79H-15Q-17 65-32 65Z"
        :fill="silk[0]" :stroke="'url(#'+id+'-gold)'" stroke-width="5"/>
      <path d="M-26-59Q-13-59-10-73H10Q13-59 26-59V59Q13 59 10 73H-10Q-13 59-26 59Z"
        fill="none" stroke="#ffe8a4" stroke-width="1.2"/>
      <text v-for="(char,i) in inscription" :key="i" :y="-39+i*32" lang="ja" fill="#fff1ba"
        text-anchor="middle" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK JP',serif" font-size="28" font-weight="bold">{{ char }}</text>
    </g>
    <g fill="#452134" stroke="#ffe7a7" stroke-width="3">
      <circle cx="133" cy="108" r="7"/><circle cx="167" cy="108" r="7"/>
      <path d="M132 108H168" stroke-width="6"/>
    </g>
    <g v-if="tied" class="knot" fill="none">
      <use :href="'#'+id+'-knot'" stroke="#633340" stroke-width="12" transform="translate(0 2)"/>
      <use :href="'#'+id+'-knot'" :stroke="'url(#'+id+'-gold)'" stroke-width="9"/>
      <use :href="'#'+id+'-knot'" stroke="#fff8ca" stroke-width="3" stroke-dasharray="2 5"/>
      <g transform="translate(150 110) rotate(45)">
        <rect x="-12" y="-12" width="24" height="24" rx="5" fill="#bd344f" stroke="#713340" stroke-width="3"/>
        <path d="M-12-4H12M-12 5H12M-5-12V12M5-12V12" stroke="#ffe4a2" stroke-width="4"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .knot { transform-origin: 150px 110px; animation: tie .68s var(--ease); }
  @keyframes tie {
    0% { transform: scaleX(.11) scaleY(.4); opacity: .1; }
    62% { transform: scaleX(1.1) scaleY(.94); }
  }
}
</style>
