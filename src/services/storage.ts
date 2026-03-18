import type { DemoRole, ImportHistoryEntry, ReportingDataset } from '../types/domain'

const STORAGE_KEYS = {
  role: 'cihub.role',
  dataset: 'cihub.dataset.v2',
  history: 'cihub.importHistory.v2',
}

export const saveRole = (role: DemoRole): void => {
  localStorage.setItem(STORAGE_KEYS.role, role)
}

export const loadRole = (): DemoRole | null => {
  const value = localStorage.getItem(STORAGE_KEYS.role)
  if (!value) {
    return null
  }
  return value as DemoRole
}

export const saveDataset = (dataset: ReportingDataset): void => {
  localStorage.setItem(STORAGE_KEYS.dataset, JSON.stringify(dataset))
}

export const loadDataset = (): ReportingDataset | null => {
  const raw = localStorage.getItem(STORAGE_KEYS.dataset)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as ReportingDataset
  } catch {
    return null
  }
}

export const clearDataset = (): void => {
  localStorage.removeItem(STORAGE_KEYS.dataset)
}

export const saveImportHistory = (history: ImportHistoryEntry[]): void => {
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history))
}

export const loadImportHistory = (): ImportHistoryEntry[] => {
  const raw = localStorage.getItem(STORAGE_KEYS.history)
  if (!raw) {
    return []
  }

  try {
    return JSON.parse(raw) as ImportHistoryEntry[]
  } catch {
    return []
  }
}

export const clearImportHistory = (): void => {
  localStorage.removeItem(STORAGE_KEYS.history)
}
