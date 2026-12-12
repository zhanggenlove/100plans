import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isChristmasWeek } from '../src/stores/season'

// December 25 falls on each weekday at least once in these years.
for (const [year, monday] of [
  [2022, 19], [2023, 25], [2024, 23], [2025, 22],
  [2026, 21], [2027, 20], [2028, 25], [2029, 24],
] as const) {
  test(`Christmas week in ${year} starts on December ${monday} at local midnight`, () => {
    const start = new Date(year, 11, monday)
    const end = new Date(year, 11, monday + 7)
    assert.equal(isChristmasWeek(new Date(start.getTime() - 1)), false)
    for (let day = 0; day < 7; day++) {
      assert.equal(isChristmasWeek(new Date(year, 11, monday + day)), true)
    }
    assert.equal(isChristmasWeek(new Date(end.getTime() - 1)), true)
    assert.equal(isChristmasWeek(end), false)
    assert.equal(isChristmasWeek(new Date(year, 10, 25)), false)
    assert.equal(isChristmasWeek(new Date(year + 1, 0, 1)), false)
  })
}
