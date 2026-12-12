<script setup lang="ts">
import { AudioLines, Keyboard, PanelTop, Languages, Eye, SkipForward, Monitor, Power } from 'lucide-vue-next'
import LandingFrame from '@/components/landing/LandingFrame.vue'
import ZzzappyHero from '@/components/zzzappy/ZzzappyHero.vue'
import ZzzappyScreenshots from '@/components/zzzappy/ZzzappyScreenshots.vue'
import ZzzappyPricing from '@/components/zzzappy/ZzzappyPricing.vue'

const details = [AudioLines, Keyboard, PanelTop, Languages, Eye, SkipForward, Monitor, Power]
</script>

<template>
  <LandingFrame slug="zzzappy" :details="details">
    <template #demo><ZzzappyHero /></template>
    <ZzzappyScreenshots />
    <template #pricing><ZzzappyPricing /></template>
  </LandingFrame>
</template>
