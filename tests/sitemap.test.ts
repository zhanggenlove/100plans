import assert from 'node:assert/strict'
import { test } from 'node:test'
import { renderSitemap } from '../scripts/sitemap'
import { SITE_BASE } from '../src/seo'
import { SUPPORTED_LOCALES } from '../src/router/routes'

function translations(...suffixes: string[]) {
  const paths = SUPPORTED_LOCALES.flatMap(locale => suffixes.map(suffix => `/${locale}${suffix}`))
  return new Map(paths.map(path => [path, path]))
}

test('every canonical page lists all available translations, including itself and x-default', () => {
  const pages = translations('', '/app/seamroll', '/app/seamroll/privacy', '/app/seamroll/terms', '/blog')
  const sitemap = renderSitemap(pages, [])
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  assert.equal(entries.length, pages.size)
  assert.doesNotMatch(sitemap, /<lastmod>/)
  for (const path of pages.keys()) {
    const entry = entries.find(([xml]) => xml.includes(`<loc>${SITE_BASE}${path}</loc>`))
    assert.ok(entry, path)
    const links = [...entry[0].matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)]
    const suffix = path.slice(3)
    assert.equal(links.length, 4)
    assert.deepEqual(Object.fromEntries(links.map(([, lang, url]) => [lang, url])), {
      en: `${SITE_BASE}/en${suffix}`,
      'zh-CN': `${SITE_BASE}/zh${suffix}`,
      ja: `${SITE_BASE}/ja${suffix}`,
      'x-default': `${SITE_BASE}/en${suffix}`,
    })
  }
})

test('redirects, unpublished versions and missing translations never appear as URLs or alternates', () => {
  const pages = translations('/app/clipkey', '/app/whatsrate/privacy')
  pages.set('/zh/app/quick-keyboard', '/zh/app/clipkey')
  pages.delete('/ja/app/whatsrate/privacy')
  const sitemap = renderSitemap(pages, [], new Set(['/en/app/whatsrate/privacy']))
  assert.doesNotMatch(sitemap, /quick-keyboard|\/(en|ja)\/app\/whatsrate/)
  assert.equal(sitemap.match(/<loc>/g)?.length, 4)
  assert.match(sitemap, /<loc>https:\/\/100plans\.app\/zh\/app\/whatsrate\/privacy<\/loc>/)
})

test('only article pages use editorial dates, preferring the last update', () => {
  const pages = translations('/blog', '/blog/foo', '/blog/bar', '/app/foo')
  const sitemap = renderSitemap(pages, [
    { slug: 'foo', date: '2026-03-15', updated: '2026-11-30' },
    { slug: 'bar', date: '2026-04-02' },
  ])
  assert.equal(sitemap.match(/<lastmod>/g)?.length, 6)
  assert.equal(sitemap.match(/<lastmod>2026-11-30<\/lastmod>/g)?.length, 3)
  assert.equal(sitemap.match(/<lastmod>2026-04-02<\/lastmod>/g)?.length, 3)
})

test('sitemap escapes XML metacharacters in both locations and alternate links', () => {
  const sitemap = renderSitemap(translations('/app/a&b'), [])
  assert.doesNotMatch(sitemap, /a&b/)
  assert.match(sitemap, /a&amp;b<\/loc>/)
  assert.match(sitemap, /a&amp;b"\/>/)
})

test('product metadata is unique across locales and only published apps carry offers', async () => {
  const { pageHead } = await import('../src/seo')
  const { products } = await import('../src/data/products')
  const { productSearch } = await import('../src/data/product-search')
  const titles = new Set<string>()
  for (const product of products) {
    for (const locale of SUPPORTED_LOCALES) {
      const copy = productSearch[product.slug]
      assert.ok(copy, product.slug)
      const path = `/${locale}/app/${product.slug}`
      const head = pageHead(path, { title: copy.title[locale], description: copy.description[locale], product })
      assert.ok(head.names.description && !titles.has(head.title))
      titles.add(head.title)
      const schema = JSON.parse(head.json!)
      assert.equal(schema.url, SITE_BASE + path)
      assert.equal(schema.name, product.name)
      assert.equal(schema.aggregateRating, undefined)
      if (product.status === 'coming-soon') {
        assert.equal(schema.offers, undefined)
      } else {
        assert.doesNotMatch(head.title, /预览|preview|公開予定/i)
        assert.doesNotMatch(head.names.description, /即将上线|即将推出|coming soon|近日公開|対応予定/i)
        const destination = product.appStoreUrl ?? product.gumroadUrl ?? product.websiteUrl
        assert.ok(destination, product.slug)
        assert.equal(schema.offers?.url, destination, path)
      }
    }
  }
})

test('unpublished documents cannot emit canonical links or indexable metadata', async () => {
  const { pageHead } = await import('../src/seo')
  const head = pageHead('/en/not-found', { title: '404', description: 'Missing', noindex: true })
  assert.match(head.names.robots, /noindex/)
  assert.deepEqual(head.links, [])
  assert.equal(head.json, null)
})
