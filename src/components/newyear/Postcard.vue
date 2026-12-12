<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { Download, RefreshCw, X } from 'lucide-vue-next'
import { celebrationYear } from './clock'

const { t, locale } = useI18n()
const modal = ref<HTMLDialogElement>()
const card = ref<SVGSVGElement>()
const id = useId()
const year = ref(celebrationYear(new Date()))
const index = ref(0)
const palettes = [
  { sky: '#0b1a46', horizon: '#317991', ink: '#ffefc4', gold: '#ffcd66', waves: '#133461', light: '#8dddec' },
  { sky: '#55295e', horizon: '#ff9777', ink: '#fff5d6', gold: '#ffcf68', waves: '#442853', light: '#ffcca8' },
  { sky: '#b4e7f3', horizon: '#fff1b6', ink: '#164164', gold: '#ff7848', waves: '#186181', light: '#9ee2d4' },
]
const color = computed(() => palettes[index.value]!)
const fireworks = [[42, 92, 79], [450, 226, 58], [363, 32, 47]] as const
const message = computed(() => [0, 1].map(line => t('newyear.cards.' + index.value + '.' + line)))
const failed = ref(false)
const saving = ref(false)
async function open() {
  year.value = celebrationYear(new Date())
  failed.value = false
  await nextTick()
  modal.value?.showModal()
}
function change() {
  index.value = (index.value + 1) % palettes.length
  failed.value = false
}

