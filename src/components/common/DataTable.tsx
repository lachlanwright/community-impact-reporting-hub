import { useMemo, useState } from 'react'

type Primitive = string | number | boolean

interface Column<T> {
  key: keyof T
  label: string
  format?: (value: Primitive) => string
}

interface DataTableProps<T extends Record<string, Primitive>> {
  title: string
  rows: T[]
  columns: Column<T>[]
}

export const DataTable = <T extends Record<string, Primitive>>({ title, rows, columns }: DataTableProps<T>) => {
  const [sortKey, setSortKey] = useState<keyof T>(columns[0].key)
  const [ascending, setAscending] = useState(true)

  const sorted = useMemo(() => {
    const copy = [...rows]
    copy.sort((left, right) => {
      const a = left[sortKey]
      const b = right[sortKey]
      if (a === b) {
        return 0
      }
      if (ascending) {
        return a > b ? 1 : -1
      }
      return a < b ? 1 : -1
    })
    return copy
  }, [ascending, rows, sortKey])

  return (
    <section className="panel overflow-hidden" aria-label={title}>
      <h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">{title}</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th key={String(column.key)} className="px-4 py-2 text-left font-semibold text-slate-700">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1"
                    onClick={() => {
                      if (sortKey === column.key) {
                        setAscending((value) => !value)
                        return
                      }
                      setSortKey(column.key)
                      setAscending(true)
                    }}
                  >
                    {column.label}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, index) => (
              <tr key={`row-${index}`} className="border-t border-slate-100">
                {columns.map((column) => {
                  const value = row[column.key]
                  return (
                    <td key={`${String(column.key)}-${index}`} className="px-4 py-2 text-slate-700">
                      {column.format ? column.format(value) : String(value)}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
