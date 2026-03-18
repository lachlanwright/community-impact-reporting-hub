import { Area, AreaChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAppData } from '../../context/useAppData'
import { buildMonthlyDemandTrend, computeDashboardMetrics } from '../../services/metrics'
import { EmptyState } from '../../components/common/EmptyState'
import { KpiCard } from '../../components/common/KpiCard'
import { LoadingState } from '../../components/common/LoadingState'
import { formatCurrency } from '../../utils/date'

export const ExecutiveDashboardPage = () => {
  const { dataset, filters, loading } = useAppData()

  if (loading || !dataset) {
    return <LoadingState message="Loading executive reporting..." />
  }

  if (dataset.clients.length === 0) {
    return (
      <EmptyState
        title="No executive data"
        message="Load demo data or import CSV files to generate strategic board and executive insights."
      />
    )
  }

  const metrics = computeDashboardMetrics(dataset, filters)
  const trend = buildMonthlyDemandTrend(dataset)

  return (
    <section className="space-y-5" aria-labelledby="exec-heading">
      <div>
        <h1 id="exec-heading" className="text-2xl font-bold text-slate-900">
          Board and Executive Reporting
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          High-signal summary of mission impact, financial health, service reach, and governance risk.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Mission reach" value={`${metrics.activeClients} active clients`} subtitle="Current service footprint" />
        <KpiCard title="Funding overview" value={formatCurrency(metrics.donationsYtd)} subtitle="YTD donations received" />
        <KpiCard title="Open compliance risk" value={String(metrics.incidentsHighRisk)} subtitle="High severity incidents" />
        <KpiCard title="Funding utilisation" value={`${metrics.grantUtilisationRate}%`} subtitle="Total grants consumed" />
      </div>

      <section className="panel p-5">
        <h2 className="panel-heading">Year-to-date demand trend</h2>
        <div className="mt-3 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" label={{ value: 'Month', position: 'insideBottom', offset: -4 }} />
              <YAxis label={{ value: 'Referrals', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Area type="monotone" dataKey="demand" stroke="#2f7a68" fill="#dcece8" strokeWidth={2} name="Referral demand">
                <LabelList dataKey="demand" position="top" className="fill-slate-700 text-xs" />
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel p-5">
        <h2 className="panel-heading">Executive narrative summary</h2>
        <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
          <p>
            Service demand remains elevated with referral growth concentrated in regional hubs. Active client volume is stable,
            while attendance trends indicate consistent program engagement.
          </p>
          <p>
            Funding utilisation is tracking at {metrics.grantUtilisationRate}% and remains within expected quarterly burn profile.
            Donation income totals {formatCurrency(metrics.donationsYtd)}, supporting continued program expansion.
          </p>
          <p>
            Governance focus is recommended on high-severity incidents ({metrics.incidentsHighRisk} currently flagged), with board
            oversight on mitigation completion and compliance controls.
          </p>
        </div>
      </section>
    </section>
  )
}
