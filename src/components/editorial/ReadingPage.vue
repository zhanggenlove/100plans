<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft } from 'lucide-vue-next'
import MarkdownIt from 'markdown-it'
import type { Locale } from '@/types/product'
import { titleParts } from '@/data/blog-meta'
import { renderPost } from './renderPost'

const props = defineProps<{
  back: string
  backLabel: string
  image?: string
  title: string
  source: string
  legal?: boolean
}>()
const { locale } = useI18n()
const outlineLabel = computed(() => ({ en: 'Contents', zh: '目录', ja: '目次' })[locale.value as Locale])
const md = new MarkdownIt()
const body = ref<HTMLElement>()
const documentText = computed(() => {
  if (!props.legal) return { title: props.title, sections: [], html: renderPost(props.source) }
  // Policies supply their own titles. Keep a single h1 in the masthead.
  const tokens = md.parse(props.source, {})
  const heading = tokens[0]?.type === 'heading_open' ? tokens.splice(0, 3) : []
  const title = heading[1]?.content || props.title
  const sections: string[] = []
  const firstLevel = tokens.find(token => token.type === 'heading_open')?.tag
  tokens.forEach((token, i) => {
    if (token.tag === firstLevel && token.type === 'heading_open') {
      token.attrSet('tabindex', '-1')
      token.attrSet('id', `section-${sections.length}`)
      sections.push(tokens[i + 1].content)
    }
    // Product policies start at h2, while site documents start at h1.
    if (heading[0]?.tag === 'h2' && /^h[3-6]$/.test(token.tag)) {
      token.tag = `h${Number(token.tag[1]) - 1}`
    }
  })
  return { title, sections, html: md.renderer.render(tokens, md.options, {}) }
})

