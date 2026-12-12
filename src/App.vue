<script setup lang="ts">
import { scenes } from '@/components/holiday/scenes'
import { useSeasonStore } from '@/stores/season'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import BackToTop from '@/components/common/BackToTop.vue'
import CommandPalette from '@/components/common/CommandPalette.vue'

const season = useSeasonStore()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main-content" class="skip sr-only focus:not-sr-only">{{ $t('nav.skip') }}</a>
    <AppHeader />
    <main id="main-content" class="flex-1" :class="{ 'below-lights': season.active && $route.name !== 'home' }" tabindex="-1">
      <router-view v-slot="{ Component, route }">
        <Transition name="page">
          <component :is="Component" :key="route.path" />
        </Transition>
      </router-view>
    </main>
    <AppFooter />
    <component v-if="season.active" :is="scenes[season.active].atmosphere" :paused="!season.effects" />
    <BackToTop />
    <CommandPalette />
  </div>
</template>

<style>
#main-content { padding-top: var(--header-height); outline: 0; }
#main-content.below-lights { padding-top: calc(var(--header-height) + 22px); }
:is([data-holiday="halloween"], [data-holiday="children"], [data-holiday="valentine"]) #main-content.below-lights { padding-top: calc(var(--header-height) + 34px); }
[data-holiday="spring"] #main-content.below-lights { padding-top: calc(var(--header-height) + 46px); }
[data-holiday="hanami"] #main-content.below-lights { padding-top: calc(var(--header-height) + 62px); }
.skip:focus {
  position: fixed;
  z-index: 105;
  inset: 1rem auto auto 1rem;
  border-radius: .5rem;
  background: var(--ink);
  color: var(--paper);
  padding: .625rem 1rem;
}
.page-enter-active { transition: opacity .34s var(--ease); }
.page-enter-from { opacity: 0; }
.page-leave-active { display: none; }
</style>
