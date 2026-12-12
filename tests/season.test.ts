import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scheduledHoliday } from '../src/stores/season'
import { springFestival, springYear, zodiac } from '../src/stores/springCalendar'
import { celebrationYear, countdown } from '../src/components/newyear/clock'

test('the last second of the year turns into a greeting and keeps the same card year', () => {
  const lastSecond = new Date(2026, 11, 31, 23, 59, 59, 999)
  const midnight = new Date(2027, 0, 1)
  assert.equal(celebrationYear(lastSecond), 2027)
  assert.equal(celebrationYear(midnight), 2027)
  assert.deepEqual(countdown(new Date(2026, 11, 28)), { days: 4, time: '00:00:00' })
  assert.deepEqual(countdown(lastSecond), { days: 0, time: '00:00:01' })
  assert.equal(countdown(midnight), null)
})

for (const [year, month, date, mondayMonth, mondayDate] of [
  [2023, 1, 22, 1, 16], [2024, 2, 10, 2, 5], [2025, 1, 29, 1, 27],
  [2026, 2, 17, 2, 16], [2027, 2, 6, 2, 1], [2028, 1, 26, 1, 24],
  [2029, 2, 13, 2, 12], [2030, 2, 3, 1, 28], [2033, 1, 31, 1, 31],
] as const) {
  test(`Spring Festival ${year} falls on ${month}/${date} and uses a local Monday boundary`, () => {
    const start = new Date(year, mondayMonth - 1, mondayDate)
    const end = new Date(year, mondayMonth - 1, mondayDate + 7)
    assert.deepEqual(springFestival(year), new Date(year, month - 1, date))
    assert.equal(scheduledHoliday(new Date(+start - 1)), year === 2026 ? 'valentine' : null)
    assert.equal(scheduledHoliday(start), 'spring')
    assert.equal(scheduledHoliday(new Date(+end - 1)), 'spring')
    assert.equal(scheduledHoliday(end), [2024, 2027].includes(year) ? 'valentine' : null)
    assert.equal(springYear(new Date(year - 1, 11, 31)), year)
    assert.equal(springYear(new Date(+end - 1)), year)
    assert.equal(springYear(end), year + 1)
  })
}

test('the greeting follows the Chinese sexagenary cycle', () => {
  assert.deepEqual(zodiac(2024), { name: '甲辰', animal: 4 })
  assert.deepEqual(zodiac(2027), { name: '丁未', animal: 7 })
  assert.deepEqual(zodiac(2087), zodiac(2027))
})

for (const [year, monday] of [
  [2022, 14], [2023, 13], [2024, 12], [2025, 10], [2026, 9], [2027, 8], [2036, 11],
] as const) {
  test(`Valentine's Day ${year} runs from Feb ${monday} through Sunday`, () => {
    const start = new Date(year, 1, monday)
    const end = new Date(year, 1, monday + 7)
    assert.notEqual(scheduledHoliday(new Date(+start - 1)), 'valentine')
    for (let d = 0; d < 7; d++) assert.equal(scheduledHoliday(new Date(year, 1, monday + d)), 'valentine')
    assert.equal(scheduledHoliday(new Date(+end - 1)), 'valentine')
    assert.notEqual(scheduledHoliday(end), 'valentine')
  })
}

test('a shared week switches on Feb 14 and returns to Spring Festival at midnight', () => {
  assert.equal(scheduledHoliday(new Date(2029, 1, 13, 23, 59, 59)), 'spring')
  assert.equal(scheduledHoliday(new Date(2029, 1, 14)), 'valentine')
  assert.equal(scheduledHoliday(new Date(2029, 1, 14, 23, 59, 59)), 'valentine')
  assert.equal(scheduledHoliday(new Date(2029, 1, 15)), 'spring')
  assert.equal(scheduledHoliday(new Date(2034, 1, 14)), 'valentine')
  assert.equal(scheduledHoliday(new Date(2034, 1, 19)), 'spring')
})

