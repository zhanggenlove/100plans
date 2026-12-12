<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { X, ZoomIn, ZoomOut } from 'lucide-vue-next'

const { t } = useI18n()
const dialog = ref<HTMLDialogElement>()
const picture = ref<HTMLButtonElement>()
const photo = ref<{ src: string, alt: string }>()
const expanded = ref(false)

function open(image: HTMLImageElement) {
  expanded.value = false
  photo.value = { src: image.src, alt: image.alt }
  dialog.value?.showModal()
}

async function zoom(event?: MouseEvent) {
  const box = picture.value
  if (!box) return
  const before = box.getBoundingClientRect()
  expanded.value = !expanded.value
  if (!expanded.value) return
  // Keep the selected detail in view, including on wide tablet screenshots.
  const x = event?.detail ? (event.clientX - before.left) / before.width : .5
  const y = event?.detail ? (event.clientY - before.top) / before.height : .5
  await nextTick()
  const panel = dialog.value
  if (panel) panel.scrollTo(box.offsetWidth * x - panel.clientWidth / 2, box.offsetHeight * y - panel.clientHeight / 2)
}

defineExpose({ open })
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="photo?.alt"
    @click.self="dialog?.close()"
    @close="photo = undefined"
  >
    <button class="close" type="button" :aria-label="t('search.close')" @click="dialog?.close()"><X :size="22" /></button>
    <button class="zoom" type="button" :aria-label="t('blog.zoom')" :aria-pressed="expanded" @click="zoom()">
      <component :is="expanded ? ZoomOut : ZoomIn" :size="20" aria-hidden="true" />
    </button>
    <button v-if="photo" ref="picture" class="picture" type="button" :aria-pressed="expanded" @click="zoom">
      <img :src="photo.src" :alt="photo.alt" />
    </button>
  </dialog>
</template>

<style scoped>
dialog {
  position: fixed;
  inset: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  overscroll-behavior: contain;
  overflow: auto;
}
dialog::backdrop { background: #100f0de8; }
dialog[open] { display: flex; }
.close, .zoom {
  position: fixed;
  z-index: 1;
  right: 1rem;
  width: 44px;
  height: 44px;
  padding: 11px;
  background: #211f1ccc;
  border-radius: 50%;
  color: #fff;
}
.close { top: 1rem; }
.zoom { top: 4.25rem; }
.picture { flex: none; margin: auto; cursor: zoom-in; }
.picture[aria-pressed=true] { cursor: zoom-out; }
img { max-width: 94vw; max-height: 92dvh; border-radius: .75rem; animation: zoom .32s var(--ease); }
.picture[aria-pressed=true] img { max-width: none; max-height: none; }
@keyframes zoom { from { opacity: 0; transform: scale(.95); } }
</style>
