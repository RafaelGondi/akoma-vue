/** Local calendar dates as `YYYY-MM-DD`. Noon avoids daylight-saving jumps. */
export const parseDay = (day: string) => new Date(`${day}T12:00:00`)

export function formatDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`
}

export function addDays(day: string, amount: number): string {
  const date = parseDay(day)
  date.setDate(date.getDate() + amount)
  return formatDay(date)
}

/** `YYYY-MM`, so that months compare as text too. */
export function addMonths(month: string, amount: number): string {
  const date = parseDay(`${month}-01`)
  date.setMonth(date.getMonth() + amount)
  return formatDay(date).slice(0, 7)
}
