<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/home/HeroSection.vue'
import ProductGrid from '@/components/home/ProductGrid.vue'
import TestimonialSection from '@/components/home/TestimonialSection.vue'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { useSeasonStore } from '@/stores/season'

const SnowHills = defineAsyncComponent(() => import('@/components/christmas/SnowHills.vue'))
const season = useSeasonStore()
const { t, locale } = useI18n()
useSeoMeta(() => ({
  title: [t('hero.title'), t('hero.lead') + t('hero.emphasis')].join(locale.value === 'en' ? ' ' : ''),
  description: t('hero.subtitle'),
}))
</script>

<template>
  <div>
    <div :class="{ 'winter-sky': season.christmas }">
      <SnowHills v-if="season.christmas" />
      <div class="wrap"><HeroSection /></div>
    </div>
    <div class="wrap">
      <ProductGrid />
      <TestimonialSection />
    </div>
  </div>
</template>

<style scoped>
.winter-sky {
  position: relative;
  overflow: clip;
  background:
    radial-gradient(ellipse at 78% 65%, color-mix(in srgb, var(--glint) 11%, transparent), transparent 41%),
    linear-gradient(var(--sky), var(--horizon) 95%);
}
.winter-sky .wrap { position: relative; }
</style>
