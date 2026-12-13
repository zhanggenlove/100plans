import type { RouteRecordRaw } from 'vue-router'

// The route table is kept apart from the router so that scripts/generate-route-pages.ts
// can read it in Node. Keep this file free of code that needs a browser at import time.

const HomePage = () => import('@/views/HomePage.vue')
const ProductPage = () => import('@/views/ProductPage.vue')
const SoluxPassLandingPage = () => import('@/views/SoluxPassLandingPage.vue')
const ZzzappyLandingPage = () => import('@/views/ZzzappyLandingPage.vue')
const MusicSwitchLandingPage = () => import('@/views/MusicSwitchLandingPage.vue')
const PrivacyPage = () => import('@/views/PrivacyPage.vue')
const TermsPage = () => import('@/views/TermsPage.vue')
const AboutPage = () => import('@/views/AboutPage.vue')
const BlogListPage = () => import('@/views/BlogListPage.vue')
const BlogPostPage = () => import('@/views/BlogPostPage.vue')
const SitePrivacyPage = () => import('@/views/SitePrivacyPage.vue')
const SiteTermsPage = () => import('@/views/SiteTermsPage.vue')
const NotFoundPage = () => import('@/views/NotFoundPage.vue')

export const SUPPORTED_LOCALES = ['en', 'zh', 'ja'] as const

export function detectBrowserLocale(): string {
  const stored = localStorage.getItem('locale')
  if (stored && SUPPORTED_LOCALES.includes(stored as any)) return stored

  const nav = navigator.language.toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('ja')) return 'ja'
  return 'en'
}

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: () => `/${detectBrowserLocale()}`,
  },
  {
    path: '/:locale(en|zh|ja)',
    children: [
      { path: '', name: 'home', component: HomePage },
      { path: 'app/zzzappy', name: 'zzzappy', component: ZzzappyLandingPage },
      { path: 'app/zzzappy/privacy', name: 'zzzappy-privacy', component: PrivacyPage, props: { slugOverride: 'zzzappy' } },
      { path: 'app/zzzappy/terms', name: 'zzzappy-terms', component: TermsPage, props: { slugOverride: 'zzzappy' } },
      { path: 'app/music-switch', name: 'music-switch', component: MusicSwitchLandingPage },
      { path: 'app/music-switch/privacy', name: 'music-switch-privacy', component: PrivacyPage, props: { slugOverride: 'music-switch' } },
      { path: 'app/music-switch/terms', name: 'music-switch-terms', component: TermsPage, props: { slugOverride: 'music-switch' } },
      // Clipkey used to be listed as 快捷键盘Pro; keep its old links working.
      { path: 'app/quick-keyboard/:page(privacy|terms)?', redirect: (to) => `/${to.params.locale}/app/clipkey${to.params.page ? '/' + to.params.page : ''}` },
      // Opus Scanner used to be listed as doc-scanner; keep its old links working.
      { path: 'app/doc-scanner/:page(privacy|terms)?', redirect: (to) => `/${to.params.locale}/app/opus-scanner${to.params.page ? '/' + to.params.page : ''}` },
      { path: 'app/solux-pass', name: 'solux-pass', component: SoluxPassLandingPage },
      { path: 'app/:slug', name: 'product', component: ProductPage },
      { path: 'app/:slug/privacy', name: 'privacy', component: PrivacyPage },
      { path: 'app/:slug/terms', name: 'terms', component: TermsPage },
      { path: 'about', name: 'about', component: AboutPage },
      { path: 'blog', name: 'blog', component: BlogListPage },
      { path: 'blog/:slug', name: 'blog-post', component: BlogPostPage },
      { path: 'privacy', name: 'site-privacy', component: SitePrivacyPage },
      { path: 'terms', name: 'site-terms', component: SiteTermsPage },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
  },
]
