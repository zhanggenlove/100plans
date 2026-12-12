<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Download, RefreshCw, Ribbon, X } from 'lucide-vue-next'
import OmamoriArt from './OmamoriArt.vue'

const { t } = useI18n()
const modal = ref<HTMLDialogElement>()
const charm = ref<InstanceType<typeof OmamoriArt>>()
const saveButton = ref<HTMLButtonElement>()
const swatches = ['#cb5478', '#315383', '#358273', '#79579b']
const fabric = ref(0)
const wish = ref(0)
const tied = ref(false)
const saving = ref(false)
const failed = ref(false)

defineExpose({ open: () => modal.value?.showModal() })
async function tie(value: boolean) {
  tied.value = value
  failed.value = false
  await nextTick()
  const next = value ? saveButton.value : modal.value?.querySelector<HTMLButtonElement>('.fabric [aria-pressed="true"]')
  next?.focus({ preventScroll: true })
}

async function save() {
  if (!charm.value || saving.value) return
  saving.value = true
  failed.value = false
  try {
    await charm.value.save()
  } catch {
    failed.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" aria-labelledby="omamori-title" @click.self="modal?.close()">
      <div class="workshop">
        <button class="close" type="button" :aria-label="t('search.close')" @click="modal?.close()"><X :size="19" /></button>
        <h2 id="omamori-title">{{ t('hanami.title') }}</h2>
        <div class="stage" :class="{ tied }">
          <svg class="mist" viewBox="0 0 360 280" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
            <circle cx="180" cy="140" r="106" stroke-dasharray="1 4"/>
            <circle cx="180" cy="140" r="111"/>
            <path d="M0 92H83M31 99H66M4 104H28M277 187H360M266 195H331M334 180H360M13 220H70M4 214H39M265 58H342M285 51H312" stroke-width="3"/>
            <path d="M53 128Q54 140 62 141Q54 141 53 154Q52 142 44 141Q52 140 53 128M308 96Q309 104 315 105Q309 106 308 114Q307 106 301 105Q307 104 308 96Z" fill="currentColor"/>
          </svg>
          <OmamoriArt ref="charm" class="omamori" :fabric="fabric" :wish="wish" :tied="tied"/>
        </div>
        <template v-if="!tied">
          <div class="row fabric" role="group" :aria-label="t('hanami.fabric')">
            <span class="name">{{ t('hanami.fabric') }}</span>
            <button v-for="(color,i) in swatches" :key="color" :style="{ '--dye': color }" type="button"
              :aria-label="t('hanami.fabrics.'+i)" :title="t('hanami.fabrics.'+i)" :aria-pressed="fabric === i" @click="fabric = i">
              <Check v-if="fabric === i" :size="17" :stroke-width="2.6" />
            </button>
          </div>
          <p class="textile" aria-live="polite">{{ t('hanami.fabrics.' + fabric) }}</p>
          <div class="row wish" role="group" :aria-label="t('hanami.intent')">
            <span class="name">{{ t('hanami.intent') }}</span>
            <button v-for="i in 4" :key="i" type="button" :aria-pressed="wish === i-1" @click="wish = i-1">
              {{ t('hanami.wishes.'+(i-1)) }}
            </button>
          </div>
          <button class="primary tie" type="button" @click="tie(true)"><Ribbon :size="18"/>{{ t('hanami.tie') }}</button>
        </template>
        <template v-else>
          <p class="blessing" role="status">{{ t('hanami.blessings.' + wish) }}</p>
          <div class="controls">
            <button class="edit" type="button" :disabled="saving" @click="tie(false)"><RefreshCw :size="16"/>{{ t('hanami.edit') }}</button>
            <button ref="saveButton" class="primary save" type="button" :disabled="saving" @click="save"><Download :size="18"/>{{ t('hanami.save') }}</button>
          </div>
          <p v-if="failed" role="alert">{{ t('hanami.failed') }}</p>
        </template>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog {
  margin: auto;
  width: min(92vw, 408px);
  background: var(--surface);
  box-shadow: var(--elevation);
  border-radius: 25px;
  scrollbar-width: thin;
}
dialog::backdrop { background: #11163473; backdrop-filter: blur(8px); }
.workshop { position: relative; text-align: center; padding: 18px; }
button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 40px;
  font-size: 15px;
  font-weight: 580;
  transition: background .28s, color .28s, transform .28s var(--ease);
}
button:hover { transform: translateY(-2px); }
button:active { transform: translateY(1px); }
.close { position: absolute; top: 16px; right: 16px; width: 34px; height: 34px; background: var(--soft); }
h2 { font: 660 24px/34px var(--serif); letter-spacing: .06em; }
h2:lang(en) { letter-spacing: -.02em; }
.stage {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  margin: 14px 0;
  height: clamp(200px, 100dvh - 332px, 299px);
  border-radius: 15px;
  background: radial-gradient(ellipse, var(--paper), transparent 75%), linear-gradient(var(--sky), var(--horizon));
}
.stage::before,.stage::after {
  content: '';
  position: absolute;
  width: 27%;
  aspect-ratio: 80 / 62;
  background: url('../../assets/sakura.svg') center / contain no-repeat;
}
.stage::before { left: 0; top: 0; scale: -1 1; }
.stage::after { right: 0; bottom: 0; rotate: 175deg; scale: -1 1; }
.mist { color: #d6a361; position: absolute; width: 100%; opacity: .63; }
.omamori { position: absolute; height: 93%; width: auto; filter: drop-shadow(1px 6px 3px #31123631); transform-origin: 50% 3%; }
.row { display: grid; grid-template-columns: 21% repeat(4,1fr); gap: 3px; align-items: center; }
.name { justify-self: start; font-size: 14px; color: var(--muted); font-weight: 550; }
.fabric button { position: relative; height: 43px; color: white; }
.fabric button::before {
  content: '';
  position: absolute;
  height: 31px;
  width: 31px;
  background: repeating-linear-gradient(45deg,#ffefce1f 0 1px, transparent 1px 4px), var(--dye);
  border-radius: 50%;
}
.fabric button[aria-pressed=true]::before { outline: 1.5px solid var(--dye); outline-offset: 3px; }
.fabric svg { position: relative; }
.textile { color: var(--muted); font-size: 12px; margin: 3px 0 12px 21%; }
.wish button { min-height: 38px; font-size: 14px; }
.wish button[aria-pressed=true],.edit { background: var(--soft); }
.wish button[aria-pressed=true] { color: var(--holiday-ink); font-weight: 680; }
.tie { width: 100%; margin-top: 16px; }
.primary { background: var(--ink); color: var(--paper); min-height: 46px; }
.controls { display: grid; grid-template-columns: 1fr 1.23fr; gap: 9px; }
.blessing {
  display: grid;
  place-items: center;
  min-height: 90px;
  margin-block: 24px;
  padding: 0 15px;
  text-wrap: balance;
  color: var(--holiday-ink);
  font: 600 20px/1.65 var(--serif);
}
.blessing:lang(en) { font-weight: 520; line-height: 1.38; }
[role=alert] { color: var(--accent); font-size: 14px; margin-top: 10px; }
@media (max-width: 380px) {
  .workshop { padding-inline: 12px; }
  h2:lang(en) { font-size: 20px; }
  button,.name,.wish button { font-size: 13px; }
  .name:lang(en) { font-size: 12px; }
  .blessing { font-size: 18px; padding-inline: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  dialog[open] { animation: appear .4s var(--ease); }
  .blessing { animation: appear .55s .15s backwards; }
  .tied .omamori { animation: sway 1.6s ease-out; }
}
@keyframes appear { from { opacity: 0; transform: translateY(12px); } }
@keyframes sway {
  0% { transform: rotate(-8deg); }
  28% { transform: rotate(6deg); }
  59% { transform: rotate(-3deg); }
  81% { transform: rotate(1.5deg); }
}
</style>
