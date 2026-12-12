/**
 * Post-build: writes a static copy of dist/index.html for every route in the route table, so
 * GitHub Pages answers deep links with 200 instead of falling back to 404.html. Each copy gets
 * its own language, title and description; the app then renders the page as usual.
 *
 * Products and blog posts come from src/data, so new ones are covered automatically.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { RouteRecordRaw } from 'vue-router'
import { alternateUrls, blogPosting, localeToOgLocale, SITE_BASE } from '../src/composables/useSeoMeta'
import { renderPost } from '../src/components/editorial/renderPost'
import { blogPosts } from '../src/data/blog'
import { postProducts } from '../src/data/blog-meta'
import { products } from '../src/data/products'
import en from '../src/locales/en'
import ja from '../src/locales/ja'
import zh from '../src/locales/zh'
import { routes, SUPPORTED_LOCALES } from '../src/router/routes'
import type { BlogPost } from '../src/types/blog'
import type { Locale } from '../src/types/product'

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../dist')
const MESSAGES = { en, zh, ja }

type Params = Record<string, string>
interface Page { path: string; params: Params }
interface Head { title: string; description: string; post?: BlogPost }

/** The values a `:slug` can take, by the path in front of it. */
const SLUGS: Record<string, string[]> = {
  app: products.map((p) => p.slug),
  blog: blogPosts.map((p) => p.slug),
}

/** Expands `/:locale(en|zh|ja)/app/:slug/privacy` into one entry per concrete path. */
function expand(pattern: string): Page[] {
  let pages: Page[] = [{ path: '', params: {} }]
  let previous = ''
  for (const segment of pattern.split('/').filter(Boolean)) {
    if (segment.startsWith(':')) {
      const match = /^:(\w+)(?:\(([\w|-]+)\))?(\?)?$/.exec(segment)
      const name = match?.[1]
      const values = match?.[2]?.split('|') ?? (name === 'slug' ? SLUGS[previous] : undefined)
      if (!match || !name || !values) {
        throw new Error(`Route "${pattern}": no known values for "${segment}". Add them to SLUGS.`)
      }
      pages = pages.flatMap((page) => [
        ...(match[3] ? [page] : []),
        ...values.map((value) => ({
          path: `${page.path}/${value}`,
          params: { ...page.params, [name]: value },
        })),
      ])
    } else {
      pages = pages.map((page) => ({ ...page, path: `${page.path}/${segment}` }))
    }
    previous = segment
  }
  return pages
}

/** Every concrete path, mapped to the path whose content it shows (itself, unless it redirects). */
function collect(records: readonly RouteRecordRaw[], parent = ''): Map<string, string> {
  const found = new Map<string, string>()
  for (const record of records) {
    // "/" is dist/index.html itself; the catch-all is served by 404.html.
    if (record.path === '/' || record.name === 'not-found') continue
    const pattern = `${parent}/${record.path}`
    if (record.children) {
      for (const [path, target] of collect(record.children, pattern)) {
        if (!found.has(path)) found.set(path, target)
      }
      continue
    }
    for (const { path, params } of expand(pattern)) {
      if (found.has(path)) continue // the first match wins, as in the router
      const redirect = record.redirect as ((to: { params: Params }) => string) | undefined
      found.set(path, redirect ? redirect({ params }) : path)
    }
  }
  return found
}

/** Title and description of a page, or null to keep the site-wide ones from index.html. */
function headFor(path: string): Head | null {
  const [locale, section, slug, legal] = path.split('/').filter(Boolean) as [Locale, ...string[]]
  const t = MESSAGES[locale]
  if (!section) return {
    title: [t.hero.title, t.hero.lead + t.hero.emphasis].join(locale === 'en' ? ' ' : ''),
    description: t.hero.subtitle,
  }
  if (section === 'app') {
    const product = products.find((p) => p.slug === slug)
    if (!product) throw new Error(`${path}: unknown product "${slug}"`)
    const subtitle = product.subtitle[locale]
    if (!legal) return { title: `${product.name} — ${subtitle}`, description: product.description[locale] }
    const page = legal === 'privacy' ? t.product.privacy : t.product.terms
    return { title: `${page} — ${product.name}`, description: `${page} — ${product.name}: ${subtitle}` }
  }
  if (section === 'blog' && slug) {
    const post = blogPosts.find((p) => p.slug === slug)
    if (!post) throw new Error(`${path}: unknown blog post "${slug}"`)
    return { title: post.title[locale], description: post.excerpt[locale], post }
  }
  if (section === 'blog') return { title: t.blog.title, description: t.blog.subtitle }
  if (section === 'about') return { title: t.about.title, description: t.about.intro }
  if (section === 'privacy') return { title: t.footer.sitePrivacy, description: `${t.footer.sitePrivacy} — 100Plans` }
  if (section === 'terms') return { title: t.footer.siteTerms, description: `${t.footer.siteTerms} — 100Plans` }
  throw new Error(`${path}: no title defined. Add one to headFor().`)
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** One line, cut to a length search results can show. */
function summarize(text: string): string {
  const line = [...text.replace(/\s+/g, ' ').trim()]
  return line.length <= 160 ? line.join('') : `${line.slice(0, 159).join('').trimEnd()}…`
}

function replaceOnce(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) throw new Error(`dist/index.html has no match for ${pattern}`)
  return html.replace(pattern, (_, before: string, after: string) => before + escapeHtml(value) + after)
}

