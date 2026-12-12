<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/types/product'

const { t, locale } = useI18n()
const active = ref(0)
const dialog = ref<HTMLDialogElement>()
const rail = ref<HTMLDivElement>()
const labels = computed(() => ({
  en: {
    tabs: ['Eyes', 'Arms', 'Break plans', 'Smart pause', 'Posture', 'Break screen', 'Dashboard'],
    plan: 'Flexible Break Plans',
    wellness: 'Set separate reminders for blinking and sitting up straight. Adjust the interval and choose how each reminder appears on your screen.',
  },
  zh: {
    tabs: ['护眼', '护手', '休息计划', '智能暂停', '坐姿', '休息画面', '数据看板'],
    plan: '灵活的休息计划',
    wellness: '眨眼和坐姿可以分别设置提醒。调整提醒间隔，选择适合自己的显示方式。',
  },
  ja: {
    tabs: ['目のケア', '腕のケア', '休憩プラン', '自動停止', '姿勢', '休憩画面', 'ダッシュボード'],
    plan: '柔軟な休憩プラン',
    wellness: 'まばたきと姿勢のリマインダーを別々に設定できます。間隔や画面への表示方法も調整できます。',
  },
})[locale.value as Locale])

const screens = computed(() => [
  {
    file: '01_eye_guard',
    title: t('zzzappy.eyeTitle'),
    caption: t('zzzappy.eyeSubtitle'),
    description: t('zzzappy.eyeDesc'),
    items: ['eyeF1', 'eyeF2', 'eyeF3', 'eyeF4'],
  },
  {
    file: '02_arm_guard',
    title: t('zzzappy.armTitle'),
    caption: t('zzzappy.armSubtitle'),
    description: t('zzzappy.armDesc'),
    items: ['armD1', 'armD2', 'armD3', 'armD4', 'armD5'],
    note: t('zzzappy.armPresets'),
  },
  {
    file: '03_break_plan',
    title: labels.value.plan,
    caption: t('zzzappy.moreF6'),
    description: t('zzzappy.faq4a'),
    items: ['eyeF2', 'eyeF3', 'eyeF4'],
  },
  {
    file: '04_smart_pause',
    title: t('zzzappy.pauseTitle'),
    caption: t('zzzappy.pauseSubtitle'),
    description: t('zzzappy.pauseDesc'),
    items: ['pauseMeeting', 'pauseVideo', 'pauseCalendar', 'pauseGaming', 'pauseFocus', 'pauseIdle'],
  },
  {
    file: '05_wellness',
    title: t('zzzappy.moreF5'),
    caption: t('zzzappy.moreF5d'),
    description: labels.value.wellness,
  },
  {
    file: '06_break_screen',
    title: t('zzzappy.breakTitle'),
    caption: t('zzzappy.breakSubtitle'),
    description: t('zzzappy.breakDesc'),
  },
  {
    file: '07_dashboard',
    title: t('zzzappy.dashTitle'),
    caption: t('zzzappy.dashSubtitle'),
    description: t('zzzappy.dashDesc'),
    note: t('zzzappy.dashPrivacy'),
  },
])
const current = computed(() => screens.value[active.value])
const src = computed(() => `/images/screenshots/zzzappy/${locale.value}/${current.value.file}.png`)

function show(index: number, focus = false) {
  const count = screens.value.length
  active.value = (index + count) % count
  const bar = rail.value
  if (!bar) return
  const tab = bar.children[active.value] as HTMLElement
  if (focus) tab.focus({ preventScroll: true })
  bar.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - bar.clientWidth / 2
}
</script>

