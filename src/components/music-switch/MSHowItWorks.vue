<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <section class="spread">
    <h2>{{ t('ms.howTitle') }}</h2>
    <ol>
      <li v-for="n in 3" :key="n">
        <span aria-hidden="true">0{{ n }}</span>
        <h3>{{ t(`ms.howS${n}`) }}</h3>
        <p class="copy">{{ t(`ms.howS${n}d`) }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 36px; }
span {
  display: flex;
  align-items: center;
  gap: 20px;
  font: italic 42px/1 var(--serif);
  letter-spacing: -.06em;
  color: var(--accent);
  margin-bottom: 22px;
}
span::after { content: ''; flex: 1; border-top: 1px dashed var(--line); }
p { margin-top: 8px; }
@media (max-width: 760px) {
  ol { grid-template-columns: 1fr; gap: 28px; }
  li { display: grid; grid-template-columns: 42px 1fr; column-gap: 18px; }
  span { grid-row: 1 / 3; align-self: start; font-size: 34px; }
  span::after { display: none; }
}
</style>
