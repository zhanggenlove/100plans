import { onBeforeUnmount, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import type { BlogPost } from '../types/blog'
import type { Locale } from '../types/product'
import { SUPPORTED_LOCALES } from '../router/routes'

/** Production site origin for canonical, og:url, and alternate links */
export const SITE_BASE = 'https://100plans.app'

const SEO_MANAGED = 'data-seo-managed'
const SEO_SCOPE_SEO_META = 'useSeoMeta'
const SEO_SCOPE_JSONLD = 'product-jsonld'

interface SeoMeta {
  title?: string
  description?: string
  post?: BlogPost
}

export function alternateUrls(path: string) {
  return [...SUPPORTED_LOCALES, 'x-default'].map(locale => ({
    language: locale === 'zh' ? 'zh-CN' : locale,
    url: SITE_BASE + path.replace(/^\/[^/]+/, '/' + (locale === 'x-default' ? 'en' : locale)),
  }))
}

export function blogPosting(post: BlogPost, locale: Locale) {
  const url = `${SITE_BASE}/${locale}/blog/${post.slug}`
  const studio = { '@type': 'Organization', name: '100Plans', url: SITE_BASE }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    url,
    mainEntityOfPage: url,
    headline: post.title[locale],
    description: post.excerpt[locale],
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
    image: `${SITE_BASE}/og/blog/${locale}/${post.slug}.png`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: studio,
    publisher: studio,
  }
}

export function localeToOgLocale(locale: string): string {
  const map: Record<string, string> = {
    zh: 'zh_CN',
    ja: 'ja_JP',
    en: 'en_US',
  }
  return map[locale] ?? 'en_US'
}

/** Escape `"` and `\` for use inside a double-quoted CSS attribute selector value */
function escapeAttrSelectorValue(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
}

function upsertManagedMeta(
  attrs: { property?: string; name?: string },
  content: string,
  scope: string
): void {
  const key = attrs.property ?? attrs.name
  if (!key) return
  const attrName = attrs.property ? 'property' : 'name'
  const selector = `meta[${attrName}="${escapeAttrSelectorValue(key)}"]`
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(SEO_MANAGED, scope)
    if (attrs.property) el.setAttribute('property', attrs.property)
    if (attrs.name) el.setAttribute('name', attrs.name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string, scope: string): void {
  const selector = `link[rel="canonical"][${SEO_MANAGED}="${scope}"]`
  let el = document.head.querySelector(selector) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    el.setAttribute(SEO_MANAGED, scope)
    document.head.appendChild(el)
  }
  el.href = href
}

function removeManagedElements(scope: string): void {
  document.head.querySelectorAll(`[${SEO_MANAGED}="${scope}"]`).forEach((el) => el.remove())
}

export interface ProductJsonLdData {
  name: string
  description: string
  url: string
  icon?: string
  rating?: number
  ratingCount?: number
  price?: number | string
  /** ISO 4217, default USD */
  priceCurrency?: string
  platforms?: string[]
}

export function useProductJsonLd(getter: () => ProductJsonLdData | null) {
  watchEffect(() => {
    removeManagedElements(SEO_SCOPE_JSONLD)
    const data = getter()
    if (!data) return

    const json: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: data.name,
      description: data.description,
      url: data.url,
    }
    if (data.icon) json.image = data.icon
    if (data.rating != null && data.ratingCount != null) {
      json.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: data.rating,
        ratingCount: data.ratingCount,
      }
    }
    if (data.price != null) {
      json.offers = {
        '@type': 'Offer',
        price: data.price,
        priceCurrency: data.priceCurrency ?? 'USD',
      }
    }
    if (data.platforms?.length) {
      json.operatingSystem = data.platforms.join(', ')
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute(SEO_MANAGED, SEO_SCOPE_JSONLD)
    script.textContent = JSON.stringify(json)
    document.head.appendChild(script)
  })

  onBeforeUnmount(() => {
    removeManagedElements(SEO_SCOPE_JSONLD)
  })
}

