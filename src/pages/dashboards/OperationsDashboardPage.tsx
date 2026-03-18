import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useAppData } from '../../context/useAppData'
import { buildMonthlyDemandTrend, buildOutcomeByRegion, computeDashboardMetrics } from '../../services/metrics'
import { EmptyState } from '../../components/common/EmptyState'
import { FilterPanel } from '../../components/common/FilterPanel'
import { KpiCard } from '../../components/common/KpiCard'
import { LoadingState } from '../../components/common/LoadingState'
import { DataTable } from '../../components/common/DataTable'
import { PdfExportButton } from '../../components/common/PdfExportButton'
import { formatCurrency } from '../../utils/date'

const PIE_COLORS = ['#2f7a68', '#8ecdb4']

export const OperationsDashboardPage = () => {
  const { dataset, filters, loading } = useAppData()

  if (loading || !dataset) {
    return <LoadingState message="Loading operational metrics..." />
  }

  if (dataset.clients.length === 0) {
    return (
      <EmptyState
        title="No data available"
        message="Load the demo dataset or import CSV files to populate operational reporting."
      />
    )
  }

  const metrics = computeDashboardMetrics(dataset, filters)
  const demandTrend = buildMonthlyDemandTrend(dataset)
  const outcomesByRegion = buildOutcomeByRegion(dataset)

  const openClosed = [
    { name: 'Open Cases', value: metrics.openCases },
    { name: 'Closed Cases', value: metrics.closedCases },
  ]

  const staffRows = dataset.staff.map((staff) => ({
    staff: staff.fullName,
    team: staff.team,
    region: staff.region,
    activeCases: staff.activeCases,
  }))

  return (
    <section className="space-y-5" aria-labelledby="ops-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 id="ops-heading" className="text-2xl font-bold text-slate-900">
            Operations and Management Reporting
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track service delivery performance, caseload pressure, funding utilisation, and regional demand.
          </p>
        </div>
        <PdfExportButton targetId="operations-dashboard-export" fileName="operations-dashboard-report" />
      </div>

      <div id="operations-dashboard-export" className="space-y-5">
        <FilterPanel />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <KpiCard title="Active clients" value={String(metrics.activeClients)} subtitle="Current active participants" />
          <KpiCard title="New intakes" value={String(metrics.newIntakes)} subtitle="Within selected date range" />
          <KpiCard title="Referral volume" value={String(metrics.referralVolume)} subtitle="All accepted and new referrals" />
          <KpiCard title="Attendance" value={`${metrics.attendanceAverage}%`} subtitle="Average across filtered cases" />
          <KpiCard title="Donations" value={formatCurrency(metrics.donationsYtd)} subtitle="Total donation performance" />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <section className="panel p-4">
            <h2 className="panel-heading mb-3">Service demand trend</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={demandTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="demand" stroke="#2f7a68" strokeWidth={3} name="Referrals" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="panel p-4">
            <h2 className="panel-heading mb-3">Open vs closed cases</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={openClosed} dataKey="value" nameKey="name" outerRadius={110} label>
                    {openClosed.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="panel p-4">
            <h2 className="panel-heading mb-3">Outcomes by region</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={outcomesByRegion}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" name="Measured value" fill="#2f7a68" />
                  <Bar dataKey="target" name="Target" fill="#8ecdb4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="panel p-4">
            <h2 className="panel-heading">Risk and workforce activity</h2>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="font-medium text-slate-600">High risk incidents</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900">{metrics.incidentsHighRisk}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="font-medium text-slate-600">Grant utilisation</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900">{metrics.grantUtilisationRate}%</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="font-medium text-slate-600">Staff count</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900">{dataset.staff.length}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="font-medium text-slate-600">Volunteer count</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900">{dataset.volunteers.length}</dd>
              </div>
            </dl>
          </section>
        </div>

        <DataTable
          title="Case load by team member"
          rows={staffRows}
          columns={[
            { key: 'staff', label: 'Staff member' },
            { key: 'team', label: 'Team' },
            { key: 'region', label: 'Region' },
            { key: 'activeCases', label: 'Active cases' },
          ]}
        />
      </div>
    </section>
  )
}
