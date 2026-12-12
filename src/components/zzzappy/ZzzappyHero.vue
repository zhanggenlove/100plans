<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/types/product'

const { locale } = useI18n()
const labels = computed(() => ({
  en: { start: 'Rest for 20 seconds', pause: 'Pause', resume: 'Resume', reset: 'Reset', done: 'Break complete', hint: 'Look at something 20 feet away.' },
  zh: { start: '休息 20 秒', pause: '暂停', resume: '继续', reset: '重置', done: '休息结束', hint: '把视线移到 6 米外，放松一下。' },
  ja: { start: '20秒間休む', pause: '一時停止', resume: '再開', reset: 'リセット', done: '休憩終了', hint: '6m先のものを眺めてみましょう。' },
})[locale.value as Locale])

const duration = 20_000
const remaining = ref(duration)
const seconds = computed(() => Math.ceil(remaining.value / 1000))
const running = ref(false)
let timer: number | undefined

function stop() {
  window.clearInterval(timer)
  running.value = false
}

function reset() {
  stop()
  remaining.value = duration
}

function toggle() {
  if (running.value) return stop()
  if (!remaining.value) reset()
  const end = performance.now() + remaining.value
  running.value = true
  timer = window.setInterval(() => {
    remaining.value = Math.max(0, end - performance.now())
    if (!remaining.value) stop()
  }, 100)
}
onUnmounted(stop)
</script>

<template>
  <div class="break" :class="{ running }">
    <svg class="clock" viewBox="0 0 520 358" fill="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <pattern id="zz-ink" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5L5 0" stroke="#181817" stroke-width="1" />
        </pattern>
        <path id="zz-spark" d="M0 -16Q1 -1 14 0Q1 1 0 16Q-2 1 -14 0Q-2 -1 0 -16Z" stroke-width="2.8" />
      </defs>
      <!-- Print registration, feet and a deep metal rim -->
      <g stroke="currentColor">
        <path d="M67 336H418M112 342H368M430 336H452M150 348H252" stroke-width="1.4" />
        <ellipse cx="263" cy="335" rx="130" ry="7" fill="url(#zz-ink)" stroke="none" />
        <use href="#zz-spark" x="105" y="140" />
        <use href="#zz-spark" x="431" y="258" />
      </g>
      <g stroke="#f24c22">
        <use href="#zz-spark" x="405" y="95" />
        <use href="#zz-spark" x="76" y="252" fill="#f24c22" />
        <path d="M116 66H132M124 58V74M445 177H459M452 170V184M88 204H98M93 199V209" stroke-width="3.5" />
      </g>
      <g stroke="#181817" stroke-width="3.6">
        <path d="M180 274L154 328Q151 336 162 336H178L213 297M340 274L366 328Q369 336 358 336H342L307 297" fill="#181817" />
        <circle cx="268" cy="199" r="129" fill="#f24c22" />
        <circle cx="268" cy="199" r="129" fill="url(#zz-ink)" />
        <circle cx="252" cy="199" r="129" fill="#f24c22" />
        <circle cx="252" cy="199" r="111" fill="#fffaee" />
        <path d="M135 190Q138 148 171 116M137 216L136 207" stroke="#fff3d6" />
      </g>
      <g transform="translate(252 199)" stroke="#181817">
        <path
          v-for="i in 60"
          :key="i"
          :d="i % 5 ? 'M0 -102V-97' : 'M0 -102V-89'"
          :transform="`rotate(${i * 6})`"
          :stroke-width="i % 5 ? 1.2 : 3.5"
        />
        <g fill="#181817" stroke="none" text-anchor="middle">
          <text y="-39" font-size="19" font-family="var(--serif)" font-style="italic">Zzzappy</text>
          <text y="17" font-size="47" letter-spacing="-1" font-weight="600" style="font-variant-numeric: tabular-nums">
            00:{{ String(seconds).padStart(2, '0') }}
          </text>
          <path d="M-42 35H42M-28 41H28" stroke="#181817" />
          <path d="M0 74L-10 64C-17 55 -5 50 0 57C5 50 17 55 10 64Z" fill="#f24c22" />
        </g>
        <g class="hand" :style="{ transform: `rotate(${360 * (1 - remaining / duration)}deg)` }">
          <path d="M-5 -77L0 -85L5 -77Z" fill="#f24c22" stroke="#f24c22" />
        </g>
      </g>
      <!-- Curled-up cat, tail and whiskers -->
      <g stroke="#181817" stroke-width="3" fill="#181817">
        <path d="M215 70C238 41 283 21 319 38Q354 48 352 89L341 101Q292 69 243 84Z" />
        <path d="M343 73Q380 93 384 144Q385 164 371 163Q360 161 359 144Q357 110 322 91" stroke-width="6" />
        <path d="M169 70Q157 41 164 18L192 35Q205 30 223 34L247 10Q261 32 257 56Q273 88 225 92Q180 104 169 70Z" />
        <path d="M194 86Q166 108 182 119Q192 128 209 102Q221 89 228 89M261 82Q236 106 253 114Q265 119 279 98Q290 90 299 89" />
        <path d="M174 61Q155 54 141 63M175 68Q153 68 138 81M244 52Q258 42 276 46M245 57Q262 50 279 57" fill="none" />
      </g>
      <g fill="none" stroke="#fffaee" stroke-width="3.2" transform="rotate(-10 208 59)">
        <path d="M179 56Q188 69 198 56M223 56Q231 69 241 56M203 71Q208 76 211 68Q214 76 220 71" />
        <path d="M209 67L213 67L211 69Z" />
        <path d="M176 40L175 21L190 36M227 40L241 30L244 42" stroke-width="2" />
      </g>
      <path d="M284 52Q313 37 337 60M296 51Q312 45 324 53M366 117Q374 131 372 148M187 116L190 111M193 116L196 111M256 110L259 105M262 110L265 105" stroke="#fffaee" stroke-width="1.3" />
    </svg>
    <span role="timer" class="sr-only">00:{{ String(seconds).padStart(2, '0') }}</span>
    <div class="controls">
      <button type="button" @click="toggle">
        <component :is="running ? Pause : Play" :size="15" fill="currentColor" />
        {{ running ? labels.pause : (remaining === duration || !remaining ? labels.start : labels.resume) }}
      </button>
      <button type="button" class="reset" :aria-label="labels.reset" :title="labels.reset" @click="reset">
        <RotateCcw :size="17" />
      </button>
    </div>
    <p role="status">{{ !remaining ? labels.done : labels.hint }}</p>
  </div>
</template>

<style scoped>
.break {
  border-radius: 25px;
  border: 1px solid var(--line);
  padding: 20px 12px;
  background: var(--soft);
  text-align: center;
}
.clock { width: min(100%, 480px); margin-inline: auto; }
.hand { transition: transform .1s linear; }
.break:not(.running) .hand { transition: none; }
.controls { display: flex; align-items: center; justify-content: center; gap: 10px; margin-block: 12px; }
.controls button {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  border: 1px solid var(--line);
  background: var(--surface);
  padding-inline: 20px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 999px;
  min-height: 44px;
  cursor: pointer;
  transition: transform .3s var(--ease), background-color .25s, color .25s;
}
.controls button:hover { background-color: var(--ink); color: var(--paper); }
.controls button:active { transform: scale(.96); }
.controls .reset { width: 44px; padding: 0; justify-content: center; }
p { font-size: 13px; color: var(--muted); }
</style>
