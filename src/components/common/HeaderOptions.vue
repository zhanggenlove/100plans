<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { Check, ChevronDown, Globe2, Monitor, Moon, Sun } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import { scenes } from '@/components/holiday/scenes'
import { holidays, useSeasonStore, type Holiday } from '@/stores/season'

const props = defineProps<{ type: 'language' | 'theme' }>()
const emit = defineEmits<{ seasonChanged: [] }>()
const { locale, t } = useI18n()
const app = useAppStore()
const season = useSeasonStore()
const router = useRouter()
const route = useRoute()
const trigger = ref<HTMLButtonElement>()
const opened = ref(false)
const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '简体中文', short: '中文' },
  { code: 'ja', label: '日本語', short: 'JA' },
]
const modes = { light: Sun, dark: Moon, system: Monitor }
const selected = computed(() => props.type === 'theme' ? app.themeMode : locale.value)

function changeSeason(holiday: Holiday) {
  season.toggle(holiday)
  if (holidays.some(id => id === route.query.holiday)) {
    router.replace({ query: { ...route.query, holiday: undefined }, hash: route.hash })
  }
  close()
  emit('seasonChanged')
}

function changeLanguage(code: string) {
  close()
  if (locale.value === code) return
  const path = route.params.locale ? route.path.replace(/^\/[^/]+/, '/' + code) : '/' + code
  router.push({ path, query: route.query, hash: route.hash })
}
function close() {
  opened.value = false
  trigger.value?.focus({ preventScroll: true })
}
function onFocusOut(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) opened.value = false
}
</script>

<template>
  <div class="options" @focusout="onFocusOut" @keydown.esc.stop="close">
    <button ref="trigger" class="tool" :aria-label="t('nav.' + type)" :title="t('nav.' + type)"
      :aria-expanded="opened" @click="trigger?.focus(); opened = !opened">
      <template v-if="type === 'language'">
        <Globe2 :size="18" />{{ languages.find(l => l.code === locale)?.short }}<ChevronDown :size="13" />
      </template>
      <template v-else>
        <Moon class="hidden dark:block" :size="20" />
        <Sun class="dark:hidden" :size="20" />
      </template>
    </button>
    <Transition name="drop">
      <div v-if="opened" class="dropdown" @pointerdown.prevent>
        <template v-if="type === 'theme'">
          <div class="modes">
            <button v-for="(icon, mode) in modes" :key="mode" :aria-pressed="selected === mode"
              @click="app.setTheme(mode); close()">
              <component :is="icon" :size="16" />{{ t('theme.' + mode) }}
              <Check v-if="selected === mode" class="ml-auto" :size="15" />
            </button>
          </div>
          <div class="season">
            <button v-for="id in holidays" :key="id" role="switch" :aria-checked="season.active === id" @click="changeSeason(id)">
              <component :is="scenes[id].icon" :size="16" />
              {{ t(id + (season.scheduled === id ? '.theme' : '.preview')) }}
              <span class="switch" aria-hidden="true" />
            </button>
          </div>
        </template>
        <template v-else>
          <button v-for="l in languages" :key="l.code" :aria-pressed="selected === l.code"
            :lang="l.code" @click="changeLanguage(l.code)">
            {{ l.label }}<Check v-if="selected === l.code" class="ml-auto" :size="15" />
          </button>
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.options { position: relative; }
.dropdown {
  position: absolute;
  top: calc(100% + 9px);
  right: 0;
  min-width: 154px;
  max-height: calc(100dvh - var(--header-height) - 16px);
  overflow-y: auto;
  padding: 5px;
  z-index: 2;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--elevation);
  border-radius: 15px;
  transform-origin: 85% top;
}
.dropdown button {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  font-size: 14px;
  border-radius: 10px;
  transition: background-color .2s;
}
.dropdown button:hover { background: var(--soft); }
.dropdown button[aria-pressed=true] { color: var(--accent); font-weight: 600; }
.season { margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--line); white-space: nowrap; }
.season button { min-width: 11.75rem; }
.switch {
  display: flex;
  margin-left: auto;
  width: 30px;
  border-radius: 20px;
  background: var(--muted);
  padding: 3px;
  transition: background-color .22s;
}
.switch::before {
  content: '';
  width: 12px;
  height: 12px;
  border-radius: 100%;
  background: var(--paper);
  transition: transform .32s var(--ease);
}
[aria-checked=true] .switch { background: var(--holiday-ink); }
[aria-checked=true] .switch::before { transform: translateX(12px); }
.drop-enter-active, .drop-leave-active { transition: opacity .2s, transform .25s var(--ease); }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-5px) scale(.97); }
@media (max-width: 760px) {
  .dropdown {
    top: auto;
    bottom: calc(100% + 6px);
    transform-origin: 85% bottom;
    max-height: min(282px, 100dvh - var(--header-height) - 76px);
  }
  .dropdown button { padding-block: 8px; }
  .season button { padding-block: 6px; line-height: 20px; }
  .modes { display: flex; }
  .modes button { justify-content: center; gap: 4px; font-size: 12px; padding: 7px 4px; white-space: nowrap; }
  .modes button[aria-pressed=true] { background: var(--soft); }
  .modes .ml-auto { display: none; }
}
</style>