// The SVG contains only inline paths and local font fallbacks, so the saved print
// needs neither a third-party rendering service nor a cross-origin image request.
async function save() {
  if (!card.value || saving.value) return
  saving.value = true
  failed.value = false
  const svg = new XMLSerializer().serializeToString(card.value)
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = 1440
    canvas.height = 1680
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas unavailable')
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    const link = document.createElement('a')
    link.download = `100Plans-${year.value}-${locale.value}-${index.value + 1}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch {
    failed.value = true
  } finally {
    URL.revokeObjectURL(url)
    saving.value = false
  }
}
defineExpose({ open })
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" :aria-label="t('newyear.card')" @click.self="modal?.close()">
      <div class="inside">
        <button class="close" type="button" :aria-label="t('search.close')" @click="modal?.close()"><X :size="18" /></button>
        <div class="sheet">
          <svg :key="index" ref="card" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 560" width="480" height="560"
            role="img" :aria-label="[year, t('newyear.greeting'), ...message].join(' ')">
            <defs>
              <linearGradient :id="id" x2="0" y2="1">
                <stop :stop-color="color.sky" />
                <stop offset=".32" :stop-color="color.sky" />
                <stop offset=".84" :stop-color="color.horizon" />
              </linearGradient>
            </defs>
            <path :fill="'url(#'+id+')'" d="M0 0H480V560H0Z" />
            <g v-for="([x,y,r],i) in fireworks" :key="i"
              :transform="'translate('+x+' '+y+')'" :stroke="i === 1 ? color.light : color.gold" fill="none" stroke-linecap="round">
              <g v-for="n in 24" :key="n" :transform="'rotate('+ n*15 +')'">
                <path :d="'M0 10V'+r" stroke-dasharray="2 6" :stroke-width="n%2 ? 2 : 1.2" opacity=".72" />
                <path v-if="n%3" :d="'M0 16V'+r*.65" stroke-width="1.25" />
              </g>
            </g>
            <g :fill="color.gold">
              <path v-for="([x,y],i) in [[62,228],[131,49],[340,259],[438,112],[382,96],[30,354],[330,78]]"
                :key="i" :transform="'translate('+x+' '+y+')'" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10" />
              <circle v-for="n in 24" :key="n" :cx="(n % 2 ? 16 : 417) + n * 13 % 48" :cy="(n * 47) % 348 + 25" r="1.4" opacity=".6" />
            </g>
            <g text-anchor="middle" :fill="color.ink" font-family="Georgia, 'Songti SC', 'Hiragino Mincho ProN', serif">
              <text x="240" y="74" font-size="13" font-family="Helvetica, Arial, sans-serif" letter-spacing="4">JANUARY 01</text>
              <text x="238" y="178" font-size="110" letter-spacing="-4" font-weight="bold">{{ year }}</text>
              <text x="240" y="236" :font-size="locale === 'ja' ? 23 : 32" font-weight="600">{{ t('newyear.greeting') }}</text>
              <path d="M166 264H224M256 264H314" :stroke="color.gold" stroke-width="1.5" />
              <path d="M240 255L244 264L240 273L236 264Z" :fill="color.gold" />
              <text v-for="(line, n) in message" :key="n" x="240" :y="310+n*32" :font-size="locale === 'en' ? 22 : 21">
                {{ line }}
              </text>
            </g>
            <circle :cx="[354,118,312][index]" cy="430" r="47" fill="#ffe299" />
            <path d="M0 382L67 407L95 399L176 431L216 414L276 437L376 411L423 420L480 387V460H0Z" :fill="color.waves" opacity=".36" />
            <path :fill="color.waves" d="M0 425Q79 435 184 449Q273 464 480 427V560H0Z" />
            <g v-if="index === 0" :fill="color.waves">
              <g v-for="n in 22" :key="n" :transform="'translate('+(n*22-21)+' '+(410+n*13%36)+')'">
                <rect width="18" height="46" />
                <path stroke="#f9ce79" d="M4 6H7M11 6H14M4 15H7M11 22H14" stroke-width="3" />
              </g>
              <path d="M77 441V386H81V379H86L89 363L92 379H98V386H102V443M380 440V400L397 382V442" />
            </g>
            <g v-else-if="index === 1" :fill="color.waves" transform="translate(364 401)">
              <path d="M-10 41L-6-8H8L13 40M-13-9H14L11-12H-11ZM-12-23L1-33L13-23Z" />
              <path d="M-6-22H8V-12H-6Z" fill="#ffe796" />
              <path fill="#ffe796" opacity=".36" d="M-6-20L-156-10V17L-6-14Z" />
            </g>
            <g v-else fill="none" :stroke="color.ink" stroke-width="2.6" stroke-linecap="round">
              <path d="M148 393Q159 391 165 400Q172 391 184 392M209 377Q216 377 219 382Q224 375 231 376" />
            </g>
            <g :stroke="color.light" opacity=".54" stroke-width="1.6" stroke-linecap="round">
              <path v-for="n in 25" :key="n" :d="'M'+(21+n*57%396)+' '+(456+n*7%39)+'h'+(6+n*7%32)" />
            </g>
            <g transform="translate(211 413) rotate(-7)" stroke="#133251" stroke-width="2.2" stroke-linejoin="round">
              <path d="M-8 7L80-14L28 45L20 20Z" fill="#ff783f" />
              <path d="M20 20L80-14L29 26L16 37Z" fill="#ed4e28" />
              <path d="M-16 32Q-55 53-96 32" fill="none" stroke-dasharray="5 7" stroke="#ffecb3" />
            </g>
            <text x="240" y="521" fill="#fff1ca" font-family="Helvetica, Arial, sans-serif" font-weight="600" text-anchor="middle" letter-spacing="3" font-size="13">100PLANS</text>
            <rect x="12" y="12" width="456" height="536" stroke="#fff1b5" stroke-width="1.5" opacity=".78" fill="none" />
          </svg>
        </div>
        <div class="controls">
          <button class="shuffle" type="button" :disabled="saving" @click="change"><RefreshCw :size="16" />{{ t('newyear.another') }}</button>
          <button class="save" type="button" :disabled="saving" autofocus @click="save"><Download :size="17" />{{ t('newyear.save') }}</button>
        </div>
        <p v-if="failed" role="alert">{{ t('newyear.failed') }}</p>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog {
  background: var(--surface);
  border-radius: 24px;
  color: var(--ink);
  width: min(92vw, 415px, max(290px, (100dvh - 125px) * .857));
  box-shadow: var(--elevation);
  margin: auto;
}
dialog::backdrop { background: #0a193c73; backdrop-filter: blur(9px); }
.inside { padding: 12px; }
.sheet { border-radius: 14px; overflow: hidden; }
.sheet svg { width: 100%; height: auto; display: block; }
button { display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: 40px; font-size: 14px; font-weight: 600; transition: transform .35s var(--ease); }
button:hover { transform: translateY(-2px); }
.close { position: absolute; top: 20px; right: 20px; width: 36px; height: 36px; background: #fff9ef; color: #152c50; z-index: 1; }
.controls { display: grid; grid-template-columns: 1fr 1.1fr; gap: 8px; margin-top: 12px; }
.controls button { height: 44px; }
.save { background: var(--ink); color: var(--paper); }
.shuffle { background: var(--soft); }
p { padding: 10px; text-align: center; font-size: 14px; }
@media (prefers-reduced-motion: no-preference) {
  dialog[open], .sheet svg { animation: unwrap .48s var(--ease); }
}
@keyframes unwrap { from { opacity: 0; transform: translateY(12px) rotate(-2deg); } }
</style>