function jump(index: number) {
  const el = body.value?.querySelector<HTMLElement>(`#section-${index}`)
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function selectSection(event: Event) {
  const menu = event.target as HTMLSelectElement
  if (menu.value !== '') jump(Number(menu.value))
  menu.value = ''
}
</script>

<template>
  <div class="wrap">
    <div class="reader" :class="{ legal, illustrated: !!$slots.illustration }">
      <router-link :to="back" class="back">
        <ArrowLeft :size="16" />
        <img v-if="image" :src="image" alt="" class="app-icon" width="28" height="28" />
        {{ backLabel }}
      </router-link>
      <header>
        <div>
          <slot name="meta" />
          <h1 v-if="$slots.illustration"><span v-for="(part, i) in titleParts(documentText.title)" :key="i">{{ part }}</span></h1>
          <h1 v-else>{{ documentText.title }}</h1>
        </div>
        <slot name="illustration" />
      </header>

      <div class="reading-body" :class="{ indexed: documentText.sections.length }">
        <nav v-if="documentText.sections.length" :aria-label="outlineLabel">
          <p>{{ outlineLabel }}</p>
          <button
            v-for="(section, i) in documentText.sections"
            :key="i"
            type="button"
            :aria-controls="`section-${i}`"
            @click="jump(i)"
          >{{ section }}</button>
          <select :aria-label="outlineLabel" @change="selectSection">
            <option value="">{{ outlineLabel }}</option>
            <option v-for="(section, i) in documentText.sections" :key="i" :value="i">{{ section }}</option>
          </select>
        </nav>
        <article v-if="source" ref="body" class="prose" :class="{ 'post-copy': !legal }" v-html="documentText.html" />
        <slot v-else name="empty" />
      </div>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.reader {
  max-width: 46rem;
  margin-inline: auto;
  padding-block: clamp(2rem, 4vw, 4rem) 6rem;
}
.reader.legal, .reader.illustrated { max-width: 66rem; }
.illustrated { position: relative; }
.illustrated header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28%;
  align-items: center;
  gap: 5%;
  margin-top: .75rem;
  padding-bottom: 2rem;
}
.illustrated header :slotted(svg) { width: 100%; }
.illustrated .reading-body { max-width: 44rem; margin-inline: auto; }
.back {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  min-height: 2.5rem;
  font-size: .875rem;
  color: var(--muted);
  transition: color .25s;
}
.back:hover { color: var(--ink); }
.back svg { transition: transform .3s var(--ease); }
.back:hover svg { transform: translateX(-4px); }
header {
  margin-top: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--line);
}
h1 {
  margin-top: 1rem;
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(2.25rem, 4.4vw, 3.75rem);
  line-height: 1.1;
  letter-spacing: -.04em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
h1:not(:lang(en)) { font-size: clamp(1.9rem, 4vw, 3rem); line-height: 1.35; letter-spacing: -.02em; }
h1 span { display: inline-block; max-width: 100%; }
.legal h1 { font-size: clamp(1.75rem, 4vw, 3.125rem); }
.reading-body { margin-top: 2.5rem; }
.indexed { display: grid; grid-template-columns: minmax(13rem, 25%) minmax(0, 1fr); gap: clamp(2rem, 5vw, 5rem); }
nav {
  align-self: start;
  position: sticky;
  top: calc(var(--header-height) + 1.75rem);
  overflow-y: auto;
  max-height: calc(100dvh - var(--header-height) - 4rem);
  scrollbar-width: thin;
  padding: .4rem;
}
nav p {
  margin-bottom: .875rem;
  font-size: .75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .12em;
}
nav button {
  display: block;
  text-align: left;
  padding: .375rem 0;
  color: var(--muted);
  font-size: .875rem;
  transition: color .25s;
  overflow-wrap: anywhere;
}
nav button:hover { color: var(--accent); }
nav select { display: none; }
article {
  --body-ink: color-mix(in srgb, var(--ink) 86%, var(--paper));
  --tw-prose-body: var(--body-ink);
  --tw-prose-bold: var(--ink);
  --tw-prose-links: var(--ink);
  --tw-prose-headings: var(--ink);
  --tw-prose-bullets: var(--accent);
  --tw-prose-hr: var(--line);
  --tw-prose-th-borders: var(--line);
  --tw-prose-td-borders: var(--line);
  --tw-prose-counters: var(--muted);
  --tw-prose-code: var(--ink);
  --tw-prose-quotes: var(--ink);
  --tw-prose-quote-borders: var(--accent);
  font-size: clamp(1.0625rem, 1.55vw, 1.1875rem);
  line-height: 1.85;
  max-width: none;
  overflow-wrap: anywhere;
}
.legal article { font-size: 1rem; }
.legal article :deep(p:first-child strong:only-child) { color: var(--muted); font-size: .9rem; font-weight: 500; }
article :deep(h2) {
  font-size: 1.4em;
  font-weight: 600;
  letter-spacing: -.025em;
  scroll-margin-top: 2rem;
}
article :deep(a) { text-decoration-color: var(--accent); text-underline-offset: .2em; }
article :deep(a:hover) { color: var(--accent); }
article :deep(table) { display: block; overflow-x: auto; }
article :deep(td), article :deep(th) { min-width: 7rem; padding-right: 1rem; }
@media (max-width: 850px) {
  .reader.legal { max-width: 46rem; }
  header { margin-top: 1.5rem; padding-bottom: 1.75rem; }
  .reading-body { margin-top: 1.75rem; }
  .indexed { display: block; }
  nav { position: static; padding: 0; margin-bottom: 1.75rem; overflow: visible; }
  nav p, nav button { display: none; }
  nav select {
    display: block;
    width: 100%;
    padding: .75rem;
    font-size: 1rem;
    border-radius: .6rem;
    background: var(--soft);
    color: var(--ink);
  }
}
@media (max-width: 720px) {
  .illustrated h1:not(:lang(en)) { font-size: clamp(1.55rem, 7.4vw, 1.9rem); }
  .illustrated { padding-top: 1.75rem; }
  .illustrated header { display: block; padding-bottom: 1.5rem; margin-top: 3rem; }
  .illustrated header :slotted(svg) {
    position: absolute;
    right: 0;
    top: .6rem;
    width: min(34vw, 8.5rem);
  }
}
</style>
