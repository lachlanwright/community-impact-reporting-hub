import { useAppData } from '../../context/useAppData'
import { computeDashboardMetrics } from '../../services/metrics'
import { formatCurrency } from '../../utils/date'
import { PdfExportButton } from '../../components/common/PdfExportButton'

const TARGET_ID = 'executive-summary-report'

export const ExecutiveSummaryReportPage = () => {
  const { dataset, filters } = useAppData()
  if (!dataset) {
    return null
  }

  const metrics = computeDashboardMetrics(dataset, filters)

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Executive Summary Report</h1>
        <PdfExportButton targetId={TARGET_ID} fileName="executive-summary-report.pdf" />
      </div>

      <article id={TARGET_ID} className="panel space-y-4 bg-white p-6">
        <header className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-semibold text-slate-900">Quarterly strategic summary</h2>
          <p className="text-sm text-slate-600">Generated: {new Date().toLocaleString('en-AU')}</p>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Mission reach</p><p className="text-xl font-semibold">{metrics.activeClients}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Funding (YTD)</p><p className="text-xl font-semibold">{formatCurrency(metrics.donationsYtd)}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Risk events</p><p className="text-xl font-semibold">{metrics.incidentsHighRisk}</p></div>
          <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs">Grant utilisation</p><p className="text-xl font-semibold">{metrics.grantUtilisationRate}%</p></div>
        </section>

        <section className="space-y-2 text-sm leading-6 text-slate-700">
          <h3 className="text-base font-semibold text-slate-900">Narrative summary</h3>
          <p>
            Mission impact remains positive with stable active service participation and resilient funding inflows. Financial controls and
            utilisation are broadly aligned to plan.
          </p>
          <p>
            The executive team should focus on reducing high-severity incident counts and maintaining referral throughput without increasing
            case backlog risk.
          </p>
        </section>
      </article>
    </section>
  )
}
