<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-vue-next'
import type { ProductScreenshot, ScreenshotType } from '@/types/product'

const props = defineProps<{ screenshots: ProductScreenshot[]; name: string }>()
const emit = defineEmits<{ empty: [] }>()
const { t } = useI18n()

const devices: Record<ScreenshotType, string> = {
  iphone: 'iPhone', ipad: 'iPad', duo: 'iPhone Duo', mac: 'Mac', web: 'Web',
}
const failed = ref(new Set<string>())
const available = computed(() => props.screenshots.filter(s => !failed.value.has(s.url)))
const types = computed(() => [...new Set(available.value.map(s => s.type))])
const activeType = ref(props.screenshots[0].type)
const shots = computed(() => available.value.filter(s => s.type === activeType.value))
const title = computed(() => [props.name, t('product.screenshots'), devices[activeType.value]].join(' · '))

const rail = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)
const dialog = ref<HTMLDialogElement>()
const selected = ref<string>()
const current = computed(() => shots.value.findIndex(s => s.url === selected.value))

// Some older products rely on the App Store CDN. Skip unavailable images.
function skipShot(url: string) {
  const wasOpen = selected.value === url
  failed.value.add(url)
  if (!shots.value.length) {
    dialog.value?.close()
    if (!types.value.length) return emit('empty')
    activeType.value = types.value[0]
  } else if (wasOpen) {
    selected.value = shots.value[0].url
  }
}

function updateBounds() {
  const el = rail.value
  if (!el) return
  atStart.value = el.scrollLeft < 1
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
}

watch(rail, (el, _, onCleanup) => {
  if (!el) return
  const observer = new ResizeObserver(updateBounds)
  observer.observe(el)
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })
watch(shots, updateBounds, { flush: 'post' })

function step(direction: number) {
  const el = rail.value
  const first = el?.children[0]
  const second = el?.children[1]
  if (!el || !first || !second) return
  const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left
  el.scrollBy({ left: direction * distance })
}

function moveFocus(event: KeyboardEvent) {
  const button = event.target as HTMLElement
  const next = event.key === 'ArrowRight' ? button.nextElementSibling : button.previousElementSibling
  if (next instanceof HTMLButtonElement) next.focus()
}

function preview(url: string) {
  selected.value = url
  dialog.value?.showModal()
}

function changeSlide(step: number) {
  const list = shots.value
  selected.value = list[(current.value + step + list.length) % list.length].url
}

let touch: Touch | undefined
function onTouchEnd(event: TouchEvent) {
  if (!touch || event.touches.length) return
  const deltaX = event.changedTouches[0].clientX - touch.clientX
  const deltaY = event.changedTouches[0].clientY - touch.clientY
  if (Math.abs(deltaX) > Math.max(48, Math.abs(deltaY))) changeSlide(deltaX < 0 ? 1 : -1)
  touch = undefined
}

onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <section class="gallery" :aria-label="title">
    <div class="toolbar">
      <div v-if="types.length > 1" class="devices" role="group" :aria-label="t('product.platform')">
        <button
          v-for="type in types" :key="type"
          :aria-pressed="activeType === type"
          @click="activeType = type"
        >{{ devices[type] }}</button>
      </div>
      <span v-else>{{ t('product.screenshots') }}</span>
      <div v-if="!atStart || !atEnd" class="controls">
        <button :disabled="atStart" :aria-label="t('product.prev')" @click="step(-1)">
          <ArrowLeft :size="17" />
        </button>
        <button :disabled="atEnd" :aria-label="t('product.next')" @click="step(1)">
          <ArrowRight :size="17" />
        </button>
      </div>
    </div>
    <div
      :key="activeType"
      ref="rail"
      class="shots"
      :class="activeType"
      @scroll.passive="updateBounds"
      @keydown.left.right.prevent="moveFocus"
    >
      <button
        v-for="(shot, i) in shots"
        :key="shot.url"
        aria-haspopup="dialog"
        @click="preview(shot.url)"
      >
        <img
          :src="shot.url"
          :alt="shot.alt ?? `${title} · ${i + 1} / ${shots.length}`"
          :loading="i < 2 ? 'eager' : 'lazy'"
          decoding="async"
          @error="skipShot(shot.url)"
        />
        <span class="expand"><Maximize2 :size="16" aria-hidden="true" /></span>
      </button>
    </div>
    <dialog
      ref="dialog"
      class="screenshot-dialog"
      :aria-label="title"
      @click.self="dialog?.close()"
      @close="selected = undefined"
      @keydown.stop
      @keydown.left.prevent="changeSlide(-1)"
      @keydown.right.prevent="changeSlide(1)"
      @touchstart.passive="touch = $event.touches.length === 1 ? $event.touches[0] : undefined"
      @touchend.passive="onTouchEnd"
    >
      <button class="close" :aria-label="t('search.close')" autofocus @click="dialog?.close()">
        <X :size="21" />
      </button>
      <img
        v-if="selected"
        :key="selected"
        :src="selected"
        :alt="shots[current]?.alt ?? `${title} · ${current + 1}`"
        @error="skipShot(selected)"
      />
      <div v-if="shots.length > 1" class="controls">
        <button :aria-label="t('product.prev')" @click="changeSlide(-1)"><ArrowLeft :size="20" /></button>
        <span aria-live="polite" aria-atomic="true">{{ current + 1 }} / {{ shots.length }}</span>
        <button :aria-label="t('product.next')" @click="changeSlide(1)"><ArrowRight :size="20" /></button>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.gallery { min-width: 0; }
