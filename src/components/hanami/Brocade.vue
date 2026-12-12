<script setup lang="ts">
import { useId } from 'vue'
import Sakura from './Sakura.vue'

defineProps<{ fabric: number; ink: string }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <pattern :id="id" patternUnits="userSpaceOnUse" width="52" :height="fabric === 1 ? 26 : fabric === 2 ? 30 : 52">
        <g v-if="fabric === 0" fill="none" :stroke="ink" stroke-width="1.4">
          <g v-for="([x,y],i) in [[13,13],[39,39]]" :key="i" :transform="`translate(${x} ${y}) rotate(${i*38})`">
            <path v-for="n in 5" :key="n" :transform="'rotate('+72*n+')'" d="M0 0Q-7-8-2-12L0-10L2-12Q8-9 0 0Z"/>
          </g>
          <path d="M38 5Q38 12 44 13Q38 14 38 21Q38 14 32 13Q38 12 38 5ZM13 32V46M6 39H20"/>
        </g>
        <g v-else-if="fabric === 1" fill="none" :stroke="ink" stroke-width="1.6">
          <g v-for="([x,y],i) in [[26,26],[0,39],[52,39],[26,52]]" :key="i" :transform="`translate(${x} ${y})`">
            <path v-for="r in [26,21,16,11,6]" :key="r" :d="`M-${r} 0a${r} ${r} 0 0 1 ${2*r} 0`"/>
          </g>
        </g>
        <path v-else-if="fabric === 2" d="M0 0L52 30M52 0L0 30M0 0H52M0 30H52M0 0V30M52 0V30M0 15H52M26 0V30M0 0L9 15L0 30M52 0L43 15L52 30M26 0L9 15L26 30L43 15Z"
          fill="none" :stroke="ink" stroke-width="1.2"/>
        <g v-else fill="none" :stroke="ink" stroke-width="1.8">
          <circle v-for="([x,y],i) in [[0,0],[52,0],[0,52],[52,52],[26,26]]" :key="i" :cx="x" :cy="y" r="26"/>
        </g>
      </pattern>
    </defs>
    <rect width="300" height="410" :fill="'url(#'+id+')'" opacity=".35"/>
    <!-- A small embroidered landscape with a different sky on each fabric. -->
    <circle cx="193" cy="305" r="25" fill="#ffcf85" />
    <path d="M38 347L127 312L205 332L253 312V411H39Z" :fill="ink" opacity=".64"/>
    <path d="M36 373Q99 352 137 298L154 295Q195 339 262 352V398H36Z" fill="#426093" stroke="#ffde97" stroke-width="3"/>
    <path d="M137 298L154 295L184 324L158 316L164 326L150 317L142 335L141 318L132 327L131 318L108 333Z" fill="#fff0cd"/>
    <path d="M46 356Q130 345 194 359T266 340V406H32Z" fill="#267881"/>
    <path d="M54 359Q115 343 175 357T255 351M53 373Q168 352 252 368M115 380H177M144 345H182M185 334H239M60 324H103" stroke="#ffdc99" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <g fill="#ffdedf">
      <Sakura transform="translate(78 337) rotate(-9) scale(1.07)"/>
      <Sakura transform="translate(101 353) rotate(35) scale(.7)" fill="#ff9eb3"/>
      <Sakura transform="translate(222 361) scale(.85)"/>
      <Sakura transform="translate(86 178) scale(.68)"/>
      <Sakura transform="translate(212 235) rotate(9) scale(.86)" fill="#ffa3b7"/>
    </g>
    <path d="M73 262Q63 249 74 241L77 246L83 244Q86 255 73 262M206 211Q193 210 196 196L201 198L202 193Q212 198 206 211M96 299Q84 286 92 279L96 283L102 280Q105 294 96 299" fill="#ffd3d2"/>
  </g>
</template>
