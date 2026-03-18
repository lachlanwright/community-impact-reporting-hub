import { createContext } from 'react'
import type { DemoRole, GlobalFilters, ImportHistoryEntry, ReportingDataset } from '../types/domain'

export interface AppDataContextValue {
  role: DemoRole
  dataset: ReportingDataset | null
  filters: GlobalFilters
  importHistory: ImportHistoryEntry[]
  loading: boolean
  setRole: (role: DemoRole) => void
  setFilters: (filters: GlobalFilters) => void
  loadDemoData: () => Promise<void>
  resetDemoData: () => Promise<void>
  importFiles: (files: File[]) => Promise<void>
}

export const AppDataContext = createContext<AppDataContextValue | undefined>(undefined)
