import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { alternateUrls, SITE_BASE } from '../src/seo'
import { products } from '../src/data/products'
import { blogPosts } from '../src/data/blog'
import { SUPPORTED_LOCALES } from '../src/router/routes'

/** Verify actual files shipped to the edge, including links that need to work without JS. */
export function checkSeo(dist: string, expected: Set<string>) {
  const read = (path: string) => readFileSync(join(dist, path), 'utf8')
  const sitemap = read('sitemap.xml')
  const paths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => {
    assert.equal(new URL(url).origin, SITE_BASE)
    return new URL(url).pathname
  })
  assert.equal(paths.length, expected.size, 'Unexpected sitemap size')
  assert.deepEqual(new Set(paths), expected, 'Sitemap should match the canonical HTML pages')
  assert.ok(read('robots.txt').includes('Sitemap: ' + SITE_BASE + '/sitemap.xml'))
  assert.match(read('404.html'), /name="robots" content="noindex/)
  const graph = new Map<string, string[]>()
  const titles = new Set<string>()
  for (const path of ['/', ...paths]) {
    const html = read(path === '/' ? 'index.html' : path + '.html')
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    const links = [...html.matchAll(/<a\b[^>]*? href="(\/[^"]*)"/g)].map(m => m[1].split(/[?#]/)[0])
    graph.set(path, links)
    assert.ok(title && !titles.has(title), `Duplicate or missing title on ${path}`)
    titles.add(title)
    assert.equal(html.match(/<h1\b/g)?.length, 1, `Expected a single H1 on ${path}`)
    assert.match(html, /<meta name="description" content="[^"]+"/)
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/)
    assert.equal(html.match(/<link rel="canonical"/g)?.length, 1)
    assert.ok(html.includes(`rel="canonical" href="${SITE_BASE}${path}"`), path)
    if (path !== '/') {
      for (const { language, url } of alternateUrls(path)) {
        assert.ok(expected.has(new URL(url).pathname), `Unavailable translation ${url}`)
        assert.ok(html.includes(`hreflang="${language}" href="${url}"`), path)
      }
    }
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1]
    assert.ok(image && existsSync(join(dist, new URL(image).pathname)), `Missing sharing image for ${path}`)
    for (const link of links) {
      assert.ok(expected.has(link) || existsSync(join(dist, link)), `Broken link ${path} → ${link}`)
    }
    const schema = html.match(/<script type="application\/ld\+json"[^>]*>(.+?)<\/script>/)?.[1]
    const data = schema && JSON.parse(schema)
    if (/^\/(en|zh|ja)\/app\/[^/]+$/.test(path)) assert.equal(data?.['@type'], 'SoftwareApplication', path)
    if (path.includes('/blog/')) assert.equal(data?.['@type'], 'BlogPosting', path)
    if (data && data['@type'] !== 'WebSite') assert.equal(data.url, SITE_BASE + path)
  }

  for (const locale of SUPPORTED_LOCALES) {
    const home = '/' + locale
    for (const { slug } of products) {
      const app = home + '/app/' + slug
      assert.ok(graph.get(home)?.includes(app), `Missing product link ${app}`)
      for (const post of blogPosts.filter(post => post.tags.includes(slug))) {
        const article = home + '/blog/' + post.slug
        assert.ok(graph.get(app)?.includes(article) && graph.get(article)?.includes(app), `${app} ↔ ${article}`)
      }
    }
  }
  const reachable = new Set(['/'])
  for (const path of reachable) {
    for (const link of graph.get(path) ?? []) if (graph.has(link)) reachable.add(link)
  }
  for (const path of paths) assert.ok(reachable.has(path), `No link from the homepage to ${path}`)
  console.log(`[seo] ${paths.length} canonical pages reachable without JavaScript`)
}
