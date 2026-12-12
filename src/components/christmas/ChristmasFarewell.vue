<script setup lang="ts">
import SantaSleigh from './SantaSleigh.vue'
import SnowHills from './SnowHills.vue'
</script>

<template>
  <div class="farewell">
    <SnowHills />
    <p>{{ $t('christmas.wish') }}</p>
    <SantaSleigh class="sleigh" />
  </div>
</template>

<style scoped>
.farewell {
  height: clamp(265px, 22vw, 360px);
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(var(--paper), var(--sky) 55%, var(--horizon));
}
p {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 500;
  font-size: clamp(1.6rem, 2.8vw, 2.5rem);
  color: var(--spruce);
  position: relative;
  text-align: center;
  text-wrap: balance;
}
p:not(:lang(en)) { font-style: normal; font-size: clamp(1.25rem, 2.1vw, 1.875rem); font-weight: 600; }
.sleigh { position: relative; width: clamp(200px, 17.5vw, 295px); margin: 1.25rem 0 1.5rem; }
@media (max-width: 700px) {
  .farewell { height: 220px; }
  p { max-width: 90vw; }
  p:not(:lang(en)) { font-size: clamp(1rem, 4.7vw, 1.25rem); }
  .sleigh { margin-block: 1rem .5rem; width: 185px; }
}
</style>