/** A readable journal with real links even before the client router loads. */
function journal(locale: Locale, post?: BlogPost) {
  const t = MESSAGES[locale].blog
  const link = (slug: string, title: string) =>
    `<a href="/${locale}/blog${slug ? '/' + slug : ''}">${escapeHtml(title)}</a>`
  const body = post
    ? `${link('', t.backToList)}<article><h1>${escapeHtml(post.title[locale])}</h1>
        <time datetime="${post.date}">${post.date}</time>${renderPost(post.content[locale])}</article>`
    : `<h1>${escapeHtml(t.title)}</h1><p>${escapeHtml(t.subtitle)}</p>` + blogPosts.map(item =>
      `<article><h2>${link(item.slug, item.title[locale])}</h2><p>${escapeHtml(item.excerpt[locale])}</p></article>`
    ).join('\n')
  const related = post ? postProducts(post).map(app =>
    `<a href="/${locale}/app/${app.slug}">${escapeHtml(app.name)}</a>`
  ).join(' · ') : ''
  return `<main class="static-journal wrap prose post-copy">${body}${related}</main>`
}

function render(template: string, target: string): string {
  const locale = target.split('/')[1] as Locale
  let html = replaceOnce(template, /(<html lang=")[^"]*(")/, locale === 'zh' ? 'zh-CN' : locale)
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, SITE_BASE + target)
  const app = target.match(/^\/[^/]+\/app\/([\w-]+)/)?.[1]
  if (app) html = html.replaceAll('/og/default.png', `/og/${app}.png`)
  const head = headFor(target)
  if (!head) return html
  const managed = 'data-seo-managed="useSeoMeta"'
  const extra = [
    `<link rel="canonical" href="${SITE_BASE}${target}" ${managed}>`,
    ...alternateUrls(target).map(({ language, url }) =>
      `<link rel="alternate" hreflang="${language}" href="${url}" ${managed}>`),
    `<meta property="og:locale" content="${localeToOgLocale(locale)}" ${managed}>`,
  ]
  if (head.post) {
    const article = blogPosting(head.post, locale)
    html = replaceOnce(html, /(<meta property="og:type" content=")[^"]*(")/, 'article')
    html = html.replaceAll(SITE_BASE + '/og/default.png', article.image)
    extra.push(
      `<meta property="article:published_time" content="${article.datePublished}" ${managed}>`,
      `<script type="application/ld+json" ${managed}>${JSON.stringify(article).replaceAll('<', '\\u003c')}</script>`,
    )
  }
  html = html.replace('</head>', () => extra.join('\n    ') + '\n  </head>')
  if (head.post || target === `/${locale}/blog`) {
    html = html.replace('<div id="app"></div>', () => `<div id="app">${journal(locale, head.post)}</div>`)
  }
  const title = `${head.title} — 100Plans`
  const description = summarize(head.description)
  html = replaceOnce(html, /(<title>)[^<]*(<\/title>)/, title)
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, description)
  for (const prefix of ['property="og', 'name="twitter']) {
    html = replaceOnce(html, new RegExp(`(<meta ${prefix}:title" content=")[^"]*(")`), title)
    html = replaceOnce(html, new RegExp(`(<meta ${prefix}:description" content=")[^"]*(")`), description)
  }
  return html
}

function write(file: string, html: string): void {
  if (existsSync(file)) throw new Error(`${file} already exists`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8')
const pages = collect(routes)
for (const [path, target] of pages) {
  const html = render(template, target)
  // GitHub Pages serves /en/about from en/about.html, and /en/about/ from en/about/index.html.
  // With only the folder, /en/about would first redirect to /en/about/.
  write(join(DIST, `${path}.html`), html)
  write(join(DIST, path, 'index.html'), html)
}
console.log(`[generate-route-pages] wrote static pages for ${pages.size} routes`)

// Preserve the hand-maintained catalogue and regenerate the journal on every build.
const sitemap = join(DIST, 'sitemap.xml')
const latest = blogPosts.map(post => post.updated ?? post.date).sort().at(-1)
const journalUrls = SUPPORTED_LOCALES.flatMap(locale =>
  [undefined, ...blogPosts].map(post => {
    const path = `/${locale}/blog${post ? '/' + post.slug : ''}`
    const alternates = alternateUrls(path).map(({ language, url }) =>
      `    <xhtml:link rel="alternate" hreflang="${language}" href="${url}"/>`)
    return [
      '  <url>', `    <loc>${SITE_BASE}${path}</loc>`, `    <lastmod>${post?.updated ?? post?.date ?? latest}</lastmod>`,
      ...alternates, '  </url>',
    ].join('\n')
  }),
)
writeFileSync(sitemap, readFileSync(sitemap, 'utf8').replace('</urlset>', journalUrls.join('\n') + '\n</urlset>'))
