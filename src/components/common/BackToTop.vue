<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp } from 'lucide-vue-next'

const show = ref(false)
function onScroll() { show.value = window.scrollY > window.innerHeight }
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  document.getElementById('main-content')?.focus({ preventScroll: true })
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition>
    <button v-if="show" @click="scrollToTop" :aria-label="$t('nav.top')"><ArrowUp :size="19" /></button>
  </Transition>
</template>

<style scoped>
button {
  position: fixed;
  bottom: max(24px, env(safe-area-inset-bottom));
  right: clamp(14px, 2vw, 36px);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  z-index: 30;
  border-radius: 50%;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--elevation);
  transition: transform .32s var(--ease), opacity .25s, color .25s;
}
button:hover { color: var(--accent); transform: translateY(-3px); }
.v-enter-from, .v-leave-to { transform: translateY(10px); opacity: 0; }
</style>
