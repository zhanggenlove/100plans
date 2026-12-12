<script setup lang="ts">
import PolicyPage from '@/components/editorial/PolicyPage.vue'
import { sitePrivacy } from '@/data/site-legal'
</script>

<template>
  <PolicyPage kind="privacy" :site="sitePrivacy" />
</template>
