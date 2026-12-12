import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scheduledHoliday } from '../src/stores/season'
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
