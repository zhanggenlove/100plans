<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Download, RefreshCw, Star, X } from 'lucide-vue-next'
import { downloadPng } from '../holiday/downloadPng'
import ToySticker from './ToySticker.vue'

const { t } = useI18n()
const modal = ref<HTMLDialogElement>()
const sheet = ref<SVGSVGElement>()
const colors = ['#ff86ae', '#41d8ca', '#ffb942', '#729ffa', '#f98465', '#b093ff']
const designs = ref<number[]>([])
const collected = ref(new Set<number>())
const complete = computed(() => collected.value.size === colors.length)
const announcement = ref('')
const saving = ref(false)
const failed = ref(false)

async function play() {
  const pool = colors.map((_, i) => i)
  designs.value = colors.map(() => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]!)
  collected.value.clear()
  announcement.value = ''
  failed.value = false
  await nextTick()
  if (!modal.value?.open) modal.value?.showModal()
  modal.value?.querySelector<HTMLButtonElement>('.bubble')?.focus({ preventScroll: true })
}
defineExpose({ open: play })

async function pop(i: number, design: number, event: MouseEvent) {
  if (collected.value.has(i)) return
  collected.value.add(i)
  announcement.value = t('children.collected', {
    sticker: t('children.stickers.' + design), count: collected.value.size,
  })
  if (complete.value) announcement.value += ' ' + t('children.done')
  if (!event.detail || complete.value) {
    await nextTick()
    modal.value?.querySelector<HTMLButtonElement>('.bubble:enabled, .save')?.focus({ preventScroll: true })
  }
}

