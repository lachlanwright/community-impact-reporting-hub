import type { DemoRole } from '../types/domain'

export const ROLE_ORDER: DemoRole[] = ['Admin', 'Operations Manager', 'Executive', 'Board Member']

export const ROLE_ACCESS: Record<DemoRole, string[]> = {
  Admin: [
    '/import',
    '/operations',
    '/executive',
    '/reports/operational-performance',
    '/reports/program-impact',
    '/reports/executive-summary',
    '/reports/board-governance',
  ],
  'Operations Manager': [
    '/operations',
    '/reports/operational-performance',
    '/reports/program-impact',
  ],
  Executive: ['/executive', '/reports/executive-summary', '/reports/program-impact'],
  'Board Member': ['/executive', '/reports/board-governance', '/reports/executive-summary'],
}

export const canAccessPath = (role: DemoRole, path: string): boolean => {
  if (path === '/') {
    return true
  }
  return ROLE_ACCESS[role].some((route) => path.startsWith(route))
}

export const defaultPathForRole = (role: DemoRole): string => ROLE_ACCESS[role][0] ?? '/executive'
