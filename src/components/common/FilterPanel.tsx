import { useMemo } from 'react'
import { useAppData } from '../../context/useAppData'
import { ALL_FILTER_VALUE, type GlobalFilters } from '../../types/domain'

const update = (
  current: GlobalFilters,
  patch: Partial<GlobalFilters>,
  setFilters: (value: GlobalFilters) => void,
): void => {
  setFilters({ ...current, ...patch })
}

export const FilterPanel = () => {
  const { dataset, filters, setFilters } = useAppData()

  const regions = useMemo(
    () => Array.from(new Set((dataset?.locations ?? []).map((location) => location.region))).sort(),
    [dataset?.locations],
  )

  const cohorts = useMemo(
    () => Array.from(new Set((dataset?.clients ?? []).map((client) => client.cohort))).sort(),
    [dataset?.clients],
  )

  const fundingSources = useMemo(
    () => Array.from(new Set((dataset?.grants ?? []).map((grant) => grant.fundingSource))).sort(),
    [dataset?.grants],
  )

  return (
    <section className="panel p-4" aria-labelledby="filter-heading">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="filter-heading" className="panel-heading text-base">
          Filters
        </h2>
        <button type="button" className="btn-secondary" onClick={() => setFilters({ ...filters, fromDate: '', toDate: '' })}>
          Clear dates
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <label className="text-xs font-semibold text-slate-600">
          From
          <input
            type="date"
            className="input-base mt-1"
            value={filters.fromDate}
            onChange={(event) => update(filters, { fromDate: event.target.value }, setFilters)}
          />
        </label>

        <label className="text-xs font-semibold text-slate-600">
          To
          <input
            type="date"
            className="input-base mt-1"
            value={filters.toDate}
            onChange={(event) => update(filters, { toDate: event.target.value }, setFilters)}
          />
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Region
          <select
            className="input-base mt-1"
            value={filters.region}
            onChange={(event) => update(filters, { region: event.target.value }, setFilters)}
          >
            <option value={ALL_FILTER_VALUE}>All regions</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Program
          <select
            className="input-base mt-1"
            value={filters.programId}
            onChange={(event) => update(filters, { programId: event.target.value }, setFilters)}
          >
            <option value={ALL_FILTER_VALUE}>All programs</option>
            {(dataset?.programs ?? []).map((program) => (
              <option key={program.id} value={program.id}>
                {program.name}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Cohort
          <select
            className="input-base mt-1"
            value={filters.cohort}
            onChange={(event) => update(filters, { cohort: event.target.value }, setFilters)}
          >
            <option value={ALL_FILTER_VALUE}>All cohorts</option>
            {cohorts.map((cohort) => (
              <option key={cohort} value={cohort}>
                {cohort}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Funding source
          <select
            className="input-base mt-1"
            value={filters.fundingSource}
            onChange={(event) => update(filters, { fundingSource: event.target.value }, setFilters)}
          >
            <option value={ALL_FILTER_VALUE}>All funding</option>
            {fundingSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}
