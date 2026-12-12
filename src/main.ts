import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router, { SUPPORTED_LOCALES, detectBrowserLocale } from './router'
import { useAppStore } from './stores/app'
import { useSeasonStore } from './stores/season'
import en from './locales/en'
import zh from './locales/zh'
import ja from './locales/ja'
import './style.css'
import './christmas.css'
import './halloween.css'
import './newyear.css'
import './spring.css'
import './children.css'
import './valentine.css'
import './hanami.css'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en, zh, ja },
})

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(i18n)
const appStore = useAppStore()
appStore.initTheme()
useSeasonStore()

router.afterEach((to, _from, failure) => {
  if (failure) return
  const code = to.params.locale || to.path.split('/')[1]
  const locale = SUPPORTED_LOCALES.find(l => l === code)
    ?? SUPPORTED_LOCALES.find(l => l === detectBrowserLocale()) ?? 'en'
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
  document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale
})

app.use(router)
// Leave the pre-rendered journal readable while the first route downloads.
if (document.querySelector('#app > .static-journal')) {
  router.isReady().then(() => app.mount('#app'))
} else {
  app.mount('#app')
}
