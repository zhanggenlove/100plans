// Prefer HKO's published month/day for 正月初一. Some ICU versions differ
// by a day in 2027 and 2030. Source: https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt
const publishedDates = [
  125, 212, 201, 122, 210, 129, 217, 206, 126, 213, // 2020–2029
  203, 123, 211, 131, 219, 208, 128, 215, 204, 124, // 2030–2039
  212, 201, 122, 210, 130, 217, 206, 126, 214, 202, // 2040–2049
]

let chinese: Intl.DateTimeFormat | undefined
/** Resolve the Chinese calendar in Beijing, then use that civil date in the visitor's zone. */
export function springFestival(year: number): Date | undefined {
  const published = publishedDates[year - 2020]
  if (published) return new Date(year, Math.floor(published / 100) - 1, published % 100)
  chinese ??= new Intl.DateTimeFormat('en-US-u-ca-chinese', {
    month: 'numeric', day: 'numeric', timeZone: 'Asia/Shanghai',
  })
  if (chinese.resolvedOptions().calendar === 'chinese') {
    // The first lunar month starts between Jan 21 and Feb 20. One of these
    // two dates is always in it, so we can count back to day one.
    for (const date of [1, 22]) {
      const parts = chinese.formatToParts(Date.UTC(year, 1, date, 4))
      const day = Number(parts.find(part => part.type === 'day')?.value)
      if (parts.find(part => part.type === 'month')?.value === '1' && day) {
        return new Date(year, 1, date + 1 - day)
      }
    }
  }
}

/** An out-of-season preview celebrates the next festival. Keep this year's animal through Sunday. */
export function springYear(now: Date) {
  const year = now.getFullYear()
  const festival = springFestival(year)
  if (!festival) return now.getMonth() < 2 ? year : year + 1
  const nextMonday = new Date(year, festival.getMonth(), festival.getDate() + 7 - (festival.getDay() + 6) % 7)
  return now < nextMonday ? year : year + 1
}

export function zodiac(year: number) {
  const index = year - 4
  return {
    name: '甲乙丙丁戊己庚辛壬癸'.charAt(index % 10) + '子丑寅卯辰巳午未申酉戌亥'.charAt(index % 12),
    animal: index % 12,
  }
}
