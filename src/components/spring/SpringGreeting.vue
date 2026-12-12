<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { springYear, zodiac } from '@/stores/springCalendar'

const { t } = useI18n()
const { name, animal } = zodiac(springYear(new Date()))
</script>

<template>
  <div class="salute">
    <span class="seal" aria-hidden="true"><b>春</b></span>
    <span>{{ t('spring.greeting', { name, animal: t('spring.animals.' + animal) }) }}</span>
  </div>
</template>

<style scoped>
.salute { display: flex; align-items: center; gap: 17px; }
.salute:lang(en) { text-transform: none; font-size: clamp(12px, 3.6vw, 15px); letter-spacing: .02em; }
.salute::after { content: ''; width: 35px; height: 1px; background: currentColor; opacity: .5; }
.seal {
  width: 25px;
  height: 25px;
  border-radius: 3px;
  transform: rotate(42deg);
  display: grid;
  place-items: center;
  background: #cd241c;
  box-shadow: 0 0 0 1px #ffcd66, 0 0 0 2px #bc321c;
  margin-left: 6px;
}
.seal b { color: #ffedb2; font: 700 19px/1 var(--serif); letter-spacing: 0; transform: rotate(-42deg); }
@media (max-width: 810px) {
  .salute { gap: 12px; }
  .salute::after { display: none; }
}
</style>
