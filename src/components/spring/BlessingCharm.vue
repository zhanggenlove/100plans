<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ design: number }>()
const id = useId()
</script>

<template>
  <svg viewBox="0 0 200 116" fill="none" stroke="#702519" stroke-linecap="round" stroke-linejoin="round"
    stroke-width="2.1" aria-hidden="true">
    <defs>
      <g :id="id+'-petal'">
        <path d="M-7-9C-18-34 16-36 9-10C30-22 39 5 14 6C34 21 8 37 0 15C-8 36-32 23-14 5C-36 6-34-22-7-9Z" fill="currentColor" />
        <g stroke="#fff0b0" stroke-width="1.8">
          <path v-for="i in 10" :key="i" :transform="'rotate('+i*36+')'" d="M0 0V-12" />
        </g>
        <circle r="6" fill="#ffbc37"/>
      </g>
    </defs>
    <circle cx="100" cy="58" r="49" fill="#ffe5a2" opacity=".52" stroke="none" />
    <path d="M16 66Q17 77 25 78Q17 79 16 90Q15 79 7 78Q15 77 16 66M170 14Q171 24 178 25Q171 26 170 36Q169 26 162 25Q169 24 170 14" fill="#ffbc25" stroke-width="1.5" />
    <circle cx="39" cy="23" r="3" fill="#f9aa26" stroke-width="1.4" />
    <circle cx="174" cy="73" r="3" fill="#e65537" stroke-width="1.4" />
    <g v-if="design === 0">
      <path d="M68 50Q90 6 119 20L124 43M80 78Q89 110 117 90L108 74" fill="#f57939" />
      <path d="M133 58Q154 24 175 42Q151 54 162 91Q141 88 133 66" fill="#eb472c" />
      <path d="M39 66Q52 27 92 34Q117 36 143 61Q89 116 39 74L44 70Z" fill="#f74b31" />
      <path d="M132 54L125 71M136 58L132 66M82 35Q94 57 78 86" />
      <path d="M89 61q21-20 24 0q-4-4-24 0Z" fill="#ffbe4a" />
      <g stroke="#ffc158" stroke-width="2.5">
        <path d="M94 42q6 8-2 10m14-7q4 5-1 8m10 2q6 6 0 9M90 72q9 6-1 10m13-16q7 6 0 10m15-8 6-6" />
        <path d="M146 52l11-7m-8 26 7 10"/>
      </g>
      <circle cx="62" cy="58" r="11" fill="#fff7dc" /><circle cx="60" cy="58" r="5" fill="#60221e" />
      <path d="M33 95q4-4 10 0t10 0t10 0M127 100q4-4 10 0t10 0t10 0" stroke="#288374"/>
    </g>
    <g v-else-if="design === 1">
      <path d="M50 42C19 76 59 110 91 91C117 73 103 25 71 34Q57 32 50 42Z" fill="#ffae1b" />
      <path d="M72 35Q54 6 32 25Q49 40 72 35M73 35Q86 7 104 12Q108 33 73 35" fill="#358877" />
      <path d="M67 39L76 38M70 37L73 24M98 55Q110 42 128 44" />
      <path d="M91 74C97 32 164 35 158 77Q157 104 123 105C102 106 87 90 91 74Z" fill="#ff802b" />
      <path d="M123 47Q122 22 151 23Q146 45 123 47Z" fill="#55a35e" />
      <path d="M117 49L127 48M122 48L120 36M61 72q5 6 10 0M113 81q6 7 12 0" />
      <path d="M53 65v1m25-1v1M106 74v1m27-1v1" stroke-width="5" />
      <path d="M50 55L55 50M104 63Q107 59 112 57" stroke="#ffed9a" stroke-width="5"/>
    </g>
    <g v-else-if="design === 2">
      <path d="M37 95L77 69L77 44M68 73L122 57L148 38M95 63L135 73L157 69" stroke="#653523" stroke-width="5" />
      <path d="M65 76Q40 75 33 50Q58 49 65 76M109 70Q143 74 145 95Q114 94 109 70" fill="#479980" />
      <use :href="'#'+id+'-petal'" transform="translate(75 47) rotate(26)" color="#ed4533" />
      <use :href="'#'+id+'-petal'" transform="translate(126 40) rotate(-23) scale(.8)" color="#ff866d" />
      <use :href="'#'+id+'-petal'" transform="translate(94 81) scale(.77)" color="#fdad31" />
      <use :href="'#'+id+'-petal'" transform="translate(149 68) scale(.4)" color="#e5493a" />
    </g>
    <g v-else>
      <path d="M100 7V18M100 83V108" stroke-width="3.5" />
      <rect x="82" y="16" height="65" width="36" rx="4" fill="#ffbb36" />
      <path d="M100 21C39 18 39 78 99 76C158 78 160 19 100 21Z" fill="#ce2f20" />
      <path d="M100 21C57 22 62 77 99 76C139 77 141 21 100 21Z" fill="#f24e2f" stroke="#ffd55b" />
      <path d="M100 28L120 48L100 68L80 48Z" fill="#ffde7b" />
      <text x="100" y="55" text-anchor="middle" font-size="18" font-weight="bold" fill="#b32715" stroke="none">福</text>
      <path d="M100 94V108M96 94L94 107M104 94L106 107" stroke="#e44223" stroke-width="3.5" />
      <circle cx="100" cy="88" r="5" fill="#ffca3e" />
      <use :href="'#'+id+'-petal'" transform="translate(46 74) scale(.45)" color="#ff8a63" />
      <use :href="'#'+id+'-petal'" transform="translate(153 34) scale(.35)" color="#ed442c" />
    </g>
  </svg>
</template>
