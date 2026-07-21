import type { ReactNode } from 'react'

const toneStyles: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  danger: 'bg-danger/10 text-danger',
  warning: 'bg-accent/10 text-accent',
  neutral: 'bg-slate-100 text-slate-600',
}

const Badge = ({ tone = 'neutral', children }: { tone?: keyof typeof toneStyles; children: ReactNode }) => (
  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneStyles[tone]}`}>{children}</span>
)

export default Badge
