import { useCallback, useEffect, useMemo, useState } from 'react'
import type { DemoRole, GlobalFilters, ImportHistoryEntry, ReportingDataset } from '../types/domain'
import { DEFAULT_FILTERS } from '../types/domain'
import { importCsvFiles } from '../services/csvImport'
import { AppDataContext } from './appDataContextObject'
import {
  clearDataset,
  clearImportHistory,
  loadDataset,
  loadImportHistory,
  loadRole,
  saveDataset,
  saveImportHistory,
  saveRole,
} from '../services/storage'

const fetchDemoDataset = async (): Promise<ReportingDataset> => {
  const response = await fetch('/data/demo-dataset.json')

  if (!response.ok) {
    throw new Error('Unable to load demo dataset from /data/demo-dataset.json')
  }

  return (await response.json()) as ReportingDataset
}

export const AppDataProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRoleState] = useState<DemoRole>(loadRole() ?? 'Admin')
  const [dataset, setDataset] = useState<ReportingDataset | null>(loadDataset())
  const [filters, setFilters] = useState<GlobalFilters>(DEFAULT_FILTERS)
  const [importHistory, setImportHistory] = useState<ImportHistoryEntry[]>(loadImportHistory())
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    if (!dataset) {
      void (async () => {
        setLoading(true)
        try {
          const initialData = await fetchDemoDataset()
          setDataset(initialData)
          saveDataset(initialData)
        } finally {
          setLoading(false)
        }
      })()
    }
  }, [dataset])

  const setRole = useCallback((nextRole: DemoRole) => {
    setRoleState(nextRole)
    saveRole(nextRole)
  }, [])

  const loadDemoData = useCallback(async () => {
    setLoading(true)
    try {
      const demoData = await fetchDemoDataset()
      setDataset(demoData)
      saveDataset(demoData)
      setImportHistory([])
      saveImportHistory([])
    } finally {
      setLoading(false)
    }
  }, [])

  const resetDemoData = useCallback(async () => {
    clearDataset()
    clearImportHistory()
    await loadDemoData()
  }, [loadDemoData])

  const importFiles = useCallback(
    async (files: File[]) => {
      if (!dataset) {
        return
      }

      setLoading(true)
      try {
        const result = await importCsvFiles(files, dataset)
        setDataset(result.dataset)
        saveDataset(result.dataset)

        const nextHistory = [...result.history, ...importHistory]
        setImportHistory(nextHistory)
        saveImportHistory(nextHistory)
      } finally {
        setLoading(false)
      }
    },
    [dataset, importHistory],
  )

  const value = useMemo(
    () => ({
      role,
      dataset,
      filters,
      importHistory,
      loading,
      setRole,
      setFilters,
      loadDemoData,
      resetDemoData,
      importFiles,
    }),
    [dataset, filters, importFiles, importHistory, loadDemoData, loading, resetDemoData, role, setRole],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}
