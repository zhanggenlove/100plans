<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown, Dices } from 'lucide-vue-next'
import SurpriseApp from './SurpriseApp.vue'
import { useSeasonStore } from '@/stores/season'
import { scenes } from '@/components/holiday/scenes'

const SnowBuddy = defineAsyncComponent(() => import('@/components/christmas/SnowBuddy.vue'))
const NewYearGreeting = defineAsyncComponent(() => import('@/components/newyear/NewYearGreeting.vue'))
const Postcard = defineAsyncComponent(() => import('@/components/newyear/Postcard.vue'))
const SpringGreeting = defineAsyncComponent(() => import('@/components/spring/SpringGreeting.vue'))
const RedEnvelope = defineAsyncComponent(() => import('@/components/spring/RedEnvelope.vue'))
const BubbleShop = defineAsyncComponent(() => import('@/components/children/BubbleShop.vue'))
const RosePost = defineAsyncComponent(() => import('@/components/valentine/RosePost.vue'))
const Omamori = defineAsyncComponent(() => import('@/components/hanami/Omamori.vue'))
const season = useSeasonStore()
const { t, locale } = useI18n()
const lucky = ref<{ open: () => void }>()
const studio = ref<{ ring?: () => void }>()
</script>

<template>
  <section class="hero" :class="{ festive: season.active }" aria-labelledby="tagline">
    <div class="intro">
      <div v-if="season.active === 'newyear'" class="eyebrow midnight">
        <NewYearGreeting @midnight="studio?.ring?.()" />
      </div>
      <div v-else-if="season.active === 'spring'" class="eyebrow spring-greeting">
        <SpringGreeting />
      </div>
      <p v-else-if="season.active" class="eyebrow greeting">
        <svg v-if="season.active === 'hanami'" viewBox="0 0 40 40" aria-hidden="true">
          <g transform="rotate(-7 20 20)">
            <rect x="3" y="3" width="34" height="34" rx="5" fill="#ba3546"/>
            <rect x="6" y="6" width="28" height="28" rx="2" stroke="#ffeacf" opacity=".84" fill="none"/>
            <text x="20" y="28" lang="ja" text-anchor="middle" font-size="21" font-family="serif" fill="#fff9e8">桜</text>
          </g>
        </svg>
        <svg v-else-if="season.active === 'valentine'" viewBox="0 0 48 37" aria-hidden="true"
          stroke="#662138" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">
          <g transform="rotate(-9 23 18)">
            <rect x="4" y="6" width="38" height="26" rx="3" fill="#fff0ca" />
            <path d="M6 30L23 15L40 30" fill="#ffc5ae" />
            <path d="M5 8L23 22L41 8" fill="#fffbeb" />
            <path d="M23 27C6 16 20 10 23 17C28 10 39 17 23 27Z" fill="#eb3551" />
            <path d="M18 19L19 18" stroke="#ffd4bc"/>
          </g>
        </svg>
        <svg v-else-if="season.active === 'children'" viewBox="0 0 42 42" aria-hidden="true"
          stroke="#203455" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
          <g stroke="#ff9f15" stroke-width="3">
            <path v-for="n in 10" :key="n" :transform="'rotate('+n*36+' 21 21)'" d="M21 1.6V5" />
          </g>
          <circle cx="21" cy="21" r="12.9" fill="#ffce49"/>
          <path d="M16 19v2M26 19v2M19 24Q21 27 23 24" />
          <path d="M13 23h2M27 23h2" stroke="#ff7958" stroke-width="3" />
        </svg>
        <svg v-else-if="season.active === 'halloween'" viewBox="0 0 42 34" aria-hidden="true"
          stroke="#342039" fill="none" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
          <path d="M18 11Q21 5 14 3L21 1Q26 4 23 11" fill="#83924a" />
          <path d="M20 8C30 3 42 11 39 24Q36 33 21 32Q4 34 2 22C0 12 10 4 20 8Z" fill="#ff922f" />
          <path d="M13 11Q7 20 14 28M29 11Q35 20 28 28M21 12V29" stroke="#de5e17" />
          <path fill="#40263b" d="M9 19L13 14L17 19ZM24 19L29 14L32 19ZM11 23L17 24V26H21V24L30 23Q22 33 11 23Z" />
          <path d="M6 16L8 13M26 10L28 11" stroke="#ffe595" />
        </svg>
        <svg v-else viewBox="0 0 46 32" aria-hidden="true" fill="#167550" stroke="#153c31" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 23Q15 17 10 23Q9 15 2 15Q6 10 2 4Q9 8 14 4Q14 12 21 11Q17 17 22 23ZM24 19Q30 12 26 8Q32 10 37 2Q37 10 44 10Q37 14 39 19Q32 16 32 23Z" />
          <path d="M8 10L22 22M35 10L26 20" fill="none" />
          <g fill="#e73540"><circle cx="20" cy="20" r="5" /><circle cx="28" cy="20" r="5" /><circle cx="24" cy="26" r="5" /></g>
          <path d="M18 19l1-1m8 1 1-1m-6 7 1-1" stroke="#fff" />
        </svg>
        {{ t(season.active + '.greeting') }}
      </p>
      <p v-else class="eyebrow">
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
          <template v-if="season.active">
            <component :is="scenes[season.active].surpriseIcon" :size="20" />{{ t(season.active + '.gift') }}
          </template>
          <template v-else><Dices :size="20" />{{ t('hero.random') }}</template>
        </button>
      </div>
    </div>

    <div v-if="season.active" class="holiday-art" :class="season.active">
      <component :is="scenes[season.active].studio" ref="studio" @treat="lucky?.open()" />
    </div>
    <div v-else class="scene">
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
    <SnowBuddy v-if="season.active === 'christmas'" class="buddy" />
    <Postcard v-if="season.active === 'newyear'" ref="lucky" />
    <RedEnvelope v-else-if="season.active === 'spring'" ref="lucky" />
    <BubbleShop v-else-if="season.active === 'children'" ref="lucky" />
    <RosePost v-else-if="season.active === 'valentine'" ref="lucky" />
    <Omamori v-else-if="season.active === 'hanami'" ref="lucky" />
    <SurpriseApp v-else ref="lucky" :key="season.active ?? 'default'" />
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
.hero.festive {
  position: relative;
  grid-template-columns: 51% 49%;
  padding-block: clamp(65px, 5.4vw, 88px) clamp(82px, 7.1vw, 118px);
}
.festive .greeting { color: var(--holiday-ink); }
.festive .greeting svg { width: 34px; height: auto; animation: none; }
.festive .greeting::after { content: ''; height: 1px; width: 34px; background-color: currentColor; opacity: .45; }
.festive .random svg { color: var(--accent); }
.festive .random:hover svg { transform: translateY(-3px) rotate(-12deg); }
.hero:has(.valentine) .browse { background: var(--accent); color: var(--surface); }
.hero:has(.valentine) .greeting { text-transform: none; letter-spacing: .065em; font-size: 15px; }
.hero:has(.hanami) .greeting { text-transform: none; font-size: 15px; letter-spacing: .09em; }
.hero:has(.hanami) .greeting:lang(en) { font-size: 14px; letter-spacing: .02em; }
.hero.festive:has(.hanami) { padding-block: clamp(78px, 6vw, 98px) clamp(122px, 11.8vw, 178px); }
.holiday-art { width: 100%; aspect-ratio: 600 / 410; animation: rise .8s var(--ease) backwards; }
.holiday-art:not(.christmas) { aspect-ratio: 600 / 440; }
.hero:has(.children) h1 {
  font-family: var(--serif);
  font-weight: 800;
  letter-spacing: -.032em;
  line-height: 1.14;
}
.hero:has(.children) h1:lang(en) { font-size: clamp(42px, 5.25vw, 74px); }
.hero:has(.children) h1:not(:lang(en)) { letter-spacing: .015em; line-height: 1.22; }
.hero:has(.children) em { font-weight: inherit; font-style: normal; }
.hero:has(.children) .browse { box-shadow: 0 4px #ffad37; }
.hero:has(.children) .browse:active { box-shadow: 0 1px #ffad37; transform: translateY(3px); }
.spring-greeting { min-height: 34px; color: var(--holiday-ink); }
.hero.festive:has(.spring-greeting) { padding-top: clamp(72px, 5.4vw, 88px); }
.midnight { min-height: 29px; }
.buddy { position: absolute; width: clamp(76px, 7.9vw, 110px); bottom: 3.2%; left: 37%; }
@media (min-width: 941px) and (max-height: 850px) {
  .hero.festive { padding-block: 52px 82px; }
}
@media (max-width: 940px) {
  .buddy { bottom: 2%; left: 38%; width: 70px; }
}
@media (min-width: 701px) and (max-width: 1120px) {
  .hero:has(.holiday-art:not(.christmas)) { padding-bottom: 122px; }
  .hero:has(.children, .valentine), .hero.festive:has(.hanami) { padding-bottom: 142px; }
}
@media (max-width: 700px) {
  .hero.festive { padding-block: 54px 64px; gap: 28px; }
  .hero.festive:has(.hanami) { padding-block: clamp(54px, 11vw, 74px) clamp(82px, 19vw, 104px); }
  .hero:has(.hanami) .greeting:lang(en) { font-size: 13px; }
  .hero:has(.children) h1:lang(en) { font-size: clamp(32px, 10.5vw, 59px); }
  .hero:has(.children, .hanami) .actions:lang(ja) { gap: 12px; font-size: 13px; }
  .hero:has(.children, .hanami) .browse:lang(ja) { padding-inline: 12px; }
  .festive .greeting { margin-bottom: 14px; }
  .festive .greeting svg { width: 29px; }
  .festive .greeting::after { display: none; }
  .holiday-art { width: min(95%, 380px); }
  .buddy { left: 4%; bottom: 1%; width: clamp(54px, 16.8vw, 74px); }
}
</style>
