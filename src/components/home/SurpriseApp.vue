<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Dices, X } from 'lucide-vue-next'
import { useProductList } from '@/composables/useProduct'

const { locale, t } = useI18n()
const { products } = useProductList()
const modal = ref<HTMLDialogElement>()
const featured = computed(() => products.value.filter(p => p.status === 'released'))
const index = ref(-1)
const app = computed(() => featured.value[index.value])
function roll() {
  const count = featured.value.length
  index.value = (index.value + 1 + Math.floor(Math.random() * (count - 1))) % count
}
async function open() {
  index.value = Math.floor(Math.random() * featured.value.length)
  await nextTick()
  modal.value?.showModal()
}
defineExpose({ open })
</script>

<template>
  <Teleport to="body">
    <dialog ref="modal" :aria-label="t('hero.random')" @click.self="modal?.close()" @close="index = -1">
      <div v-if="app" class="pick">
        <button type="button" class="close" :aria-label="t('search.close')" @click="modal?.close()"><X :size="19" /></button>
        <div :key="app.slug" class="result" aria-live="polite">
          <img class="app-icon" width="94" height="94" :src="app.icon" alt="" />
          <p>{{ app.platforms.join(' · ') }}</p>
          <h2>{{ app.name }}</h2>
          <span>{{ app.subtitle }}</span>
        </div>
        <router-link :to="'/' + locale + '/app/' + app.slug" @click="modal?.close()">{{ t('hero.view') }}<ArrowUpRight :size="18" /></router-link>
        <button type="button" class="roll" autofocus @click="roll"><Dices :size="19" /> {{ t('hero.again') }}</button>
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
@keyframes up { from { opacity: 0; transform: translateY(10px) scale(.98); } }
</style>
