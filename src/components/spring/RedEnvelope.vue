<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Copy, RotateCw, X } from 'lucide-vue-next'
import { springYear, zodiac } from '@/stores/springCalendar'
import BlessingCharm from './BlessingCharm.vue'

const { t, tm, locale } = useI18n()
const modal = ref<HTMLDialogElement>()
const openButton = ref<HTMLButtonElement>()
const copyButton = ref<HTMLButtonElement>()
const result = ref<HTMLElement>()
const revealed = ref(false)
const design = ref(-1)
const status = ref<'copy' | 'copied' | 'manual'>('copy')
const { name, animal } = zodiac(springYear(new Date()))
const heading = computed(() => t('spring.greeting', { name, animal: t('spring.animals.' + animal) }))
const title = computed(() => t('spring.blessings.' + design.value + '.0'))
const blessing = computed(() => t('spring.blessings.' + design.value + '.1'))

async function open() {
  revealed.value = false
  status.value = 'copy'
  await nextTick()
  if (!modal.value?.open) modal.value?.showModal()
  openButton.value?.focus({ preventScroll: true })
}
defineExpose({ open })

async function reveal() {
  const count = tm('spring.blessings').length
  const next = design.value < 0 ? Math.floor(Math.random() * count)
    : (design.value + 1 + Math.floor(Math.random() * (count - 1))) % count
  design.value = next
  status.value = 'copy'
  revealed.value = true
  await nextTick()
  copyButton.value?.focus({ preventScroll: true })
}

