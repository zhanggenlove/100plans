import { alternateUrls, SITE_BASE } from '../src/seo'
import type { BlogPost } from '../src/types/blog'

function xml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;')
}

/** Use the same path → canonical target map as the generated HTML pages. */
export function renderSitemap(
  pages: ReadonlyMap<string, string>,
  posts: readonly Pick<BlogPost, 'slug' | 'date' | 'updated'>[],
  noindex: ReadonlySet<string> = new Set(),
): string {
  const paths = [...pages.keys()].filter(path => pages.get(path) === path && !noindex.has(path))
  const urls = new Set(paths.map(path => SITE_BASE + path))
  // Only posts have editorial dates. A rebuild alone doesn't change a page's lastmod.
  const modified = new Map(posts.map(post => [post.slug, post.updated ?? post.date]))
  const entries = paths.map(path => {
    const slug = path.match(/^\/[^/]+\/blog\/([^/]+)$/)?.[1]
    const lastmod = slug && modified.get(slug)
    const alternates = alternateUrls(path).filter(({ url }) => urls.has(url))
    return [
      '  <url>',
      `    <loc>${xml(SITE_BASE + path)}</loc>`,
      ...(lastmod ? [`    <lastmod>${xml(lastmod)}</lastmod>`] : []),
      ...alternates.map(({ language, url }) =>
        `    <xhtml:link rel="alternate" hreflang="${language}" href="${xml(url)}"/>`),
      '  </url>',
    ].join('\n')
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}
