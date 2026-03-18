import { useMemo, useState } from 'react'
import { useAppData } from '../../context/useAppData'
import { EmptyState } from '../../components/common/EmptyState'
import { LoadingState } from '../../components/common/LoadingState'

const ACCEPT = '.csv,text/csv'

export const ImportPage = () => {
  const { dataset, importHistory, importFiles, loading } = useAppData()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)

  const totalImportedRows = useMemo(
    () => importHistory.filter((entry) => entry.status === 'Success').reduce((sum, entry) => sum + entry.rowCount, 0),
    [importHistory],
  )

  if (loading && !dataset) {
    return <LoadingState message="Loading dataset before import..." />
  }

  const onFiles = (files: FileList | null) => {
    if (!files) {
      return
    }
    setSelectedFiles(Array.from(files))
  }

  const submitImport = async () => {
    if (selectedFiles.length === 0) {
      return
    }
    await importFiles(selectedFiles)
    setSelectedFiles([])
  }

  return (
    <section className="space-y-5" aria-labelledby="import-heading">
      <div>
        <h1 id="import-heading" className="text-2xl font-bold text-slate-900">
          CSV ingestion admin
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Upload one or more CRM export files, validate structure, and transform data entirely in-browser.
        </p>
      </div>

      <section className="panel p-5">
        <div
          className={`rounded-xl border-2 border-dashed p-8 text-center ${
            dragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 bg-slate-50'
          }`}
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            onFiles(event.dataTransfer.files)
          }}
        >
          <p className="text-sm font-semibold text-slate-700">Drag and drop CSV files here</p>
          <p className="mt-1 text-xs text-slate-500">Use names like `clients.csv`, `cases.csv`, `donations.csv`.</p>
          <label className="btn-secondary mt-4 cursor-pointer" htmlFor="csv-upload">
            Choose CSV files
          </label>
          <input
            id="csv-upload"
            className="sr-only"
            type="file"
            accept={ACCEPT}
            multiple
            onChange={(event) => onFiles(event.target.files)}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" disabled={selectedFiles.length === 0 || loading} onClick={() => void submitImport()}>
            {loading ? 'Importing...' : `Import ${selectedFiles.length || ''} file${selectedFiles.length === 1 ? '' : 's'}`}
          </button>
          <p className="text-xs text-slate-600">Accepted format: CSV with template headers.</p>
        </div>

        {selectedFiles.length > 0 ? (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-700">
            {selectedFiles.map((file) => (
              <li key={file.name}>{file.name}</li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="panel p-5">
          <h2 className="panel-heading">CSV templates</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="text-brand-700 underline" href="/csv/templates/clients-template.csv" download>Download clients template</a></li>
            <li><a className="text-brand-700 underline" href="/csv/templates/cases-template.csv" download>Download cases template</a></li>
            <li><a className="text-brand-700 underline" href="/csv/templates/donations-template.csv" download>Download donations template</a></li>
            <li><a className="text-brand-700 underline" href="/csv/samples/sample-import-pack.zip" download>Download sample import pack (zip)</a></li>
          </ul>
        </article>

        <article className="panel p-5">
          <h2 className="panel-heading">Session import summary</h2>
          <p className="mt-2 text-sm text-slate-700">Files imported: {importHistory.length}</p>
          <p className="text-sm text-slate-700">Rows imported: {totalImportedRows}</p>
        </article>
      </section>

      {importHistory.length === 0 ? (
        <EmptyState
          title="No import history yet"
          message="Upload one or more CSV files to generate session and locally persisted import history."
        />
      ) : (
        <section className="panel overflow-hidden">
          <h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">Import history</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-left">File</th>
                  <th className="px-4 py-2 text-left">Entity</th>
                  <th className="px-4 py-2 text-left">Rows</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Message</th>
                </tr>
              </thead>
              <tbody>
                {importHistory.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-4 py-2">{item.fileName}</td>
                    <td className="px-4 py-2">{item.entity}</td>
                    <td className="px-4 py-2">{item.rowCount}</td>
                    <td className="px-4 py-2">
                      <span className={`rounded-full px-2 py-1 text-xs font-semibold ${item.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">{item.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </section>
  )
}
