<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { blogPosts } from '@/data/blog'
import { postProducts } from '@/data/blog-meta'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { useJournal } from '@/components/editorial/useJournal'
import ReadingPage from '@/components/editorial/ReadingPage.vue'
import JournalSketch from '@/components/editorial/JournalSketch.vue'
import PostPreview from '@/components/editorial/PostPreview.vue'

const { t, locale, localize, formatDate, topic } = useJournal()
const route = useRoute()
const router = useRouter()
const preview = ref<InstanceType<typeof PostPreview>>()
const index = computed(() => blogPosts.findIndex(post => post.slug === route.params.slug))
const post = computed(() => blogPosts[index.value])
const previous = computed(() => blogPosts[index.value - 1])
const next = computed(() => blogPosts[index.value + 1])
const related = computed(() => post.value ? postProducts(post.value) : [])

function followLink(event: MouseEvent) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = (event.target as Element).closest<HTMLAnchorElement>('.post-copy a')
  if (!link) return
  const image = link.querySelector('img')
  if (link.hasAttribute('data-preview') && image) {
    event.preventDefault()
    preview.value?.open(image)
  } else if (link.origin === location.origin && /^\/(en|zh|ja)\//.test(link.pathname)) {
    event.preventDefault()
    router.push(link.pathname + link.search + link.hash)
  }
}

useSeoMeta(() => ({
  title: post.value ? localize(post.value.title) : t('blog.title'),
  description: post.value ? localize(post.value.excerpt) : t('blog.subtitle'),
  post: post.value,
  noindex: !post.value,
}))
</script>

<template>
  <ReadingPage
    :back="`/${locale}/blog`"
    :back-label="t('blog.backToList')"
    :title="post ? localize(post.title) : t('notFound.title')"
    :source="post ? localize(post.content) : ''"
    @click="followLink"
  >
    <template #meta>
      <div v-if="post" class="byline">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <router-link
          v-for="tag in post.tags"
          :key="tag"
          :to="{ path: `/${locale}/blog`, query: { tag } }"
        >
          {{ topic(tag) }}
        </router-link>
      </div>
    </template>
    <template v-if="post" #illustration>
      <JournalSketch :slug="post.slug" />
    </template>

    <template #empty>{{ t('notFound.message') }}</template>

    <PostPreview ref="preview" />
    <router-link v-for="product in related" :key="product.slug" :to="`/${locale}/app/${product.slug}`" class="related">
      <img :src="product.icon" width="50" height="50" alt="" class="app-icon" />
      <span>
        {{ product.name }}
        <small>{{ localize(product.subtitle) }}</small>
      </span>
      <ArrowUpRight :size="20" />
    </router-link>

    <nav v-if="post && (previous || next)" :aria-label="t('blog.title')">
      <router-link v-if="previous" :to="`/${locale}/blog/${previous.slug}`">
        <small><ArrowLeft :size="15" /> {{ t('blog.prev') }}</small>
        {{ localize(previous.title) }}
      </router-link>
      <router-link v-if="next" :to="`/${locale}/blog/${next.slug}`" class="next">
        <small>{{ t('blog.next') }} <ArrowRight :size="15" /></small>
        {{ localize(next.title) }}
      </router-link>
    </nav>
  </ReadingPage>
</template>

<style scoped>
.byline, small {
  font-size: .875rem;
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem .875rem;
  font-weight: 400;
}
.byline a::before { content: '#'; color: var(--accent); margin-right: .15rem; }
a { transition: color .2s; }
a:hover { color: var(--accent); }
.related {
  max-width: 44rem;
  margin-inline: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--soft);
  padding: 1.25rem;
  margin-top: 2.5rem;
  border-radius: 1rem;
  font-weight: 600;
}
.related + .related { margin-top: .75rem; }
.related small { margin-top: .125rem; }
.related svg { margin-left: auto; flex-shrink: 0; transition: transform .35s var(--ease); }
.related:hover svg { transform: translate(3px, -3px); }
nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  border-top: 1px solid var(--line);
  margin-top: 3.5rem;
  padding-top: 2rem;
}
nav a { font-weight: 500; }
nav small { margin-bottom: .5rem; gap: .5rem; }
.next { grid-column: 2; text-align: right; }
.next small { justify-content: flex-end; }
@media (max-width: 580px) {
  nav { grid-template-columns: 1fr; }
  .next { grid-column: 1; }
  .related { padding-inline: 1rem; }
}
</style>
