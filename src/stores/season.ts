import { computed, onScopeDispose, ref, watchEffect } from 'vue'
import { defineStore } from 'pinia'
import { springFestival } from './springCalendar'

export const holidays = ['christmas', 'halloween', 'newyear', 'spring', 'children', 'valentine', 'hanami'] as const
export type Holiday = typeof holidays[number]

/** Local calendar dates, including weeks that span a month or a DST change. */
export function scheduledHoliday(day: Date): Holiday | null {
  const year = day.getFullYear()
  function inWeek(month: number, date: number, eventYear = year) {
    const weekday = new Date(eventYear, month - 1, date).getDay()
    const monday = date - (weekday + 6) % 7
    return day >= new Date(eventYear, month - 1, monday) && day < new Date(eventYear, month - 1, monday + 7)
  }
  // Japan's Sakura Day (March 27) gives the site a consistent week across regions and years.
  if (inWeek(3, 27)) return 'hanami'
  if (inWeek(6, 1)) return 'children'
  if (inWeek(10, 31)) return 'halloween'
  if (inWeek(12, 25)) return 'christmas'
  if (inWeek(1, 1, day.getMonth() === 11 ? year + 1 : year)) return 'newyear'
  if (day.getMonth() <= 1) {
    const festival = springFestival(year)
    // During a shared week, reserve Feb 14 for Valentine's Day unless it is lunar New Year's Day.
    if (day.getMonth() === 1 && day.getDate() === 14 &&
        !(festival?.getMonth() === 1 && festival.getDate() === 14)) return 'valentine'
    if (festival && inWeek(festival.getMonth() + 1, festival.getDate())) return 'spring'
    if (inWeek(2, 14)) return 'valentine'
  }
  return null
}

export const useSeasonStore = defineStore('season', () => {
  // Build the timeless catalogue. Holiday dates and previews belong to the visitor.
  const browser = typeof window !== 'undefined'
  const scheduled = ref(browser ? scheduledHoliday(new Date()) : null)
  const calendarYear = ref(new Date().getFullYear())
  // undefined follows the calendar. null turns off a currently scheduled theme.
  const preview = browser ? new URLSearchParams(location.search).get('holiday') : null
  const override = ref<Holiday | null | undefined>(holidays.find(id => id === preview))
  const active = computed(() => override.value === undefined ? scheduled.value : override.value)
  const effects = ref(true)
  let midnight: number

  function refresh() {
    window.clearTimeout(midnight)
    const now = new Date()
    calendarYear.value = now.getFullYear()
    const current = scheduledHoliday(now)
    if (scheduled.value !== current) override.value = undefined
    scheduled.value = current
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    midnight = window.setTimeout(refresh, tomorrow.getTime() - now.getTime())
  }

  function toggle(holiday: Holiday) {
    if (active.value !== holiday) override.value = holiday
    else override.value = scheduled.value === holiday ? null : undefined
  }

  if (!browser) return { scheduled, active, calendarYear, effects, toggle }

  watchEffect(() => {
    const root = document.documentElement
    if (active.value) root.dataset.holiday = active.value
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

  return { scheduled, active, calendarYear, effects, toggle }
})
