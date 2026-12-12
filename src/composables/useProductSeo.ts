import { useI18n } from 'vue-i18n'
import { productSearch } from '@/data/product-search'
import type { Locale, Product } from '@/types/product'
import { useSeoMeta } from './useSeoMeta'

export function useProductSeo(getProduct: () => Product | undefined) {
  const { locale, t } = useI18n()
  useSeoMeta(() => {
    const product = getProduct()
    if (!product) return { title: t('product.notFound'), description: t('notFound.message'), noindex: true }
    const language = locale.value as Locale
    const copy = productSearch[product.slug]
    return {
      product,
      title: copy?.title[language] ?? `${product.name} · ${product.subtitle[language]}`,
      description: copy?.description[language] ?? product.description[language],
    }
  })
}
