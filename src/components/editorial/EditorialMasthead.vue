<script setup lang="ts">
import StudioSketch from './StudioSketch.vue'

defineProps<{ label: string, title: string, scene: 'desk' | 'post' }>()
</script>

<template>
  <header class="masthead">
    <div>
      <p class="label">{{ label }}</p>
      <h1>{{ title }}<span aria-hidden="true">.</span></h1>
      <p class="intro"><slot /></p>
    </div>
    <StudioSketch :scene="scene" />
  </header>
</template>

<style scoped>
.masthead {
  display: grid;
  grid-template-columns: 1fr 33%;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  padding-block: clamp(3.25rem, 6.3vw, 6rem);
}
.masthead svg { width: 100%; }
.label {
  color: var(--muted);
  font-size: .75rem;
  font-weight: 600;
  letter-spacing: .13em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: .8rem;
}
.label::before {
  content: '';
  width: 1.75rem;
  height: 2px;
  background: var(--accent);
}
h1 {
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(2.6rem, 5.8vw, 5.25rem);
  line-height: 1.08;
  letter-spacing: -.055em;
  text-wrap: balance;
  margin-block: 1.3rem;
}
h1:not(:lang(en)) {
  font-size: clamp(2rem, 5vw, 4.25rem);
  line-height: 1.25;
  letter-spacing: -.02em;
}
h1 span { color: var(--accent); }
.intro {
  font-size: clamp(1rem, 1.4vw, 1.125rem);
  line-height: 1.8;
  color: var(--muted);
  max-width: 53ch;
  text-wrap: pretty;
}
@media (max-width: 720px) {
  .masthead { display: block; position: relative; padding: 2.75rem 0 2.2rem; }
  .masthead svg { position: absolute; right: 0; top: .9rem; width: 6.75rem; }
  h1 { margin: 2.1rem 0 1rem; }
}
</style>
