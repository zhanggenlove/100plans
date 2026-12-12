<script setup lang="ts">
import { computed, onServerPrefetch, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProduct } from '@/composables/useProduct'
import { useSeoMeta } from '@/composables/useSeoMeta'
import { hasPolicy, loadPolicy } from '@/data/policy-loader'
import type { Locale, LocalizedString } from '@/types/product'
import ReadingPage from './ReadingPage.vue'

const props = defineProps<{
  kind: 'privacy' | 'terms'
  site?: LocalizedString
  slugOverride?: string
}>()
const { locale, t } = useI18n()
const { product, slug } = useProduct(props.slugOverride)
const policy = ref<LocalizedString>()
const loading = ref(false)
const failed = ref(false)
const retry = ref(0)
const language = computed(() => locale.value as Locale)
const source = computed(() => (props.site ?? policy.value)?.[language.value] ?? '')
const title = computed(() => props.site
  ? t(props.kind === 'privacy' ? 'footer.sitePrivacy' : 'footer.siteTerms')
  : t(`product.${props.kind}`),
)
const path = computed(() => product.value ? `/${locale.value}/app/${product.value.slug}` : `/${locale.value}`)
const messages = computed(() => ({
  en: { missing: 'This document is not available yet.', loading: 'Loading…', error: 'Could not load this document.', retry: 'Try again' },
  zh: { missing: '这份文档尚未发布。', loading: '正在加载…', error: '文档加载失败。', retry: '重试' },
  ja: { missing: 'この文書はまだ公開されていません。', loading: '読み込み中…', error: '文書を読み込めませんでした。', retry: '再試行' },
})[language.value])

if (import.meta.env.SSR && !props.site) {
  onServerPrefetch(async () => {
    policy.value = (await loadPolicy(slug.value))?.[props.kind]
  })
} else if (!props.site) {
  watch([slug, retry], async ([id], _, onCleanup) => {
    let cancelled = false
    onCleanup(() => { cancelled = true })
    policy.value = undefined
    failed.value = false
    if (!id) return
    loading.value = true
    try {
      const data = await loadPolicy(id)
      if (!cancelled) policy.value = data?.[props.kind]
    } catch {
      if (!cancelled) failed.value = true
    } finally {
      if (!cancelled) loading.value = false
    }
  }, { immediate: true })
}

useSeoMeta(() => ({
  title: product.value ? `${title.value} — ${product.value.name}` : title.value,
  description: `${product.value?.name ?? '100Plans'} · ${title.value}`,
  noindex: !props.site && !hasPolicy(slug.value),
}))
</script>

<template>
  <ReadingPage
    :title="title"
    :source="source"
    :back="path"
    :back-label="product?.name ?? t('product.backToHome')"
    :image="product?.icon"
    legal
  >
    <template #meta>
      <nav v-if="source" :aria-label="t('product.legal')">
        <router-link :to="`${path}/privacy`">{{ t(site ? 'footer.sitePrivacy' : 'product.privacy') }}</router-link>
        <router-link :to="`${path}/terms`">{{ t(site ? 'footer.siteTerms' : 'product.terms') }}</router-link>
      </nav>
    </template>
    <template #empty>
      <p role="status">
        <template v-if="loading">{{ messages.loading }}</template>
        <template v-else-if="failed">
          {{ messages.error }}
          <button type="button" @click="retry++">{{ messages.retry }}</button>
        </template>
        <template v-else>
          {{ product ? messages.missing : t('product.notFound') }}
          <a href="mailto:zhanggenlove@gmail.com">zhanggenlove@gmail.com</a>
        </template>
      </p>
    </template>
  </ReadingPage>
</template>

<style scoped>
nav {
  display: flex;
  flex-wrap: wrap;
  gap: .25rem 1.25rem;
  font-size: .875rem;
  color: var(--muted);
  padding-bottom: .5rem;
}
nav a { padding-block: .375rem; transition: color .25s; }
nav a:hover, nav a[aria-current] { color: var(--ink); }
nav a[aria-current] { box-shadow: inset 0 -2px var(--accent); }
p { color: var(--muted); line-height: 2; }
p a, p button { color: var(--ink); text-decoration: underline var(--accent); text-underline-offset: .25rem; }
</style>
