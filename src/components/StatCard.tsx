import Card from './Card'

const toneMap: Record<string, string> = {
  primary: 'text-primary',
  success: 'text-success',
  danger: 'text-danger',
  accent: 'text-accent',
  slate: 'text-slate-700',
}

const StatCard = ({ label, value, tone = 'primary' }: { label: string; value: string; tone?: keyof typeof toneMap }) => (
  <Card className="flex flex-col gap-3">
    <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
    <div className={`text-3xl font-semibold ${toneMap[tone] ?? toneMap.primary}`}>{value}</div>
  </Card>
)

export default StatCard
