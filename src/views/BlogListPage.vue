<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { blogPosts } from '@/data/blog'
import { postProducts, titleParts } from '@/data/blog-meta'
import CoverArt from '@/components/home/CoverArt.vue'
import { useSeoMeta } from '@/composables/useSeoMeta'
import EditorialMasthead from '@/components/editorial/EditorialMasthead.vue'
import { useJournal } from '@/components/editorial/useJournal'

const { locale, t, localize, topic, topics } = useJournal()

useSeoMeta(() => ({
  title: t('blog.searchTitle'),
  description: t('blog.subtitle'),
}))

const tags = [...new Set(blogPosts.flatMap(post => post.tags))]
const filters = topics.filter(tag => tags.includes(tag))
const entries = blogPosts.map(post => ({
  ...post, app: postProducts(post)[0],
}))
const route = useRoute()
const router = useRouter()
const selected = computed(() => {
  const tag = route.query.tag
  return typeof tag === 'string' && tags.includes(tag) ? tag : ''
})
function filterBy(tag: string) {
  if (tag === selected.value) return
  router.replace({ query: { ...route.query, tag: tag || undefined } })
}
const filtered = computed(() => selected.value
  ? entries.filter(p => p.tags.includes(selected.value))
  : entries,
)
</script>

<template>
  <div class="wrap">
    <div class="journal">
      <EditorialMasthead
        :label="t('blog.title')"
        :title="localize({ en: 'Studio notes', zh: '工作室手记', ja: '開発ノート' })"
        scene="post"
      >
        {{ t('blog.subtitle') }}
      </EditorialMasthead>

      <div class="filters" role="group" :aria-label="localize({ en: 'Topic', zh: '话题', ja: 'トピック' })">
        <button
          v-for="tag in ['', ...filters]"
          :key="tag"
          type="button"
          :aria-pressed="selected === tag"
          @click="filterBy(tag)"
        >
          {{ tag ? topic(tag) : t('blog.allPosts') }}
        </button>
        <button v-if="selected && !filters.includes(selected)" type="button" aria-pressed="true" @click="filterBy('')">
          {{ topic(selected) }} ×
        </button>
      </div>

      <TransitionGroup tag="div" name="reorder" aria-live="polite" class="entries">
        <article v-for="post in filtered" :key="post.slug" class="tile">
          <CoverArt :slug="post.app?.slug ?? 'studio'" :icon="post.app?.icon ?? '/favicon.svg'" />
          <div>
            <h2>
              <router-link :to="`/${locale}/blog/${post.slug}`">
                <span v-for="(part, i) in titleParts(localize(post.title))" :key="i">{{ part }}</span>
                <ArrowUpRight class="arrow" :size="26" :stroke-width="1.5" aria-hidden="true" />
              </router-link>
            </h2>
            <p>{{ localize(post.excerpt) }}</p>
            <div class="topics">
              <button
                v-for="tag in post.tags"
                :key="tag"
                type="button"
                :aria-pressed="selected === tag"
                @click="filterBy(selected === tag ? '' : tag)"
              >
                {{ topic(tag) }}
              </button>
            </div>
          </div>
        </article>
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.journal { max-width: 66rem; margin-inline: auto; padding-bottom: 6rem; }
.filters { display: flex; flex-wrap: wrap; gap: .375rem; margin-bottom: 1.5rem; }
.filters button {
  font-size: .875rem;
  font-weight: 500;
  padding: .6rem 1.1rem;
  color: var(--muted);
  border: 1px solid var(--line);
  border-radius: 2rem;
  transition: background .2s, color .2s, border-color .2s;
}
.filters button:hover { border-color: var(--ink); color: var(--ink); }
.filters button[aria-pressed="true"] {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}
.entries { position: relative; border-bottom: 1px solid var(--line); }
article {
  display: grid;
  grid-template-columns: 26% minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5vw, 3rem);
  position: relative;
  border-top: 1px solid var(--line);
  padding: 2.25rem 4rem 2rem 0;
}
.art { pointer-events: none; }
h2 {
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(1.4rem, 2.6vw, 2rem);
  line-height: 1.25;
  letter-spacing: -.025em;
  text-wrap: balance;
}
h2 span { display: inline-block; max-width: 100%; }
h2:not(:lang(en)) { font-size: clamp(1.25rem, 2.2vw, 1.75rem); line-height: 1.45; }
a { transition: color .25s; }
a::after { content: ''; position: absolute; inset: 0; }
.arrow {
  position: absolute;
  top: 2.85rem;
  right: .35rem;
  transition: transform .4s var(--ease);
}
a:is(:hover,:focus-visible) .arrow { transform: translate(3px, -3px); }
p { color: var(--muted); line-height: 1.7; margin: .75rem 0 .6rem; text-wrap: pretty; }
.topics { display: flex; flex-wrap: wrap; gap: 0 1rem; }
.topics button {
  position: relative;
  color: var(--muted);
  font-size: .8rem;
  font-weight: 500;
  padding-block: .4rem;
  transition: color .25s;
}
.topics button::before { content: '#'; color: var(--accent); padding-right: .15rem; }
.topics button:hover, a:is(:hover, :focus-visible) { color: var(--accent); }
.reorder-enter-active, .reorder-move { transition: opacity .4s, transform .48s var(--ease); }
.reorder-enter-from { opacity: 0; transform: translateY(8px); }
.reorder-leave-active { width: 100%; position: absolute; pointer-events: none; transition: opacity .14s; }
.reorder-leave-to { opacity: 0; }
@media (max-width: 720px) {
  .journal { padding-bottom: 4rem; }
  .filters button { font-size: .8rem; padding: .5rem .8rem; }
  article { grid-template-columns: minmax(0,1fr); padding: 1.5rem 0 1.25rem; gap: 1.2rem; }
  .art { height: min(42vw, 11rem); overflow: hidden; }
  .art :deep(svg) { max-height: 11rem; }
  .art :deep(img) { max-width: 6rem; }
  h2 { padding-right: 1.75rem; }
  p { font-size: .925rem; }
  .arrow { width: 1.25rem; top: calc(min(42vw, 11rem) + 2.82rem); right: 0; }
}
</style>
