import { useAppData } from '../../context/useAppData'
import { buildOutcomeByRegion } from '../../services/metrics'
import { PdfExportButton } from '../../components/common/PdfExportButton'

const TARGET_ID = 'program-impact-report'

export const ProgramImpactReportPage = () => {
  const { dataset } = useAppData()
  if (!dataset) {
    return null
  }

  const outcomes = buildOutcomeByRegion(dataset)

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Program Impact Report</h1>
        <PdfExportButton targetId={TARGET_ID} fileName="program-impact-report.pdf" />
      </div>

      <article id={TARGET_ID} className="panel space-y-4 bg-white p-6">
        <header className="border-b border-slate-200 pb-3">
          <p className="text-sm text-slate-600">Generated: {new Date().toLocaleString('en-AU')}</p>
        </header>
        <section>
          <h2 className="text-lg font-semibold text-slate-900">Outcome performance by region</h2>
          <div className="mt-3 space-y-2">
            {outcomes.map((item) => (
              <div key={item.region} className="rounded-lg bg-slate-50 p-3 text-sm">
                <p className="font-semibold text-slate-900">{item.region}</p>
                <p className="text-slate-700">Measured: {item.value} | Target: {item.target}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="text-sm leading-6 text-slate-700">
          <h3 className="text-base font-semibold text-slate-900">Generated commentary</h3>
          <p>
            Program outcomes show varied performance by region, with strongest delivery in metropolitan services and improvement opportunities
            in lower-volume areas. Cohort-level interventions should prioritise regions below target achievement.
          </p>
        </section>
      </article>
    </section>
  )
}
