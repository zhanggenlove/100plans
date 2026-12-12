<script setup lang="ts">
import { computed, onScopeDispose, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { celebrationYear, countdown } from './clock'

const { t } = useI18n()
const emit = defineEmits<{ midnight: [] }>()
const now = ref(new Date())
const year = computed(() => celebrationYear(now.value))
const left = computed(() => countdown(now.value))
let timer: number

function tick() {
  window.clearTimeout(timer)
  const previous = now.value
  now.value = new Date()
  if (now.value.getFullYear() > previous.getFullYear() && now.value.getTime() - previous.getTime() < 5000) {
    emit('midnight')
  }
  if (left.value && !document.hidden) {
    timer = window.setTimeout(tick, 1000 - now.value.getMilliseconds())
  }
}

tick()
document.addEventListener('visibilitychange', tick)
onScopeDispose(() => {
  window.clearTimeout(timer)
  document.removeEventListener('visibilitychange', tick)
})
</script>

<template>
  <div class="newyear-greeting">
    <time class="year" :datetime="String(year)" :aria-label="String(year)">
      <b v-for="(digit, i) in String(year)" :key="i" aria-hidden="true">{{ digit }}</b>
    </time>
    <template v-if="left">
      <span>{{ t('newyear.countdown') }}</span>
      <span class="countdown" role="timer">
        <template v-if="left.days">{{ t('newyear.days', { n: left.days }) }}&nbsp;</template>{{ left.time }}
      </span>
    </template>
    <span v-else class="welcome">{{ t('newyear.greeting') }}</span>
  </div>
</template>

<style scoped>
.newyear-greeting, .year { display: flex; align-items: center; gap: 2px; }
.newyear-greeting {
  gap: 12px;
  color: var(--holiday-ink);
  font-size: 14px;
  font-weight: 650;
  letter-spacing: .06em;
  text-transform: none;
  white-space: nowrap;
}
.year b {
  color: #fff3c9;
  border-radius: 5px;
  background: linear-gradient(#254367 49%,#0a1728 49% 54%,#173457 54%);
  width: 22px;
  height: 29px;
  font: 660 19px/29px var(--font-sans);
  text-align: center;
  letter-spacing: 0;
  box-shadow: 0 2px 1px #142e4e36;
}
.dark .year b { background: linear-gradient(#ffda81 49%,#de972d 49% 54%,#ffc961 54%); color: #152b49; }
.countdown { font-variant-numeric: tabular-nums; letter-spacing: .025em; }
.welcome { font-size: 16px; animation: welcome .65s ease-out; }
@keyframes welcome { from { opacity: 0; transform: translateY(4px); } }
@media (max-width: 890px) {
  .newyear-greeting { gap: 8px; font-size: 13px; letter-spacing: 0; }
  .year b { width: 19px; font-size: 17px; line-height: 26px; height: 26px; }
}
</style>
