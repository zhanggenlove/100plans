/** Render the same Vue views and search metadata for direct requests and client navigation. */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { createSSRApp } from 'vue'
import { renderToString, type SSRContext } from 'vue/server-renderer'
import { createMemoryHistory, createRouter, type RouteRecordRaw } from 'vue-router'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from '../src/App.vue'
import { languageTag, pageHead, SITE_BASE, type PageHead } from '../src/seo'
import { blogPosts } from '../src/data/blog'
import { products } from '../src/data/products'
import en from '../src/locales/en'
import ja from '../src/locales/ja'
import zh from '../src/locales/zh'
import { routes } from '../src/router/routes'
import type { Locale } from '../src/types/product'
import { renderSitemap } from './sitemap'
import { checkSeo } from './check-seo'

const DIST = resolve('dist')
const MESSAGES = { en, zh, ja }
const manifestFile = join(DIST, '.vite/ssr-manifest.json')
const assets: Record<string, string[]> = JSON.parse(readFileSync(manifestFile, 'utf8'))

type Params = Record<string, string>
interface Page { path: string; params: Params }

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

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function write(file: string, html: string): void {
  if (existsSync(file)) throw new Error(`${file} already exists`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8')

function documentHtml(locale: Locale, head: PageHead, body: string, extra: string[] = []) {
  const tags = [
    `<title>${escapeHtml(head.title)}</title>`,
    ...Object.entries(head.names).map(([name, text]) =>
      `<meta name="${name}" content="${escapeHtml(text)}" data-seo-managed>`),
    ...Object.entries(head.properties).map(([property, text]) =>
      `<meta property="${property}" content="${escapeHtml(text)}" data-seo-managed>`),
    ...head.links.map(attrs => {
      const fields = Object.entries(attrs).map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      return `<link ${fields.join(' ')} data-seo-managed>`
    }),
    ...(head.json ? [`<script type="application/ld+json" data-seo-managed>${head.json}</script>`] : []),
    ...extra,
  ]
  return template.replace('<html lang="en">', `<html lang="${languageTag(locale)}">`)
    .replace('<title>100Plans</title>', () => tags.join('\n    '))
    .replace('<div id="app"></div>', () => `<div id="app">${body}</div>`)
}

async function render(path: string) {
  const locale = path.split('/')[1] as Locale
  const app = createSSRApp(App)
  const router = createRouter({ history: createMemoryHistory(), routes })
  app.use(createPinia())
  app.use(createI18n({ legacy: false, locale, fallbackLocale: 'en', messages: MESSAGES }))
  app.use(router)
  await router.push(path)
  await router.isReady()
  const context: SSRContext & { head?: PageHead } = {}
  const body = await renderToString(app, context)
  if (!context.head || !body.includes('<h1')) throw new Error(`Missing title or h1 for ${path}`)

  // Include route-specific CSS on first paint, even when JavaScript is unavailable.
  const files = [...new Set(Array.from(context.modules ?? []).flatMap(id => assets[id] ?? []))]
  const preload = files.filter(file => !template.includes(`href="${file}"`) && /\.(css|js)$/.test(file))
    .map(file => `<link rel="${file.endsWith('.css') ? 'stylesheet' : 'modulepreload'}" href="${escapeHtml(file)}">`)
  return { html: documentHtml(locale, context.head, body, preload), noindex: context.head.noindex }
}

const pages = collect(routes)
const noindex = new Set<string>()
const redirects: string[] = []
for (const [path, target] of pages) {
  let html: string
  if (path === target) {
    const result = await render(path)
    if (result.noindex) noindex.add(path)
    html = result.html
  } else {
    // Legacy names point directly at the new URL, including for visitors without JS.
    if (pages.get(target) !== target) throw new Error(`Broken redirect ${path} → ${target}`)
    redirects.push(`${path} ${target} 301`, `${path}/ ${target} 301`)
    const href = escapeHtml(target)
    html = template.replace('<title>100Plans</title>', () =>
      `<title>100Plans</title><link rel="canonical" href="${SITE_BASE}${href}" data-seo-managed><meta http-equiv="refresh" content="0; url=${href}">`)
      .replace('<div id="app"></div>', () => `<div id="app"><a href="${href}">100Plans</a></div>`)
  }
  write(join(DIST, `${path}.html`), html)
  write(join(DIST, path, 'index.html'), html)
}

// Keep language discovery independent of JavaScript and the visitor's saved preference.
const root = pageHead('/en', { title: 'Independent apps and guides in English, Chinese and Japanese', description: en.hero.searchDescription })
root.links = [{ rel: 'canonical', href: SITE_BASE + '/' }]
root.properties['og:url'] = SITE_BASE + '/'
const chooser = `<main class="language-entry"><h1>100Plans</h1>
  <nav aria-label="Language"><a href="/en" lang="en">English</a>
  <a href="/zh" lang="zh-CN">简体中文</a><a href="/ja" lang="ja">日本語</a></nav></main>`
writeFileSync(join(DIST, 'index.html'), documentHtml('en', root, chooser))
write(join(DIST, '404.html'), (await render('/en/not-found')).html)
writeFileSync(join(DIST, 'sitemap.xml'), renderSitemap(pages, blogPosts, noindex))
// Serve verification files at the exact .html URL despite Cloudflare's clean URLs.
for (const name of readdirSync(DIST).filter(name => /^google[a-f0-9]+\.html$/.test(name))) {
  redirects.push(`/${name} /${name.slice(0, -5)} 200`)
}
write(join(DIST, '_redirects'), redirects.join('\n') + '\n')
unlinkSync(manifestFile)
console.log(`[generate-route-pages] ${pages.size} paths, ${noindex.size} unpublished`)
checkSeo(DIST, new Set([...pages.keys()].filter(path => path === pages.get(path) && !noindex.has(path))))
