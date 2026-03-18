import { useAppData } from '../../context/useAppData'
import { computeDashboardMetrics } from '../../services/metrics'
import { formatCurrency } from '../../utils/date'
import { PdfExportButton } from '../../components/common/PdfExportButton'

const TARGET_ID = 'operational-report'

export const OperationalPerformanceReportPage = () => {
  const { dataset, filters } = useAppData()

  if (!dataset) {
    return null
  }

  const metrics = computeDashboardMetrics(dataset, filters)

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Operational Performance Report</h1>
        <PdfExportButton targetId={TARGET_ID} fileName="operational-performance-report.pdf" />
      </div>

      <article id={TARGET_ID} className="panel space-y-4 bg-white p-6 print:shadow-none">
        <header className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-semibold text-slate-900">Community Impact Reporting Hub</h2>
          <p className="mt-1 text-sm text-slate-600">Reporting period: {filters.fromDate || 'Start'} to {filters.toDate || 'Current'}</p>
          <p className="text-sm text-slate-600">Generated: {new Date().toLocaleString('en-AU')}</p>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Active clients</p><p className="text-xl font-semibold">{metrics.activeClients}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Open cases</p><p className="text-xl font-semibold">{metrics.openCases}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Referral volume</p><p className="text-xl font-semibold">{metrics.referralVolume}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Attendance average</p><p className="text-xl font-semibold">{metrics.attendanceAverage}%</p></div>
        </section>

        <section className="space-y-2 text-sm leading-6 text-slate-700">
          <h3 className="text-base font-semibold text-slate-900">Generated commentary</h3>
          <p>
            Operationally, service engagement remains stable with {metrics.activeClients} active clients and {metrics.openCases} open cases.
            Referral pressure is currently {metrics.referralVolume} and should be monitored against staffing capacity.
          </p>
          <p>
            Attendance holds at {metrics.attendanceAverage}% which indicates generally healthy participation rates. Donations currently total {formatCurrency(metrics.donationsYtd)}.
          </p>
        </section>
      </article>
    </section>
  )
}
