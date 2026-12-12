<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { CircleAlert, LoaderCircle, Music, Pause } from 'lucide-vue-next'
import { useHolidayMusic } from '@/composables/useHolidayMusic'
import type { Holiday } from '@/stores/season'
import { scenes } from './scenes'

const props = defineProps<{ holiday: Holiday }>()
const { t } = useI18n()
const { playing, pending, error, toggle } = useHolidayMusic(scenes[props.holiday].music)
const label = computed(() => {
  if (error.value) return t(props.holiday + '.musicRetry')
  if (pending.value) return t(props.holiday + '.musicLoading')
  return t(props.holiday + (playing.value ? '.musicPause' : '.musicPlay'))
})
</script>

<template>
  <button class="tool music-toggle" type="button" :title="label" :aria-label="label"
    :aria-busy="pending" @click="toggle">
    <template v-if="error">
      <CircleAlert :size="19" aria-hidden="true" />
      <span class="issue" role="alert">{{ label }}</span>
    </template>
    <LoaderCircle v-else-if="pending" class="loading" :size="19" aria-hidden="true" />
    <template v-else-if="playing">
      <span class="equalizer" aria-hidden="true"><i v-for="n in 4" :key="n" /></span>
      <Pause class="pause" :size="17" fill="currentColor" aria-hidden="true" />
    </template>
    <Music v-else :size="19" aria-hidden="true" />
  </button>
</template>

<style scoped>
.music-toggle { position: relative; color: var(--accent); }
.issue {
  pointer-events: none;
  position: absolute;
  top: calc(100% + 8px);
  width: max-content;
  max-width: 12rem;
  padding: 8px 12px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: var(--elevation);
  opacity: 0;
}
.music-toggle:is(:hover, :focus) .issue { opacity: 1; }
.pause { display: none; }
.equalizer { display: flex; gap: 2px; align-items: center; height: 19px; }
.equalizer i { width: 3px; height: 60%; border-radius: 4px; background: currentColor; }
.equalizer i:nth-child(2) { height: 100%; animation-delay: -.6s; }
.equalizer i:nth-child(3) { height: 75%; animation-delay: -.2s; }
.equalizer i:nth-child(4) { height: 90%; animation-delay: -.45s; }
@media (hover: hover) {
  .music-toggle:hover .pause { display: block; }
  .music-toggle:hover .equalizer { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .loading { animation: spin .9s linear infinite; }
  .equalizer i { animation: pulse .5s ease-in-out infinite alternate; }
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { to { transform: scaleY(.3); } }
</style>
