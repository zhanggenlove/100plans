import { SUPPORTED_LOCALES } from './router/routes'
import type { BlogPost } from './types/blog'
import type { Locale, Product } from './types/product'

export const SITE_BASE = 'https://100plans.app'
export const languageTag = (locale: Locale) => locale === 'zh' ? 'zh-CN' : locale
const ogLocales = { zh: 'zh_CN', ja: 'ja_JP', en: 'en_US' }
const studio = {
  '@type': 'Organization', '@id': SITE_BASE + '/#studio', name: '100Plans',
  url: SITE_BASE + '/', sameAs: ['https://github.com/zhanggenlove', 'https://x.com/Rootzhanggen'],
}
export const website = {
  '@type': 'WebSite', '@id': SITE_BASE + '/#website', url: SITE_BASE + '/',
  name: '100Plans', inLanguage: SUPPORTED_LOCALES.map(languageTag), publisher: studio,
}

export function alternateUrls(path: string) {
  const localized = (locale: Locale) => SITE_BASE + path.replace(/^\/[^/]+/, '/' + locale)
  return [
    ...SUPPORTED_LOCALES.map(locale => ({ language: languageTag(locale), url: localized(locale) })),
    { language: 'x-default', url: localized('en') },
  ]
}

export interface SeoMeta {
  title: string
  description: string
  post?: BlogPost
  product?: Product
  noindex?: boolean
}

function software(product: Product, url: string, description: string) {
  const released = product.status === 'released'
  const store = product.appStoreUrl ?? product.gumroadUrl ?? product.websiteUrl
  const usd = product.pricing.items?.find(item => /^\$\d+(\.\d+)?$/.test(item.price))
  const price = product.pricing.type === 'paid' ? usd?.price.slice(1) : 0
  // The visible App Store score belongs to a third-party review platform.
  return {
    '@type': 'SoftwareApplication', name: product.name, description, url,
    image: new URL(product.icon, SITE_BASE).href,
    operatingSystem: product.platforms.join(', '),
    applicationCategory: product.category.en,
    author: studio,
    ...(released && store && price != null && {
      offers: { '@type': 'Offer', url: store, price, priceCurrency: 'USD' },
    }),
  }
}

export function pageHead(path: string, meta: SeoMeta) {
  const { product, post, noindex } = meta
  const locale = path.split('/')[1] as Locale
  const url = SITE_BASE + path
  const title = meta.title + ' — 100Plans'
  const description = meta.description.trim().replace(/\s+/g, ' ')
  const slug = path.match(/^\/[^/]+\/app\/([\w-]+)/)?.[1]
  const image = SITE_BASE + '/og/' + (post ? 'blog/' + locale + '/' + post.slug : slug ?? 'default') + '.png'
  const data = post ? {
    '@type': 'BlogPosting', url, mainEntityOfPage: url, headline: post.title[locale],
    description, image, inLanguage: languageTag(locale),
    datePublished: post.date, dateModified: post.updated ?? post.date,
    author: studio, publisher: studio,
  } : product ? software(product, url, description) : path === '/' + locale ? website : undefined

  const properties: Record<string, string> = {
    'og:site_name': '100Plans', 'og:type': post ? 'article' : 'website',
    'og:title': title, 'og:description': description, 'og:image': image,
    'og:url': url, 'og:locale': ogLocales[locale] ?? 'en_US',
    ...(post && { 'article:published_time': post.date, 'article:modified_time': post.updated ?? post.date }),
  }
  const names: Record<string, string> = {
    description, robots: noindex ? 'noindex, follow' : 'max-image-preview:large',
    'twitter:card': 'summary_large_image', 'twitter:site': '@Rootzhanggen',
    'twitter:title': title, 'twitter:description': description, 'twitter:image': image,
  }
  const links: Record<string, string>[] = noindex ? [] : [
    { rel: 'canonical', href: url },
    ...alternateUrls(path).map(({ language, url }) => ({ rel: 'alternate', hreflang: language, href: url })),
  ]
  return {
    title, names, properties, links, noindex,
    json: data && !noindex ? JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c') : null,
  }
}

export type PageHead = ReturnType<typeof pageHead>
