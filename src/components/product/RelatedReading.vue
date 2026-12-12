<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/types/product'
import type { BlogPost } from '@/types/blog'

declare const __BLOG_LINKS__: Pick<BlogPost, 'slug' | 'title' | 'tags'>[]

const props = defineProps<{ slug: string }>()
const { locale } = useI18n()
const language = computed(() => locale.value as Locale)
const heading = { en: 'Related reading', zh: '延伸阅读', ja: '関連記事' }
const articles = computed(() => __BLOG_LINKS__.filter(post => post.tags.includes(props.slug)))
</script>

<template>
  <section v-if="articles.length" class="reading">
    <h2>{{ heading[language] }}</h2>
    <ul>
      <li v-for="post in articles" :key="post.slug">
        <router-link :to="`/${language}/blog/${post.slug}`">
          {{ post.title[language] }}
          <ArrowUpRight :size="20" aria-hidden="true" />
        </router-link>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.reading {
  --gap: var(--space, clamp(44px, 6vw, 90px));
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 7fr);
  gap: var(--gap);
  padding-block: var(--gap);
  border-top: 1px solid var(--line);
}
h2 { font: 500 clamp(28px, 2.7vw, 42px)/1.15 var(--serif); letter-spacing: -.035em; }
li + li { border-top: 1px solid var(--line); }
a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  min-height: 44px;
  padding-block: 10px;
  font-size: clamp(17px, 1.4vw, 21px);
  line-height: 1.5;
  font-weight: 550;
  text-wrap: pretty;
  transition: color .2s;
}
svg { color: var(--accent); transition: transform .3s var(--ease); }
a:is(:hover, :focus-visible) { color: var(--accent); }
a:is(:hover, :focus-visible) svg { transform: translate(2px, -2px); }
@media (max-width: 760px) {
  .reading { grid-template-columns: 1fr; gap: 16px; }
}
</style>
