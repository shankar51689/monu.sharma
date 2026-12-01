'use client'

/** "3 yrs 2 mos" between a YYYY-MM start and an optional end (defaults to today). */
export function monthsBetween(start: string, end?: string) {
  const [sy, sm] = start.split('-').map(Number)
  const e = end ? end.split('-').map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1]
  return (e[0] - sy) * 12 + (e[1] - sm) + 1
}

export function formatMonths(total: number) {
  const y = Math.floor(total / 12)
  const m = total % 12
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ') || '1 mo'
}

export default function Duration({ start, end }: { start: string; end?: string }) {
  return <span suppressHydrationWarning>{formatMonths(monthsBetween(start, end))}</span>
}
