<script setup lang="ts">
import PolicyPage from '@/components/editorial/PolicyPage.vue'

defineProps<{ slugOverride?: string }>()
</script>

<template>
  <PolicyPage kind="terms" :slug-override="slugOverride" />
</template>
