<script setup lang="ts">
import { Layers, ClipboardCheck, Activity, History, Globe, ShieldCheck } from 'lucide-vue-next'
import LandingFrame from '@/components/landing/LandingFrame.vue'
import MSHero from '@/components/music-switch/MSHero.vue'
import MSPlatforms from '@/components/music-switch/MSPlatforms.vue'
import MSHowItWorks from '@/components/music-switch/MSHowItWorks.vue'
import MSPricing from '@/components/music-switch/MSPricing.vue'

const details = [Layers, ClipboardCheck, Activity, History, Globe, ShieldCheck]
</script>

<template>
  <LandingFrame slug="music-switch" :details="details">
    <template #demo><MSHero /></template>
    <MSPlatforms />
    <MSHowItWorks />
    <template #pricing><MSPricing /></template>
  </LandingFrame>
</template>