export function useSeoMeta(meta: () => SeoMeta) {
  const route = useRoute()

  let initialTitle: string | undefined
  let initialDescriptionAttr: string | null | undefined
  let descriptionMetaWasCreated = false

  watchEffect(() => {
    const { title, description, post } = meta()
    const locale = (route.params.locale as Locale) ?? 'en'
    const path = route.path.replace(/\/$/, '')
    const currentUrl = SITE_BASE + path
    const article = post && blogPosting(post, locale)

    if (initialTitle === undefined) {
      initialTitle = document.title
    }
    if (title !== undefined) {
      document.title = `${title} — 100Plans`
    }

    if (description !== undefined) {
      let descEl = document.querySelector(
        `meta[name="description"][${SEO_MANAGED}="${SEO_SCOPE_SEO_META}"]`
      ) as HTMLMetaElement | null
      if (!descEl) {
        descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
        if (descEl) {
          if (initialDescriptionAttr === undefined) {
            initialDescriptionAttr = descEl.getAttribute('content')
          }
          descEl.setAttribute('content', description)
        } else {
          descEl = document.createElement('meta')
          descEl.name = 'description'
          descEl.setAttribute(SEO_MANAGED, SEO_SCOPE_SEO_META)
          descEl.setAttribute('content', description)
          document.head.appendChild(descEl)
          descriptionMetaWasCreated = true
        }
      } else {
        descEl.setAttribute('content', description)
      }
    }

    const ogTitle =
      title ??
      (document.title.replace(/\s*—\s*100Plans\s*$/, '').trim() || '100Plans')
    const descContent =
      description ??
      (document.querySelector('meta[name="description"]') as HTMLMetaElement | null)?.getAttribute(
        'content'
      ) ??
      ''

    upsertManagedMeta({ property: 'og:title' }, ogTitle, SEO_SCOPE_SEO_META)
    upsertManagedMeta({ property: 'og:description' }, descContent, SEO_SCOPE_SEO_META)
    upsertManagedMeta({ property: 'og:type' }, article ? 'article' : 'website', SEO_SCOPE_SEO_META)
    upsertManagedMeta({ property: 'og:url' }, currentUrl, SEO_SCOPE_SEO_META)

    // The two custom landing pages use static routes without a slug parameter.
    const slug = route.path.match(/^\/[^/]+\/app\/([\w-]+)/)?.[1]
    const ogImageUrl = article?.image ?? (slug
      ? `${SITE_BASE}/og/${slug}.png`
      : `${SITE_BASE}/og/default.png`)
    upsertManagedMeta({ property: 'og:image' }, ogImageUrl, SEO_SCOPE_SEO_META)
    upsertManagedMeta({ name: 'twitter:image' }, ogImageUrl, SEO_SCOPE_SEO_META)

    upsertManagedMeta({ property: 'og:site_name' }, '100Plans', SEO_SCOPE_SEO_META)
    upsertManagedMeta({ property: 'og:locale' }, localeToOgLocale(locale), SEO_SCOPE_SEO_META)

    upsertManagedMeta({ name: 'twitter:card' }, 'summary_large_image', SEO_SCOPE_SEO_META)
    upsertManagedMeta({ name: 'twitter:title' }, ogTitle, SEO_SCOPE_SEO_META)
    upsertManagedMeta({ name: 'twitter:description' }, descContent, SEO_SCOPE_SEO_META)
    upsertManagedMeta({ name: 'twitter:site' }, '@Rootzhanggen', SEO_SCOPE_SEO_META)

    upsertCanonical(currentUrl, SEO_SCOPE_SEO_META)

    document.querySelectorAll(`script[${SEO_MANAGED}="${SEO_SCOPE_SEO_META}"], meta[property="article:published_time"]`)
      .forEach(el => el.remove())
    if (article) {
      upsertManagedMeta({ property: 'article:published_time' }, article.datePublished, SEO_SCOPE_SEO_META)
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute(SEO_MANAGED, SEO_SCOPE_SEO_META)
      script.textContent = JSON.stringify(article)
      document.head.appendChild(script)
    }

    document
      .querySelectorAll(`link[hreflang][${SEO_MANAGED}="${SEO_SCOPE_SEO_META}"]`)
      .forEach((el) => el.remove())
    alternateUrls(path).forEach(({ language, url }) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = language
      link.href = url
      link.setAttribute(SEO_MANAGED, SEO_SCOPE_SEO_META)
      document.head.appendChild(link)
    })
  })

  // Clear this page's tags before the incoming page sets its own.
  onBeforeUnmount(() => {
    removeManagedElements(SEO_SCOPE_SEO_META)

    if (initialTitle !== undefined) {
      document.title = initialTitle
    }

    if (descriptionMetaWasCreated) {
      document
        .querySelector(`meta[name="description"][${SEO_MANAGED}="${SEO_SCOPE_SEO_META}"]`)
        ?.remove()
    } else if (initialDescriptionAttr !== undefined) {
      const descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
      if (descEl) {
        if (initialDescriptionAttr === null) descEl.removeAttribute('content')
        else descEl.setAttribute('content', initialDescriptionAttr)
      }
    }
  })
}
