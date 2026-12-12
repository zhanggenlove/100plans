<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Download, Feather, RefreshCw, Stamp, X } from 'lucide-vue-next'
import { downloadPng } from '../holiday/downloadPng'
import { wrapLetter } from './letter'
import ParisStamp from './ParisStamp.vue'
import RiversideCats from './RiversideCats.vue'

const { t, tm } = useI18n()
const modal = ref<HTMLDialogElement>()
const paper = ref<SVGSVGElement>()
const saveButton = ref<HTMLButtonElement>()
const messageBox = ref<HTMLTextAreaElement>()
const to = ref(t('valentine.recipient'))
const from = ref(t('valentine.sender'))
const message = ref(t('valentine.lines.0'))
const stamped = ref(false)
const failed = ref(false)
const saving = ref(false)
const font = "Georgia, 'Kaiti SC', 'KaiTi', 'Hiragino Mincho ProN', serif"
const pen = document.createElement('canvas').getContext('2d')!
const layout = computed(() => {
  for (const size of [24, 22, 20, 18]) {
    pen.font = size + 'px ' + font
    const lines = wrapLetter(message.value, s => pen.measureText(s).width <= 392)
    const spacing = lines.length <= 4 ? 41 : Math.ceil(size * 1.42)
    if (lines.length * spacing <= 184) return { lines, size, spacing }
  }
})
const labelSize = (value: string, width: number) => {
  pen.font = '26px ' + font
  return Math.min(26, 26 * width / pen.measureText(value.trim()).width)
}

// Put a custom draft back in the rotation so trying a suggestion never loses it.
let draft = ''
function another() {
  const lines = Array.from({ length: tm('valentine.lines').length }, (_, i) => t('valentine.lines.' + i))
  if (!lines.includes(message.value)) draft = message.value
  if (draft) lines.push(draft)
  message.value = lines[(lines.indexOf(message.value) + 1) % lines.length]!
  if (messageBox.value) messageBox.value.scrollTop = 0
}

defineExpose({ open: () => modal.value?.showModal() })
async function stamp() {
  if (!layout.value || !message.value.trim()) return
  stamped.value = true
  await nextTick()
  saveButton.value?.focus({ preventScroll: true })
}

async function edit() {
  stamped.value = false
  failed.value = false
  await nextTick()
  messageBox.value?.focus({ preventScroll: true })
}

