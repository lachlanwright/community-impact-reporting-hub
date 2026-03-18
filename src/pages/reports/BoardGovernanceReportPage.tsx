import { useAppData } from '../../context/useAppData'
import { computeDashboardMetrics } from '../../services/metrics'
import { PdfExportButton } from '../../components/common/PdfExportButton'

const TARGET_ID = 'board-governance-report'

export const BoardGovernanceReportPage = () => {
  const { dataset, filters } = useAppData()
  if (!dataset) {
    return null
  }

  const metrics = computeDashboardMetrics(dataset, filters)

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Board Governance Report</h1>
        <PdfExportButton targetId={TARGET_ID} fileName="board-governance-report.pdf" />
      </div>

      <article id={TARGET_ID} className="panel space-y-4 bg-white p-6">
        <header className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-semibold text-slate-900">Governance and risk snapshot</h2>
          <p className="text-sm text-slate-600">Generated: {new Date().toLocaleString('en-AU')}</p>
        </header>

        <section className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-semibold text-slate-900">Top board attention items</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>{metrics.incidentsHighRisk} high-severity incidents require closure oversight.</li>
              <li>Case volume remains elevated at {metrics.openCases} open cases.</li>
              <li>Funding utilisation at {metrics.grantUtilisationRate}% should remain within approved tolerances.</li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-semibold text-slate-900">Quarterly governance narrative</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Overall governance posture is stable. Service reach remains strong, but the board should continue monitoring compliance
              response timeliness and ensure mitigation actions are closed within agreed thresholds.
            </p>
          </div>
        </section>
      </article>
    </section>
  )
}
