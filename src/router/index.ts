import { createRouter, createWebHistory } from 'vue-router'
import { SUPPORTED_LOCALES, detectBrowserLocale, routes } from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path === from.path && to.fullPath !== from.fullPath && to.name === 'blog') return false
    if (to.hash === '#products' && to.name === 'home') {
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