.toolbar, .devices, .controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.toolbar {
  justify-content: space-between;
  margin-bottom: 16px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
  min-height: 36px;
}
.devices { gap: clamp(10px, 1.6vw, 24px); }
.devices button {
  padding-block: 9px;
  position: relative;
  transition: color .25s;
}
.devices button::after {
  content: '';
  position: absolute;
  background: var(--accent);
  height: 2px;
  inset: auto 0 1px;
  transform: scaleX(0);
  transition: transform .35s var(--ease);
}
.devices button:hover, .devices button[aria-pressed=true] { color: var(--ink); }
.devices button[aria-pressed=true]::after { transform: scaleX(1); }
.controls button, .close {
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  color: var(--ink);
  transition: background-color .25s, color .25s, opacity .25s;
}
.controls button:disabled { cursor: default; opacity: .35; }
.controls button:hover:enabled, .close:hover {
  background: var(--ink);
  color: var(--paper);
}
.shots {
  --gap: clamp(10px, 1.25vw, 16px);
  display: flex;
  gap: var(--gap);
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  overflow-x: auto;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
  animation: slide-in .5s var(--ease) both;
}
.shots::-webkit-scrollbar { display: none; }
.shots button {
  position: relative;
  flex: 0 0 100%;
  min-width: 0;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 16px;
  background: var(--soft);
  scroll-snap-align: start;
  cursor: zoom-in;
  outline-offset: -3px;
}
.shots button::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid color-mix(in srgb, var(--ink) 9%, transparent);
}
.shots.iphone button {
  flex-basis: max(174px, (100% - 2 * var(--gap)) / 3);
  aspect-ratio: 9 / 19.56;
}
.shots.ipad button {
  flex-basis: min(100%, max(248px, (100% - var(--gap)) / 2));
  aspect-ratio: 3 / 4;
}
.shots.duo button { aspect-ratio: 2853 / 2007; }
.shots img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.expand {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 10px;
  border-radius: 100%;
  background: var(--ink);
  color: var(--paper);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .25s, transform .35s var(--ease);
}
.shots button:is(:hover,:focus-visible) .expand { opacity: 1; transform: none; }
.screenshot-dialog {
  --ink: #fffcf8;
  --paper: #26231e;
  --line: #fffcf844;
  position: fixed;
  inset: 0;
  margin: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  border: 0;
  color: var(--ink);
  background: transparent;
  overscroll-behavior: contain;
}
.screenshot-dialog::backdrop { background: #100f0dee; }
.screenshot-dialog[open] { display: grid; place-items: center; }
.screenshot-dialog img {
  max-height: calc(100dvh - 146px);
  max-width: 94vw;
  border-radius: 10px;
  animation: slide-in .3s var(--ease);
}
.screenshot-dialog button { width: 44px; height: 44px; }
.close { position: absolute; top: 16px; right: 20px; }
.screenshot-dialog .controls {
  position: absolute;
  bottom: 16px;
  gap: 20px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
@keyframes slide-in {
  from { transform: translateY(8px); opacity: 0; }
}
@media (max-width: 360px) {
  .toolbar { flex-wrap: wrap; font-size: 12px; }
}
</style>
