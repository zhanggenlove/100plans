import { createRouter, createWebHistory } from 'vue-router'
import { SUPPORTED_LOCALES, detectBrowserLocale, routes } from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    // Keep the reader's position when updating filters or dismissing a theme preview.
    if (to.path === from.path && to.hash === from.hash && to.fullPath !== from.fullPath) return false
    const soluxSection = to.name === 'solux-pass' && ['#screenshots', '#support'].includes(to.hash)
    if (soluxSection || (to.hash === '#products' && to.name === 'home')) {
      return {
        el: to.hash,
        top: document.querySelector('header')?.offsetHeight ?? 0,
        behavior: to.path === from.path && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto',
      }
    }
    return { top: 0 }
  },
})

export default router
export { SUPPORTED_LOCALES, detectBrowserLocale }
