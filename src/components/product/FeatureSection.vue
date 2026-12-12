<script setup lang="ts">
import type { LucideIcon } from 'lucide-vue-next'
import {
  Activity, ArrowLeftRight, BarChart3, BellRing, Brain, Clipboard, Cloud, Edit, Eye,
  EyeOff, FileArchive, FolderOpen, Gamepad2, Globe, Languages, Layers, ListMusic,
  Lock, MessageSquare, Paintbrush, Palette, Pause, PieChart, Receipt, ScanLine,
  Share2, Smartphone, Sparkles, Star, TrendingUp, Video, Wifi, Zap,
} from 'lucide-vue-next'

const icons: Record<string, LucideIcon> = {
  Activity, ArrowLeftRight, BarChart3, BellRing, Brain, Clipboard, Cloud, Edit, Eye,
  EyeOff, FileArchive, FolderOpen, Gamepad2, Globe, Languages, Layers, ListMusic,
  Lock, MessageSquare, Paintbrush, Palette, Pause, PieChart, Receipt, ScanLine,
  Share2, Smartphone, Sparkles, Star, TrendingUp, Video, Wifi, Zap,
}

defineProps<{ features: { icon: string; title: string; description: string }[] }>()
</script>

<template>
  <ul class="features">
    <li v-for="feature in features" :key="feature.title">
      <component :is="icons[feature.icon] ?? Star" :size="24" :stroke-width="1.6" aria-hidden="true" />
      <h3>{{ feature.title }}</h3>
      <p>{{ feature.description }}</p>
    </li>
  </ul>
</template>

<style scoped>
.features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px clamp(24px, 4vw, 60px);
}
svg { color: var(--accent); margin-block: 4px 16px; }
h3 { font-size: 17px; font-weight: 600; line-height: 1.4; text-wrap: balance; }
p { margin-top: 7px; font-size: 15px; color: var(--muted); line-height: 1.75; text-wrap: pretty; }
@media (max-width: 540px) {
  .features { grid-template-columns: 1fr; gap: 24px; }
  li { display: grid; grid-template-columns: 24px 1fr; column-gap: 18px; }
  svg { margin-block: 0; grid-row: span 2; }
}
</style>
