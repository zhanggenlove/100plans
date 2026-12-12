<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/home/HeroSection.vue'
import ProductGrid from '@/components/home/ProductGrid.vue'
import TestimonialSection from '@/components/home/TestimonialSection.vue'
import { useSeoMeta } from '@/composables/useSeoMeta'

const { t, locale } = useI18n()
useSeoMeta(() => ({
  title: [t('hero.title'), t('hero.lead') + t('hero.emphasis')].join(locale.value === 'en' ? ' ' : ''),
  description: t('hero.subtitle'),
}))
</script>

<template>
  <div class="wrap">
    <HeroSection />
    <ProductGrid />
    <TestimonialSection />
  </div>
</template>
