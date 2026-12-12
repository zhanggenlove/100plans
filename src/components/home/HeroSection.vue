<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, Dices } from 'lucide-vue-next'
import SurpriseApp from './SurpriseApp.vue'

const { t, locale } = useI18n()
const lucky = ref<InstanceType<typeof SurpriseApp>>()
</script>

<template>
  <section class="hero" aria-labelledby="tagline">
    <div class="intro">
      <p class="eyebrow">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path v-for="n in 6" :key="n" :transform="'rotate(' + (n * 30 - 7) + ' 12 12)'"
            d="M12 1v22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
        </svg>
        {{ t('hero.badge') }}
      </p>
      <h1 id="tagline">
        {{ t('hero.title') }}<br />
        {{ t('hero.lead') }}<em>{{ t('hero.emphasis') }}</em>
      </h1>
      <p class="intro-text">{{ t('hero.subtitle') }}</p>
      <div class="actions">
        <router-link class="browse" :to="'/' + locale + '#products'">
          {{ t('hero.cta') }} <ArrowDown :size="18" />
        </router-link>
        <button class="random" aria-haspopup="dialog" @click="lucky?.open()">
          <Dices :size="20" />{{ t('hero.random') }}
        </button>
      </div>
    </div>

    <div class="scene">
      <img src="/images/studio.webp" :alt="t('hero.image')" width="1536" height="1024" fetchpriority="high" />
      <svg viewBox="0 0 1536 1024" fill="none" class="screen" aria-hidden="true">
        <g class="blink" fill="#141312">
          <path d="m623 394 30 1-4 52-29-2zM748 397l29 1-4 50-29-2z" />
        </g>
        <g class="love">
          <path fill="#141312" d="M626 354h177l-8 181H590l8-131z" />
          <path fill="#ff512c" d="M655 385h34v17h17v-17h34v17h17v34h-17v17h-17v17h-17v17h-17v-17h-17v-17h-17v-17h-17v-34h17z" />
        </g>
      </svg>
      <svg class="naps" viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m79 72 12-3-8 14 12-3" />
        <path d="m46 48 16-5-11 21 17-4" />
        <path d="m32 20 18-6-12 24 21-8" />
      </svg>
    </div>
    <SurpriseApp ref="lucky" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 53% 47%;
  align-items: center;
  padding-block: clamp(58px, 5.25vw, 82px) clamp(64px, 5.65vw, 88px);
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: .155em;
  text-transform: uppercase;
  margin-bottom: clamp(24px, 2.15vw, 34px);
}
.eyebrow svg { color: var(--accent); animation: spin 28s linear infinite; }
h1 {
  font: 500 clamp(56px, 6.04vw, 84px)/1 var(--serif);
  letter-spacing: -.046em; word-spacing: .026em;
}
em { color: var(--accent); font-weight: 460; }
.intro-text {
  margin-top: 18px;
  max-width: min(92%, 470px);
  font-size: clamp(16px, 1.28vw, 18px);
  color: var(--muted);
  letter-spacing: -.012em;
  line-height: 1.58;
  text-wrap: pretty;
}
.eyebrow:not(:lang(en)) { font-size: 14px; letter-spacing: .12em; margin-bottom: 18px; }
h1:not(:lang(en)) { font-size: clamp(52px, 5.25vw, 76px); font-weight: 700; letter-spacing: -.045em; line-height: 1.19; }
h1:lang(ja) { font-size: clamp(48px, 4.65vw, 65px); }
em:not(:lang(en)) { font-weight: inherit; font-style: normal; }
.intro-text:not(:lang(en)) { line-height: 1.85; }
.actions {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-top: clamp(26px, 2.15vw, 34px);
  font-size: 15px;
  font-weight: 580;
  letter-spacing: -.015em;
}
.browse, .random {
  height: 50px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  transition: background-color .28s, color .28s, transform .32s var(--ease);
}
.browse { border-radius: 4em; background-color: var(--ink); color: var(--paper); padding-inline: 25px 22px; }
.browse svg, .random svg { transition: transform .5s var(--ease); }
.random { gap: 9px; }
.browse:hover { transform: translateY(-2px); }
.browse:hover svg { transform: translateY(3px); }
.random:hover { color: var(--accent); }
.random:hover svg { transform: rotate(90deg); }
.actions :is(a, button):active { transform: scale(.97); }
.scene {
  position: relative;
  width: 100%;
  align-self: center;
  background: var(--paper);
  isolation: isolate;
  user-select: none;
  transition: background-color .32s;
}
.scene img { width: 100%; filter: brightness(1.015); mix-blend-mode: multiply; }
.dark .scene img { mix-blend-mode: screen; filter: brightness(1.015) invert(1) hue-rotate(180deg) saturate(1.4); }
.screen { position: absolute; inset: 0; width: 100%; }
.dark .screen { filter: invert(1) hue-rotate(180deg); }
.blink { opacity: 0; animation: blink 6s step-end infinite; }
.love { opacity: 0; transition: opacity .18s; }
.scene:hover .love { opacity: 1; }
.naps { position: absolute; width: 9%; top: -3%; left: 28%; }
.naps path { animation: nap 4.6s ease-in-out infinite both; }
.naps path:nth-child(2) { animation-delay: .35s; }
.naps path:nth-child(3) { animation-delay: .7s; }
.intro > *, .scene { animation: rise .75s var(--ease) backwards; }
.intro h1 { animation-delay: .07s; }
.intro-text, .scene { animation-delay: .13s; }
.intro .actions { animation-delay: .2s; }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes blink { 0%, 47%, 52% { opacity: 0; } 45%, 50% { opacity: 1; } }
@keyframes nap {
  0%, 60%, 100% { opacity: 0; transform: translate(3px, 7px); }
  18%, 40% { opacity: .9; transform: translate(0, 0); }
  56% { opacity: 0; transform: translate(-5px, -8px); }
}
@media (min-width: 941px) and (max-height: 850px) {
  .hero { padding-block: clamp(38px, 5.8vh, 56px) clamp(42px, 6.4vh, 66px); }
  .eyebrow { margin-bottom: 24px; }
  .intro-text { margin-top: 14px; }
  .actions { margin-top: 24px; }
}
@media (max-width: 900px) {
  .hero { padding-block: 48px 54px; }
  .actions { gap: 22px; font-size: 14px; }
  .browse { padding-inline: 20px; }
  .intro-text { font-size: 15px; }
  h1 { font-size: 6.55vw; }
  h1:not(:lang(en)) { font-size: 5.25vw; }
}
@media (max-width: 700px) {
  .hero { display: flex; flex-direction: column; gap: 40px; padding-block: 44px 38px; text-align: center; }
  .eyebrow, .actions { justify-content: center; }
  .eyebrow { font-size: 10.5px; margin-bottom: 23px; }
  .eyebrow svg { width: 19px; height: 19px; }
  h1 { font-size: clamp(40px, 12.15vw, 68px); }
  h1:not(:lang(en)) { font-size: clamp(35px, 10.9vw, 56px); }
  .intro-text { max-width: 390px; margin: 14px auto 0; text-wrap: balance; }
  .actions { margin-top: 23px; gap: 24px; }
  .browse, .random { height: 46px; gap: 8px; }
  .scene { width: min(91%, 350px); }
}
@media (max-width: 369px) {
  .actions { gap: 17px; font-size: 13px; }
  .browse { padding-inline: 15px; }
}
@media (prefers-reduced-motion: reduce) {
  .naps path { animation: none; }
}
</style>