<template>
  <section class="spread">
    <header>
      <h2>{{ t('product.screenshots') }}</h2>
      <div class="controls">
        <button type="button" :aria-label="t('product.prev')" @click="show(active - 1)"><ArrowLeft :size="18" /></button>
        <button type="button" :aria-label="t('product.next')" @click="show(active + 1)"><ArrowRight :size="18" /></button>
      </div>
    </header>
    <div
      ref="rail"
      role="tablist"
      class="rail"
      :aria-label="t('product.features')"
      @keydown.left.prevent="show(active - 1, true)"
      @keydown.right.prevent="show(active + 1, true)"
      @keydown.home.prevent="show(0, true)"
      @keydown.end.prevent="show(screens.length - 1, true)"
    >
      <button
        v-for="(name, i) in labels.tabs"
        :id="`tab-${i}`"
        :key="i"
        type="button"
        role="tab"
        aria-controls="preview"
        :aria-selected="active === i"
        :tabindex="active === i ? 0 : -1"
        @click="show(i)"
      >
        {{ name }}
      </button>
    </div>

    <div id="preview" class="columns" role="tabpanel" :aria-labelledby="`tab-${active}`">
      <button class="preview" type="button" aria-haspopup="dialog" @click="dialog?.showModal()">
        <img :key="src" :src="src" width="1200" height="750" :alt="current.title" />
        <span><Maximize2 :size="18" /></span>
      </button>
      <div :key="active" class="text" aria-live="polite">
        <h3>{{ current.title }}</h3>
        <p class="caption">{{ current.caption }}</p>
        <p class="copy">{{ current.description }}</p>
        <ul v-if="current.items">
          <li v-for="key in current.items" :key="key">{{ t(`zzzappy.${key}`) }}</li>
        </ul>
        <p v-if="current.note" class="note">{{ current.note }}</p>
      </div>
    </div>

    <dialog
      ref="dialog"
      :aria-label="t('product.screenshots')"
      @click.self="dialog?.close()"
      @keydown.left.prevent="show(active - 1)"
      @keydown.right.prevent="show(active + 1)"
    >
      <div class="controls">
        <span aria-live="polite">{{ active + 1 }} / {{ screens.length }}</span>
        <button type="button" :aria-label="t('product.prev')" @click="show(active - 1)"><ArrowLeft :size="20" /></button>
        <button type="button" :aria-label="t('product.next')" @click="show(active + 1)"><ArrowRight :size="20" /></button>
        <button type="button" autofocus :aria-label="t('search.close')" @click="dialog?.close()"><X :size="20" /></button>
      </div>
      <img :key="src" :src="src" width="1200" height="750" :alt="current.title" />
    </dialog>
  </section>
</template>

<style scoped>
header, .controls, .rail { display: flex; align-items: center; }
header { justify-content: space-between; gap: 16px; }
.controls { gap: 8px; }
.controls button, .preview span {
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  color: var(--ink);
  border: 1px solid var(--line);
  transition: background-color .25s, color .25s;
}
button { cursor: pointer; }
.controls button:hover { background-color: var(--ink); color: var(--paper); }
.rail {
  position: relative;
  gap: clamp(20px, 3vw, 50px);
  margin-block: 24px 36px;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid var(--line);
}
.rail button {
  padding-block: 14px;
  color: var(--muted);
  font-size: 15px;
  font-weight: 550;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  transition: color .2s, border-color .3s;
  outline-offset: -3px;
}
.rail button[aria-selected=true] { color: var(--ink); border-color: var(--accent); }
.rail button:hover { color: var(--ink); }
.preview { position: relative; cursor: zoom-in; background: var(--soft); border-radius: 18px; }
.preview img { width: 100%; height: auto; border-radius: inherit; }
.preview span { position: absolute; right: 14px; bottom: 14px; background: var(--surface); transition: transform .3s var(--ease); }
.preview:hover span { transform: scale(1.08); }
.text { grid-area: 1 / 1; }
.text h3 { font-family: var(--serif); font-size: clamp(27px, 2.4vw, 36px); font-weight: 500; line-height: 1.15; letter-spacing: -.025em; }
.caption { margin-block: 12px; font-weight: 550; }
ul { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 20px; font-size: 14px; }
li::before { content: '·'; margin-right: 8px; color: var(--accent); font-weight: bold; }
.note { margin-top: 14px; font-size: 14px; color: var(--muted); }
dialog { border: none; padding: 0; margin: auto; background: transparent; width: min(1200px, 95vw); max-width: none; max-height: 96dvh; }
dialog::backdrop { background: rgb(15 13 10 / 88%); }
dialog .controls { width: fit-content; margin-left: auto; margin-bottom: 12px; }
dialog .controls span { color: white; margin-right: 12px; font-variant-numeric: tabular-nums; }
dialog button { background: var(--surface); }
dialog img { display: block; margin-inline: auto; max-height: calc(96dvh - 60px); border-radius: 14px; width: auto; height: auto; max-width: 100%; }
@media (max-width: 920px) {
  .text { grid-area: auto; }
  .rail { margin-block: 14px 24px; }
  .preview span { width: 38px; height: 38px; }
}
@media (prefers-reduced-motion: no-preference) {
  .text, img { animation: turn .42s var(--ease); }
  .rail { scroll-behavior: smooth; }
}
@keyframes turn { from { opacity: .45; transform: translateY(4px); } }
</style>