async function save() {
  if (!sheet.value || saving.value) return
  saving.value = true
  failed.value = false
  try {
    await downloadPng(sheet.value, '100Plans-Childrens-Day.png', 4)
  } catch {
    failed.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" aria-labelledby="sticker-title" @click.self="modal?.close()">
      <div class="shop">
        <button class="close" type="button" :aria-label="t('search.close')" @click="modal?.close()"><X :size="18"/></button>
        <h2 id="sticker-title">{{ t('children.title') }}</h2>
        <p>{{ t(complete ? 'children.done' : 'children.hint') }}</p>
        <span class="sr-only" role="status">{{ announcement }}</span>
        <div class="board">
          <svg ref="sheet" class="sheet" viewBox="0 0 480 320" width="480" height="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g v-for="(design, i) in designs" :key="i" :transform="`translate(${80+(i%3)*160} ${i<3 ? 80 : 240})`">
              <g v-if="collected.has(i)" class="sticker"><ToySticker :design="design" /></g>
            </g>
          </svg>
          <button v-for="(design, i) in designs" :key="i"
            class="bubble" type="button" :style="{ '--tint': colors[i], '--delay': -i*.85+'s' }"
            :disabled="collected.has(i)" @click="pop(i, design, $event)"
            :aria-label="collected.has(i) ? t('children.stickers.'+design) : t('children.pop', { n: i+1 })">
            <span class="orb">
              <svg viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#21416a" stroke-width="3.4" aria-hidden="true">
                <path d="M16 35Q22 21 37 16M45 14H47M70 81Q78 77 81 70" stroke="white" stroke-width="5" />
                <path d="M16 59Q40 90 87 54Q84 81 51 88Q23 86 16 59Z" fill="#fff" opacity=".46" stroke="none" />
                <path d="M26 56h6m36 0h6" stroke="#ff8897" stroke-width="5.5"/>
                <path v-if="i%3===0" d="M29 48q5-10 10 0M61 48q5-10 10 0M44 53q6 10 12 0" />
                <path v-else-if="i%3===1" d="M33 44v5M67 44v5M41 53q4 8 9 0q5 8 9 0" />
                <path v-else d="M34 44v5M62 43l7 3-7 3M45 52q5 12 10 0Z" fill="#fc857c"/>
              </svg>
            </span>
            <span v-if="collected.has(i)" class="burst" aria-hidden="true">
              <i v-for="n in 9" :key="n" :style="{ rotate: n*40+'deg' }" />
            </span>
          </button>
        </div>
        <div v-if="complete" class="controls">
          <button class="again" type="button" :disabled="saving" @click="play"><RefreshCw :size="16"/>{{ t('children.again') }}</button>
          <button class="save" type="button" :disabled="saving" @click="save"><Download :size="17"/>{{ t('children.save') }}</button>
        </div>
        <div v-else class="stars" aria-hidden="true">
          <Star v-for="i in colors.length" :key="i" :size="21" :class="{ earned: i <= collected.size }" />
          <span>{{ collected.size }} / {{ colors.length }}</span>
        </div>
        <p v-if="failed" role="alert">{{ t('children.failed') }}</p>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog {
  margin: auto;
  width: min(93vw, 464px);
  border-radius: 28px;
  box-shadow: 0 25px 70px #0e305858;
  background: var(--paper);
}
dialog::backdrop { background: #0a214a69; backdrop-filter: blur(9px); }
.shop { position: relative; overflow: clip; padding: 53px 4.3% 20px; text-align: center; }
.shop::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 25px;
  background: repeating-linear-gradient(90deg, #ff6659 0 50%, #fff3cb 50% 100%) left / 13.3333% 100%;
  mask: radial-gradient(ellipse 51% 105% at top, #000 94%, transparent 99%) left / 6.6667% 100%;
}
button { display: flex; justify-content: center; align-items: center; border-radius: 42px; touch-action: manipulation; }
.close { position: absolute; right: 12px; top: 32px; width: 34px; height: 34px; }
h2 { font-size: clamp(21px, 5.9vw, 29px); font-weight: 800; letter-spacing: -.02em; }
h2:lang(ja) { font-size: clamp(15px, 4.6vw, 24px); }
p { color: var(--muted); font-size: clamp(12px, 3.65vw, 15px); margin-top: 4px; text-wrap: balance; }
.board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  aspect-ratio: 3/2;
  border-radius: 18px;
  background: radial-gradient(#689ac54d 1px, transparent 1px) center / 14px 14px, linear-gradient(var(--sky),var(--horizon));
  margin: 20px 0 15px;
  isolation: isolate;
}
.sheet { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 3px 1px #16337430); pointer-events: none; }
.bubble { position: relative; width: 100%; border-radius: 50%; outline-offset: -5px; user-select: none; }
.orb {
  width: 79%;
  border-radius: 50%;
  background:
    radial-gradient(circle,transparent 38%,#fffc 69%,#ffffff6b 70%),
    linear-gradient(150deg, #fff9b5, var(--tint) 20%, #ffffffc4 46%, var(--tint) 76%, #77f4eb);
  box-shadow: inset 0 0 0 2px color-mix(in srgb,var(--tint),#356fa4 30%), 0 6px 8px #16567912;
  transition: scale .26s var(--ease);
}
.orb svg { width: 100%; }
.bubble:nth-child(odd) .orb { rotate: 9deg; }
.bubble:nth-child(even) .orb { rotate: -9deg; }
.bubble:enabled:is(:hover,:focus-visible) .orb { scale: 1.08; }
.bubble:enabled:active .orb { scale: .89; }
.bubble:disabled .orb { opacity: 0; }
.burst, i { position: absolute; inset: 0; pointer-events: none; }
i::after { content: ''; position: absolute; inset: 9% 48% auto; height: 10%; border-radius: 8px; background: var(--tint); opacity: 0; }
i:nth-child(odd)::after { background: #ffb91d; }
.stars, .controls { display: flex; min-height: 46px; justify-content: center; gap: 9px; }
.stars { align-items: center; color: var(--muted); font-weight: 650; font-size: 14px; }
.stars svg { opacity: .42; }
.stars .earned { color: #db8106; fill: #ffd53d; opacity: 1; }
.stars span { font-variant-numeric: tabular-nums; margin-left: 6px; }
.controls button { flex: 1; gap: 7px; font-size: clamp(13px, 3.6vw, 15px); font-weight: 630; transition: transform .32s var(--ease); }
.controls button:hover, .close:hover { transform: translateY(-2px); }
.again, .close { background: var(--soft); }
.save { background: var(--ink); color: var(--paper); }
@media (prefers-reduced-motion: no-preference) {
  dialog[open], .controls { animation: open .4s var(--ease); }
  .bubble:enabled .orb { animation: bob 3.1s ease-in-out var(--delay) infinite; }
  .bubble:disabled .orb { animation: pop .22s ease-out; }
  .sticker, .earned { animation: spring .6s var(--ease); }
  i::after { animation: scatter .52s ease-out; }
}
@keyframes open { from { opacity: 0; transform: translateY(14px) scale(.96); } }
@keyframes bob { 50% { transform: translateY(-6%) rotate(8deg); } }
@keyframes pop { from { opacity: .95; transform: scale(1); } to { opacity: 0; transform: scale(1.26); } }
@keyframes scatter { from { opacity: 1; transform: translateY(140%); } to { opacity: 0; transform: translateY(-190%); } }
@keyframes spring {
  0% { opacity: 0; transform: scale(.4) rotate(-32deg); }
  50% { transform: scale(1.11) rotate(5deg); }
}
</style>
