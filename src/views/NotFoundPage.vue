<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowLeft } from 'lucide-vue-next'
import { useSeoMeta } from '@/composables/useSeoMeta'
import StudioSketch from '@/components/editorial/StudioSketch.vue'

const { t, locale } = useI18n()

useSeoMeta(() => ({
  title: t('notFound.title'),
  description: t('notFound.message'),
  noindex: true,
}))
</script>

<template>
  <section class="wrap">
    <StudioSketch scene="flight" />
    <h1>{{ t('notFound.title') }}</h1>
    <p>{{ t('notFound.message') }}</p>
    <router-link :to="`/${locale}`">
      <ArrowLeft :size="17" />
      {{ t('notFound.backHome') }}
    </router-link>
  </section>
</template>

<style scoped>
section {
  display: flex;
  min-height: 68vh;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  padding-block: 2rem 5rem;
}
section > svg { width: 15rem; margin-bottom: -1.5rem; }
h1 {
  font-family: var(--serif);
  font-size: clamp(7rem, 13vw, 10rem);
  letter-spacing: -.045em;
  line-height: 1;
}
p { color: var(--muted); margin: 1.25rem 0 2rem; text-wrap: balance; }
a {
  display: flex;
  gap: .625rem;
  align-items: center;
  color: var(--paper);
  background-color: var(--ink);
  border-radius: 2rem;
  font-size: .925rem;
  padding: .8rem 1.5rem;
}
a svg { transition: transform .35s var(--ease); }
a:hover svg { transform: translateX(-4px); }
</style>