test('lunar New Year takes priority when both holidays fall on the same day', () => {
  assert.deepEqual(springFestival(2048), new Date(2048, 1, 14))
  assert.equal(scheduledHoliday(new Date(2048, 1, 14)), 'spring')
})

for (const [year, monday] of [
  [2022, 21], [2023, 27], [2024, 25], [2025, 24],
  [2026, 23], [2027, 22], [2028, 27], [2029, 26],
] as const) {
  test(`Hanami ${year} covers Sakura Day, including any April dates and clock change`, () => {
    const start = new Date(year, 2, monday)
    const end = new Date(year, 2, monday + 7)
    assert.equal(scheduledHoliday(new Date(+start - 1)), null)
    for (let d = 0; d < 7; d++) {
      assert.equal(scheduledHoliday(new Date(year, 2, monday + d)), 'hanami')
    }
    assert.equal(scheduledHoliday(new Date(year, 2, 27)), 'hanami')
    assert.equal(scheduledHoliday(new Date(+end - 1)), 'hanami')
    assert.equal(scheduledHoliday(end), null)
  })
}

// June 1 can be either the first or last day of the holiday week.
for (const [year, month, date] of [
  [2022, 5, 30], [2023, 5, 29], [2024, 5, 27], [2025, 5, 26],
  [2026, 6, 1], [2027, 5, 31], [2028, 5, 29], [2029, 5, 28],
] as const) {
  test(`Children's Day ${year} starts on ${month}/${date} and lasts through Sunday`, () => {
    const start = new Date(year, month - 1, date)
    const end = new Date(year, month - 1, date + 7)
    assert.equal(scheduledHoliday(new Date(+start - 1)), null)
    assert.equal(scheduledHoliday(start), 'children')
    assert.equal(scheduledHoliday(new Date(year, 5, 1)), 'children')
    assert.equal(scheduledHoliday(new Date(+end - 1)), 'children')
    assert.equal(scheduledHoliday(end), null)
  })
}

// The holidays fall on every weekday at least once in these years.
for (const [year, octoberMonday, decemberMonday] of [
  [2022, 31, 19], [2023, 30, 25], [2024, 28, 23], [2025, 27, 22],
  [2026, 26, 21], [2027, 25, 20], [2028, 30, 25], [2029, 29, 24],
] as const) {
  for (const [holiday, month, monday] of [
    ['halloween', 10, octoberMonday], ['christmas', 12, decemberMonday],
  ] as const) {
    test(`${holiday} in ${year} starts on ${month}/${monday} at local midnight`, () => {
      const start = new Date(year, month - 1, monday)
      const end = new Date(year, month - 1, monday + 7)
      assert.equal(scheduledHoliday(new Date(start.getTime() - 1)), null)
      for (let day = 0; day < 7; day++) {
        assert.equal(scheduledHoliday(new Date(year, month - 1, monday + day)), holiday)
      }
      assert.equal(scheduledHoliday(new Date(end.getTime() - 1)), holiday)
      assert.equal(scheduledHoliday(end), holiday === 'christmas' ? 'newyear' : null)
      assert.equal(scheduledHoliday(new Date(year, 10, 25)), null)
    })
  }
  test(`New Year ${year + 1} follows Christmas seamlessly, even across December 31`, () => {
    const start = new Date(year, 11, decemberMonday + 7)
    const end = new Date(year, 11, decemberMonday + 14)
    assert.equal(scheduledHoliday(new Date(start.getTime() - 1)), 'christmas')
    for (let day = 0; day < 7; day++) {
      assert.equal(scheduledHoliday(new Date(year, 11, decemberMonday + 7 + day)), 'newyear')
    }
    assert.equal(scheduledHoliday(new Date(year + 1, 0, 1)), 'newyear')
    assert.equal(scheduledHoliday(new Date(end.getTime() - 1)), 'newyear')
    assert.equal(scheduledHoliday(end), null)
  })
}
