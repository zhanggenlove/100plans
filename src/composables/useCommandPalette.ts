import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Fuse from 'fuse.js'
import { postProducts } from '@/data/blog-meta'
import { products } from '@/data/products'
import type { Locale, Platform } from '@/types/product'
import type { BlogPost } from '@/types/blog'

interface SearchItem {
  id: string
  name: string
  subtitle: string
  icon?: string
  platforms?: Platform[]
  keywords: string[]
  path: string
}

const devices: Record<string, Platform> = {
  iphone: 'iOS', ios: 'iOS', ipad: 'iPadOS', ipados: 'iPadOS',
  mac: 'macOS', macos: 'macOS', web: 'Web',
}

const isOpen = ref(false)

export function openSearch() {
  if (!document.querySelector('dialog[open]')) isOpen.value = true
}

export function useCommandPalette() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const query = ref('')
  const activeIndex = ref(0)
  const articles = shallowRef<BlogPost[]>([])

  // Keep the multilingual journal out of the initial home page bundle.
  watch(isOpen, async open => {
    if (open && !articles.value.length) {
      articles.value = (await import('@/data/blog')).blogPosts
    }
  })

  const items = computed<SearchItem[]>(() => {
    const language = locale.value as Locale
    const home = '/' + language
    const apps = products.map(app => ({
      id: app.id,
      name: app.name,
      icon: app.icon,
      subtitle: app.subtitle[language],
      platforms: app.platforms,
      keywords: [app.slug, ...Object.values(app.category), ...Object.values(app.subtitle)],
      path: home + '/app/' + app.slug,
    }))
    const pages = [
      ['home', 'nav.home', ''],
      ['apps', 'home.title', '#products'],
      ['about', 'nav.about', '/about'],
      ['blog', 'nav.blog', '/blog'],
      ['privacy', 'footer.sitePrivacy', '/privacy'],
      ['terms', 'footer.siteTerms', '/terms'],
    ].map(([id, key, path]) => ({
      id: 'page-' + id,
      name: t(key),
      subtitle: '100Plans',
      keywords: [id, ...(id === 'apps' ? [t('nav.products')] : [])],
      path: home + path,
    }))
    const posts = articles.value.map(post => ({
      id: 'post-' + post.slug,
      name: post.title[language],
      subtitle: [t('nav.blog'), ...postProducts(post).map(p => p.name)].join(' · '),
      keywords: [...Object.values(post.title), ...Object.values(post.excerpt), ...post.tags],
      path: home + '/blog/' + post.slug,
    }))
    return [...apps, ...pages, ...posts]
  })

  const index = computed(() => new Fuse(items.value, {
    keys: [
      { name: 'name', weight: 5 },
      { name: 'subtitle', weight: 2 },
      { name: 'platforms', weight: 2 },
      { name: 'keywords', weight: 1 },
    ],
    threshold: .28,
    ignoreLocation: true,
  }))

  const results = computed<SearchItem[]>(previous => {
    // Preserve the list height through the dialog's exit transition.
    if (!isOpen.value) return previous ?? []
    const term = query.value.normalize('NFKC').trim().toLowerCase()
    if (!term) return items.value
    // A device search should only offer compatible apps, even if a subtitle mentions it.
    if (Object.hasOwn(devices, term)) {
      return items.value.filter(item => item.platforms?.includes(devices[term]))
    }
    return index.value.search(term).map(match => match.item)
  })

  function close() {
    isOpen.value = false
    query.value = ''
    activeIndex.value = 0
  }

  function select(item: SearchItem) {
    close()
    router.push(item.path)
  }

  function shortcut(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.repeat) return
    if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return
    const target = event.target
    const editing = target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))
    if (!isOpen.value && (editing || document.querySelector('dialog[open]'))) return
    event.preventDefault()
    if (isOpen.value) close()
    else openSearch()
  }

  watch(query, () => { activeIndex.value = 0 })
  watch(router.currentRoute, close)
  onMounted(() => window.addEventListener('keydown', shortcut))
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', shortcut)
    close()
  })

  return { isOpen, query, activeIndex, results, close, select }
}
