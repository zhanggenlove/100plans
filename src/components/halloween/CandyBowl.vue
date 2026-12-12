<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

defineEmits<{ choose: [index: number] }>()
const { t } = useI18n()
const bowl = ref<HTMLElement>()
const flavors = ['orange', 'grape', 'apple'] as const
onMounted(() => bowl.value?.querySelector('button')?.focus({ preventScroll: true }))
</script>

<template>
  <div ref="bowl" class="bowl">
    <svg class="bat" viewBox="0 0 90 50" fill="#392445" stroke="#25192e" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">
      <path d="M33 20Q20 6 2 12L5 15Q13 18 12 26Q23 21 26 33L35 31Q45 46 55 31L64 33Q69 22 78 26Q77 18 88 12Q70 7 57 20L55 8L48 15H42L34 8Z" />
      <path d="M37 16L37 13L40 16M51 16L53 13V16" stroke="#e59791" />
      <path d="M37 23H39M51 23H53" stroke="#ffda87" stroke-width="4" stroke-linecap="round" />
      <path d="M42 27Q45 31 48 27" stroke="#fff2d1" fill="none" stroke-linecap="round" />
      <path d="M9 33L12 38L18 39L12 41L10 47L8 41L3 39L8 38ZM69 1L71 4L75 5L71 7L70 12L68 7L64 6L68 4Z" stroke="none" fill="#ffac32" />
    </svg>
    <h2>{{ t('halloween.choose') }}</h2>
    <p>{{ t('halloween.hint') }}</p>
    <div class="sweets">
      <button v-for="(flavor, i) in flavors" :key="flavor" :class="flavor"
        type="button" :autofocus="i === 0" @click="$emit('choose', i)">
        <svg fill="var(--candy)" stroke="#362142" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"
          viewBox="0 0 108 90" aria-hidden="true">
          <g :transform="'rotate('+[-22,10,26][i]+' 54 46)'">
            <path d="M35 39L8 25L10 36L5 45L9 53L6 65L34 54ZM74 39L99 25L97 36L103 45L98 53L100 65L74 54Z" />
            <path d="M21 42L32 46L19 51M89 42L76 46L88 51" fill="none" />
            <circle cx="54" cy="45" r="26" />
            <g fill="#fff2d6" stroke="none">
              <path d="M33 31Q51 35 64 22L72 28Q50 42 29 38ZM30 53Q60 50 77 35L78 43Q57 60 33 59Z" opacity=".45" />
              <path d="M37 30Q42 23 52 24Q54 29 40 34Q36 35 37 30Z" />
            </g>
            <g fill="#342138">
              <ellipse cx="44" cy="44" rx="2" ry="3" />
              <ellipse cx="64" cy="44" rx="2" ry="3" />
              <path v-if="i === 1" d="M50 49Q54 60 58 49Z" />
              <path v-else d="M49 49Q54 55 59 49" fill="none" />
            </g>
            <path d="M39 51h3M66 51h3" stroke="#fd7584" stroke-width="4" />
          </g>
        </svg>
        {{ t('halloween.' + flavor) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.bowl { padding: 4px 0 22px; animation: appear .36s var(--ease); }
.bat { width: 84px; margin: 0 auto 14px; }
h2 { font: 560 35px/1.25 var(--serif); letter-spacing: -.04em; text-wrap: balance; }
h2:not(:lang(en)) { font-size: clamp(20px, 6vw, 26px); font-weight: 700; }
p { font-size: 14px; margin-top: 10px; color: var(--muted); text-wrap: balance; }
.sweets { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin: 20px -10px 0; }
button { font-weight: 580; font-size: 14px; border-radius: 20px; min-width: 0; padding-bottom: 12px; }
.orange { --candy: #ffab38; }
.grape { --candy: #ba91ef; }
.apple { --candy: #92d688; }
button svg { width: 100%; transition: transform .44s var(--ease); filter: drop-shadow(0 5px 4px #5223541f); }
button:hover svg, button:focus-visible svg { transform: translateY(-8px) rotate(-7deg) scale(1.08); }
button:hover { color: var(--accent); }
button:active svg { transform: scale(.93); }
@keyframes appear { from { opacity: 0; transform: translateY(7px); } }
</style>