async function save() {
  if (!paper.value || saving.value) return
  saving.value = true
  failed.value = false
  try {
    await downloadPng(paper.value, '100Plans-Valentine.png', 3)
  } catch {
    failed.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" aria-labelledby="rose-post" @click.self="modal?.close()">
      <div class="post-office">
        <button type="button" class="close" :aria-label="t('search.close')" @click="modal?.close()"><X :size="18" /></button>
        <h2 id="rose-post">{{ t('valentine.title') }}</h2>
        <div class="stationery" :class="{ stamped }">
          <svg ref="paper" class="paper" width="480" height="548" viewBox="0 0 480 548" xmlns="http://www.w3.org/2000/svg"
            :aria-hidden="!stamped" role="img" :aria-label="stamped ? [to, message, from].join(' ') : undefined">
            <rect width="480" height="548" fill="#fff6e5" />
            <g transform="translate(0 388)"><RiversideCats /></g>
            <path d="M0 0H480V548H0Z" stroke="#fff4e0" fill="none" stroke-width="18"/>
            <rect x="9" y="9" width="462" height="530" stroke="#bf7e59" fill="none" stroke-width="1.3"/>
            <rect x="14" y="14" width="452" height="520" stroke="#d5a578" fill="none" stroke-width="1"/>
            <g fill="#9b3050">
              <path d="M54 58C26 41 47 33 54 43C61 33 82 41 54 58Z" />
              <text x="78" y="54" font-family="Georgia, serif" font-size="13" letter-spacing="2.1">POSTE D’AMOUR</text>
            </g>
            <ParisStamp :stamped="stamped" />
            <g v-if="stamped && layout" :font-family="font" fill="#5d2638">
              <text x="43" y="108" :font-size="labelSize(to, 242)">{{ to.trim() }}</text>
              <text v-for="(line,i) in layout.lines" :key="i" x="43" :y="157 + Math.max(0, 5-layout.lines.length)*10 + i*layout.spacing"
                :font-size="layout.size">{{ line }}</text>
              <text x="435" y="356" text-anchor="end" :font-size="labelSize(from, 360)" fill="#9f2c4d">{{ from.trim() }}</text>
            </g>
          </svg>
          <div v-if="!stamped" class="fields">
            <input v-model="to" class="recipient" :placeholder="t('valentine.to')" :aria-label="t('valentine.to')" autocomplete="off" maxlength="16"/>
            <textarea ref="messageBox" v-model="message" :aria-label="t('valentine.message')" :placeholder="t('valentine.message')"
              :aria-invalid="!layout" autocomplete="off" maxlength="110" />
            <span v-if="message.length >= 90" class="count">{{ message.length }} / 110</span>
            <input v-model="from" class="signature" :placeholder="t('valentine.from')" :aria-label="t('valentine.from')" autocomplete="off" maxlength="20"/>
          </div>
        </div>
        <p role="status" :class="{ error: failed || !layout }">
          {{ t(failed ? 'valentine.failed' : !layout ? 'valentine.shorter' : stamped ? 'valentine.ready' : 'valentine.hint') }}
        </p>
        <div class="controls">
          <template v-if="stamped">
            <button class="edit" type="button" :disabled="saving" @click="edit"><Feather :size="17" />{{ t('valentine.edit') }}</button>
            <button ref="saveButton" type="button" class="save" :disabled="saving" @click="save"><Download :size="17" />{{ t('valentine.save') }}</button>
          </template>
          <template v-else>
            <button class="another" type="button" @click="another"><RefreshCw :size="16" />{{ t('valentine.another') }}</button>
            <button class="stamp" type="button" :disabled="!layout || !message.trim()" @click="stamp"><Stamp :size="18" />{{ t('valentine.seal') }}</button>
          </template>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog {
  width: min(93vw, 460px, max(330px, (100dvh - 162px) * .876));
  margin: auto;
  background: var(--surface);
  color: var(--ink);
  border-radius: 24px;
  box-shadow: var(--elevation);
  scrollbar-width: thin;
}
dialog::backdrop { background: #33132178; backdrop-filter: blur(9px); }
.post-office { padding: 16px; text-align: center; position: relative; }
h2 { font: 650 24px/1.3 var(--serif); margin-bottom: 12px; }
h2:lang(en) { padding-top: 3px; margin-bottom: 9px; }
button { display: flex; gap: 8px; align-items: center; justify-content: center; border-radius: 50px; background: var(--soft); }
.close { position: absolute; top: 13px; right: 14px; width: 35px; height: 35px; }
.stationery {
  position: relative;
  container-type: inline-size;
  border-radius: 10px;
  background: #fff6e5;
  color-scheme: light;
  box-shadow: 0 0 0 1px #b9825b3d, 0 4px 9px #642b4114;
  text-align: left;
}
.paper { display: block; border-radius: inherit; width: 100%; height: auto; }
.fields :is(input,textarea) {
  position: absolute;
  font: 500 max(16px,5cqw)/1.5 Georgia,'Kaiti SC','KaiTi','Hiragino Mincho ProN',serif;
  color: #5d2638;
  padding: 0 1%;
  border-radius: 0;
  outline: none;
  border-bottom: 1px dashed #c49581;
  transition: background .2s;
}
.fields :is(input,textarea):focus { background: #fffdf27d; border-color: #a21e4d; border-bottom-style: solid; }
.recipient { left: 8%; width: 57%; top: 13%; height: 8.5%; }
textarea { left: 8%; width: 84%; top: 25%; height: 31%; resize: none; }
.count { position: absolute; top: 58%; left: 9%; font-size: 12px; color: #8c5f53; }
.fields .signature { right: 8%; text-align: right; width: 55%; top: 58%; height: 9%; color: #9f2c4d; }
p { margin-block: 14px; color: var(--muted); text-wrap: balance; font-size: 13px; line-height: 1.5; }
.error { color: var(--accent); }
.controls { display: flex; gap: 10px; }
.controls button { height: 46px; flex: 1; font-size: 15px; font-weight: 600; transition: transform .3s var(--ease); }
.controls :is(.stamp,.save) { color: var(--surface); background: var(--accent); flex: 1.25; }
button:disabled { opacity: .5; }
button:enabled:hover { transform: translateY(-2px); }
@media (max-width: 400px) {
  .post-office { padding: 14px 10px 10px; }
  .close { top: 10px; right: 10px; }
  .controls button { font-size: 14px; }
}
@media (prefers-reduced-motion: no-preference) {
  dialog[open] { animation: arrive .46s var(--ease); }
  .stamped { animation: press .65s var(--ease); }
}
@keyframes arrive { from { opacity: 0; transform: translateY(15px) rotate(-1deg); } }
@keyframes press { 44% { transform: scale(.987); } }
</style>
