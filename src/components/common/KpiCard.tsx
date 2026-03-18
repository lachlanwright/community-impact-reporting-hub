interface KpiCardProps {
  title: string
  value: string
  subtitle?: string
}

export const KpiCard = ({ title, value, subtitle }: KpiCardProps) => (
  <article className="panel p-4" aria-label={title}>
    <p className="text-sm font-medium text-slate-600">{title}</p>
    <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    {subtitle ? <p className="mt-2 text-xs text-slate-500">{subtitle}</p> : null}
  </article>
)
