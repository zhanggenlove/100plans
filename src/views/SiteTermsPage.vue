<script setup lang="ts">
import PolicyPage from '@/components/editorial/PolicyPage.vue'
import { siteTerms } from '@/data/site-legal'
</script>

<template>
  <PolicyPage kind="terms" :site="siteTerms" />
</template>
