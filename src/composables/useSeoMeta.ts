import { useSSRContext, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { pageHead, type PageHead, type SeoMeta } from '../seo'

/** Vue hands the same metadata to the build renderer and the client router. */
export function useSeoMeta(meta: () => SeoMeta) {
  const route = useRoute()
  const resolve = () => pageHead(route.path.replace(/\/$/, ''), meta())
  if (import.meta.env.SSR) {
    const context = useSSRContext<{ head?: PageHead }>()!
    context.head = resolve()
    return
  }

  watchEffect(() => {
    const head = resolve()
    const fragment = document.createDocumentFragment()
    function tag(name: string, attrs: Record<string, string>, text?: string) {
      const node = document.createElement(name)
      node.setAttribute('data-seo-managed', '')
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
      if (text) node.textContent = text
      fragment.append(node)
    }
    for (const [name, content] of Object.entries(head.names)) tag('meta', { name, content })
    for (const [property, content] of Object.entries(head.properties)) tag('meta', { property, content })
    for (const attrs of head.links) tag('link', attrs)
    if (head.json) tag('script', { type: 'application/ld+json' }, head.json)
    document.title = head.title
    document.head.querySelectorAll('[data-seo-managed]').forEach(node => node.remove())
    document.head.append(fragment)
  })
}
