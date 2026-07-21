import type { ReactNode } from 'react'

const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-border bg-card p-6 shadow-sm ${className}`}>{children}</div>
)

export default Card
