<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Dices, X } from 'lucide-vue-next'
import { useProductList } from '@/composables/useProduct'
import { useSeasonStore } from '@/stores/season'
import { scenes } from '@/components/holiday/scenes'

const CandyBowl = defineAsyncComponent(() => import('@/components/halloween/CandyBowl.vue'))
const season = useSeasonStore()
const { locale, t } = useI18n()
const { products } = useProductList()
const modal = ref<HTMLDialogElement>()
const featured = computed(() => products.value.filter(p => p.status === 'released'))
const index = ref(-1)
const app = computed(() => featured.value[index.value])
const candies = ref<number[]>([])
const label = computed(() => {
  if (candies.value.length) return t('halloween.choose')
  return t(season.active ? season.active + '.recommendation' : 'hero.random')
})

async function choose(flavor: number) {
  const picked = candies.value[flavor]
  if (picked === undefined) return
  index.value = picked
  candies.value = []
  await nextTick()
  modal.value?.querySelector('a')?.focus({ preventScroll: true })
}
function roll() {
  // Deal without replacement so each sweet contains a different app.
  const pool = featured.value.map((_, i) => i).filter(i => i !== index.value)
  const draw = () => pool.splice(Math.floor(Math.random() * pool.length), 1)
  if (season.active === 'halloween' && pool.length >= 3) {
    candies.value = [...draw(), ...draw(), ...draw()]
  } else {
    index.value = draw()[0] ?? 0
  }
}
async function open() {
  roll()
  await nextTick()
  modal.value?.showModal()
}
function reset() {
  index.value = -1
  candies.value = []
}
defineExpose({ open })
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" :class="[{ wrapped: season.active }, season.active]"
      :aria-label="label" @click.self="modal?.close()" @close="reset">
      <div v-if="app || candies.length" class="pick">
        <button type="button" class="close" :aria-label="t('search.close')" @click="modal?.close()"><X :size="19" /></button>
        <CandyBowl v-if="candies.length" @choose="choose" />
        <template v-else-if="app">
          <div v-if="season.active" class="greeting">{{ label }}</div>
          <div :key="app.slug" class="result" aria-live="polite">
            <div v-if="season.active" class="burst" aria-hidden="true">
              <i v-for="n in 16" :key="n" :style="{ '--n': n }" />
            </div>
            <img class="app-icon" width="94" height="94" :src="app.icon" alt="" />
            <p>{{ app.platforms.join(' · ') }}</p>
            <h2>{{ app.name }}</h2>
            <span>{{ app.subtitle }}</span>
          </div>
          <router-link :to="'/' + locale + '/app/' + app.slug" @click="modal?.close()">{{ t('hero.view') }}<ArrowUpRight :size="18" /></router-link>
          <button type="button" class="roll" autofocus @click="roll">
            <template v-if="season.active">
              <component :is="scenes[season.active].surpriseIcon" :size="19" />{{ t(season.active + '.again') }}
            </template>
            <template v-else><Dices :size="19" />{{ t('hero.again') }}</template>
          </button>
        </template>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
dialog { background: var(--surface); margin: auto; width: min(90%, 390px); border-radius: 26px; box-shadow: var(--elevation); }
dialog[open] { animation: up .45s var(--ease); }
dialog::backdrop { background: #18110955; backdrop-filter: blur(8px); }
.pick { text-align: center; padding: 48px 28px 18px; }
.close { display: grid; place-items: center; position: absolute; right: 14px; top: 14px; width: 36px; height: 36px; background: var(--soft); border-radius: 50%; }
.result { animation: up .5s var(--ease); }
.app-icon { margin: 0 auto 23px; box-shadow: var(--elevation); transform: rotate(-6deg); }
p { color: var(--muted); font-size: 13px; }
h2 { margin-top: 12px; font: 530 38px/1.15 var(--serif); letter-spacing: -.04em; }
span { margin-top: 8px; font-size: 15px; display: block; color: var(--muted); min-height: 68px; text-wrap: balance; }
a, .roll { display: flex; align-items: center; justify-content: center; width: 100%; gap: 8px; height: 46px; font-size: 15px; font-weight: 570; border-radius: 40px; }
a { background: var(--ink); color: var(--paper); }
.roll { margin-top: 8px; }
button:hover { color: var(--accent); }
.wrapped .pick {
  background: linear-gradient(180deg, var(--sky), transparent 60%);
  border-top: 8px solid transparent;
  border-image: repeating-linear-gradient(115deg, #c62e3a 0 10px, #fff 10px 16px, #166549 16px 26px, #fff 26px 32px) 8;
  padding-top: 24px;
}
.wrapped .close { z-index: 1; }
.halloween .pick {
  border-image-source: repeating-linear-gradient(115deg, #fc9134 0 10px, #ffdb85 10px 16px, #663d89 16px 26px, #ffd895 26px 32px);
}
.greeting { color: var(--holiday-ink); font-size: 14px; font-weight: 600; margin-bottom: 32px; }
.wrapped .result { position: relative; }
.wrapped .app-icon { animation: unwrap .7s var(--ease); }
.burst {
  position: absolute;
  top: 47px;
  left: 50%;
  pointer-events: none;
}
.burst i {
  position: absolute;
  width: 6px;
  height: 10px;
  border-radius: 2px;
  background: var(--accent);
  rotate: calc(22.5deg * var(--n));
  opacity: 0;
}
.burst i:nth-child(3n) { background: var(--holiday-ink); }
.burst i:nth-child(3n + 1) { background: var(--glint); border-radius: 50%; height: 6px; }
@media (prefers-reduced-motion: no-preference) {
  .burst i { animation: burst .92s var(--ease) both; }
  .burst i:nth-child(even) { animation-delay: .13s; }
}
@keyframes burst {
  0% { transform: translateY(-16px) scale(.5); opacity: 0; }
  22% { opacity: 1; }
  100% { transform: translateY(-118px) rotate(235deg); opacity: 0; }
}
@keyframes unwrap {
  0% { transform: scale(.55) rotate(20deg); }
  55% { transform: scale(1.08) rotate(-10deg); }
}
@keyframes up { from { opacity: 0; transform: translateY(10px) scale(.98); } }
</style>
