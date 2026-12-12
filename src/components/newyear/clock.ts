/** Keep January's welcome card on this year for the full New Year's week. */
export function celebrationYear(now: Date) {
  return now.getFullYear() + (now.getMonth() === 0 && now.getDate() <= 7 ? 0 : 1)
}

export function countdown(now: Date) {
  if (now.getMonth() !== 11) return null
  const localMidnight = new Date(now.getFullYear() + 1, 0, 1)
  const total = Math.ceil((localMidnight.getTime() - now.getTime()) / 1000)
  return {
    days: Math.floor(total / 86400),
    time: [Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
      .map(value => String(value).padStart(2, '0')).join(':'),
  }
}