async function copy() {
  const current = design.value
  try {
    await navigator.clipboard.writeText(title.value + (locale.value === 'en' ? '! ' : '！') + blessing.value)
    if (design.value === current) status.value = 'copied'
  } catch {
    status.value = 'manual'
    if (result.value) window.getSelection()?.selectAllChildren(result.value)
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" :aria-label="t('spring.title')" @click.self="modal?.close()">
      <div class="packet" :class="{ revealed }">
        <button type="button" class="close" :aria-label="t('search.close')" @click="modal?.close()"><X :size="18" /></button>
        <div v-if="revealed" class="slip">
          <div class="paper">
            <p class="year">{{ heading }}</p>
            <BlessingCharm class="charm" :design="design" />
            <div ref="result" aria-live="polite">
              <h2>{{ title }}</h2>
              <p class="wish">{{ blessing }}</p>
            </div>
          </div>
          <div class="actions">
            <button type="button" class="again" @click="open">
              <RotateCw :size="16" />{{ t('spring.again') }}
            </button>
            <button ref="copyButton" type="button" class="copy" aria-live="polite" @click="copy">
              <Check v-if="status === 'copied'" :size="16" /><Copy v-else :size="16" />
              {{ t(status === 'copied' ? 'spring.copied' : 'spring.copy') }}
            </button>
          </div>
          <p v-if="status === 'manual'" class="manual" role="status">{{ t('spring.manual') }}</p>
        </div>
        <button v-else ref="openButton" type="button" class="sealed" autofocus @click="reveal">
          <span class="sender">{{ t('spring.sender') }}</span>
          <strong>{{ heading }}</strong>
          <span class="seal" aria-hidden="true">開</span>
          <span class="hint">{{ t('spring.open') }}</span>
          <svg class="embroidery" viewBox="0 0 360 108" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5">
            <g v-for="x in [1,-1]" :key="x" :transform="x === 1 ? '' : 'translate(360) scale(-1 1)'">
              <path d="M-3 28Q16 25 16 14Q32 28 51 22Q49 38 69 44Q56 57 70 65Q40 77 42 94M1 8Q4 39 34 30Q28 51 56 49Q32 60 30 88" />
              <path d="M10 46Q23 39 30 58Q9 52 21 80M63 80Q75 74 92 80Q103 47 129 54Q142 22 169 49Q187 66 169 82Q152 97 142 78Q136 63 152 61Q163 61 160 72" />
              <path d="M65 94Q76 85 99 89Q110 57 130 66Q108 66 116 83Q122 93 130 85M89 45Q100 43 96 35Q104 38 113 25Q112 45 119 43Q103 41 97 55Z" />
              <path d="M127 26Q136 25 137 13Q138 25 146 26Q138 27 137 38Q136 27 127 26" fill="currentColor" />
            </g>
          </svg>
        </button>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog {
  background: transparent;
  margin: auto;
  width: min(91vw, 362px);
  color: #fff0bc;
  border-radius: 24px;
  box-shadow: 0 22px 75px -12px #2a02079c;
  scrollbar-width: none;
}
dialog::backdrop { background: #32110f80; backdrop-filter: blur(9px); }
.packet {
  position: relative;
  isolation: isolate;
  background: linear-gradient(150deg,#dc3022,#ba1315 64%,#940f14);
  text-align: center;
  border: 1px solid #f58c51;
  border-radius: 24px;
  overflow: hidden;
}
.close {
  position: absolute;
  display: grid;
  place-items: center;
  z-index: 2;
  right: 13px;
  top: 13px;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #74071261;
  color: #fff0d6;
}
.revealed .close { background: #ac2018; border: 1px solid #ffcb79; }
.close:hover { background: #880f14; }
button:focus-visible { outline-color: #ffe9a9; }
.sealed {
  position: relative;
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  min-height: 438px;
  padding: 55px 10px 0;
  isolation: isolate;
}
.sealed::before {
  content: '';
  position: absolute;
  z-index: -1;
  width: 142%;
  top: -74px;
  height: 287px;
  border-radius: 0 0 50% 50%;
  border: 2px solid #f8b451;
  background: radial-gradient(ellipse at 50% 100%, #e83a20, #b41218 80%);
  box-shadow: 0 12px 12px #62030754, inset 0 -6px #dc2e24, inset 0 -7px #ffd666;
}
.sealed::after, .paper::after {
  content: '';
  position: absolute;
  inset: 8px;
  border-radius: 17px;
  border: 1px solid #ffda7780;
  pointer-events: none;
}
.sender { font-weight: 520; font-size: 14px; }
strong {
  display: block;
  margin-top: 12px;
  color: #ffe8a1;
  font: 700 clamp(21px,6.3vw,26px)/1.3 var(--serif);
  height: 63px;
  max-width: 98%;
  text-wrap: balance;
}
strong:lang(en) { font-size: 22px; }
.seal {
  position: relative;
  height: 98px;
  width: 98px;
  border-radius: 50%;
  color: #972417;
  background: linear-gradient(145deg,#f4ab37,#ffe49a 46%,#efa033);
  box-shadow: inset 0 0 0 2px #ffda83,inset 0 0 0 6px #efa036,inset 0 0 0 8px #ab571e,0 5px 0 #ac4814,0 12px 18px #77070780;
  text-shadow: 0 2px #fff3aa;
  font: bold 48px/98px var(--serif);
  transition: scale .35s var(--ease);
}
.sealed:hover .seal { scale: 1.07; }
.sealed:active .seal { scale: .96; }
.hint { margin-top: 29px; font-size: 15px; font-weight: 580; }
.embroidery { position: absolute; bottom: 0; width: 100%; color: #ffd06b; opacity: .8; pointer-events: none; }
.slip { padding: 25px 16px 16px; }
.paper {
  position: relative;
  padding: 26px 23px 30px;
  background: linear-gradient(#ffe4a0,#fff6de 42%,#ffe3ac);
  border-radius: 14px;
  color: #722119;
  box-shadow: 0 8px 16px #57050835;
}
.paper::after { border-radius: 9px; border-color: #c88332; }
.year { font-size: 13px; font-weight: 640; letter-spacing: .03em; text-wrap: balance; }
.charm { width: min(184px, 57vw); margin: 10px auto; }
h2 { color: #b72018; font: 700 clamp(27px,8vw,35px)/1.24 var(--serif); letter-spacing: .075em; text-wrap: balance; }
h2:lang(en) { font-size: 30px; letter-spacing: -.02em; }
.wish { font: 550 16px/1.8 var(--serif); text-wrap: balance; margin: 11px auto 0; }
.wish:lang(en) { font: 500 15px/1.55 var(--font-sans); }
.actions { display: flex; gap: 7px; margin-top: 16px; }
.actions button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 45px;
  gap: 6px;
  border-radius: 30px;
  flex: 1;
  font-size: clamp(12px,3.6vw,14px);
  font-weight: 620;
  transition: transform .28s var(--ease);
}
.actions button:hover { transform: translateY(-2px); }
.copy { background: #ffdd8a; color: #7b211b; }
.again { border: 1px solid #ffce7caa; }
.manual { margin-top: 10px; font-size: 13px; }
@media (prefers-reduced-motion: no-preference) {
  .sealed { animation: arrival .55s var(--ease); }
  .seal { animation: pulse 2.5s ease-in-out infinite; }
  .paper { animation: pull .69s var(--ease); }
  .charm { animation: arrive .5s .24s var(--ease) backwards; }
  .actions { animation: appear .4s .22s backwards; }
}
@keyframes arrival { from { opacity: 0; transform: scale(.94) translateY(14px); } }
@keyframes pulse { 50% { transform: translateY(-5px) rotate(-5deg); } }
@keyframes pull { from { opacity: .3; transform: translateY(82%) scale(.92); } }
@keyframes arrive { from { transform: scale(.6) rotate(-10deg); opacity: 0; } }
@keyframes appear { from { opacity: 0; } }
</style>
