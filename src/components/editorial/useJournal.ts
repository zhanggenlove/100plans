import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { products } from '@/data/products'
import type { Locale, LocalizedString } from '@/types/product'

const topics: Record<string, LocalizedString> = {
  guide: { en: 'How-to', zh: '实用指南', ja: '使い方' },
  practice: { en: 'Everyday tips', zh: '日常灵感', ja: '日々の工夫' },
  design: { en: 'Design', zh: '设计手记', ja: 'デザイン' },
  development: { en: 'Development', zh: '开发故事', ja: '開発' },
  announcement: { en: 'News', zh: '动态', ja: 'お知らせ' },
}

export function useJournal() {
  const { locale, t } = useI18n()
  const formatter = computed(() => new Intl.DateTimeFormat(locale.value, {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }))
  const localize = (text: LocalizedString) => text[locale.value as Locale] ?? text.en
  const formatDate = (iso: string) => formatter.value.format(new Date(iso))
  function topic(id: string) {
    if (topics[id]) return localize(topics[id])
    return products.find(p => p.slug === id)?.name ?? id
  }
  return { locale, t, formatDate, localize, topic, topics: Object.keys(topics) }
}
