import { computed, onScopeDispose, ref, watchEffect } from 'vue'
import { defineStore } from 'pinia'

/** Monday through Sunday containing December 25, in the visitor's local calendar. */
export function isChristmasWeek(day: Date): boolean {
  if (day.getMonth() !== 11) return false
  const christmas = new Date(day.getFullYear(), 11, 25)
  const monday = 25 - (christmas.getDay() + 6) % 7
  return day.getDate() >= monday && day.getDate() < monday + 7
}

export const useSeasonStore = defineStore('season', () => {
  const scheduled = ref(isChristmasWeek(new Date()))
  // An explicit preview follows in-app navigation, never overwrites the saved appearance.
  const preview = new URLSearchParams(location.search).get('holiday') === 'christmas'
  const override = ref<boolean | null>(preview ? true : null)
  const christmas = computed(() => override.value ?? scheduled.value)
  const snowing = ref(true)
  let midnight: number

  function refresh() {
    window.clearTimeout(midnight)
    const now = new Date()
    const active = isChristmasWeek(now)
    if (scheduled.value !== active) override.value = null
    scheduled.value = active
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    midnight = window.setTimeout(refresh, tomorrow.getTime() - now.getTime())
  }

  function toggleChristmas() {
    override.value = christmas.value === scheduled.value ? !scheduled.value : null
  }

  watchEffect(() => {
    const root = document.documentElement
    if (christmas.value) root.dataset.holiday = 'christmas'
    else delete root.dataset.holiday
  })

  refresh()
  window.addEventListener('pageshow', refresh)
  document.addEventListener('visibilitychange', refresh)
  onScopeDispose(() => {
    window.clearTimeout(midnight)
    window.removeEventListener('pageshow', refresh)
    document.removeEventListener('visibilitychange', refresh)
    delete document.documentElement.dataset.holiday
  })

  return { scheduled, christmas, snowing, toggleChristmas }
})
