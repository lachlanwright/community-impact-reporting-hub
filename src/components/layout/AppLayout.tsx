import { Link, useLocation } from 'react-router-dom'
import { useAppData } from '../../context/useAppData'
import { canAccessPath } from '../../services/permissions'
import { RoleSwitcher } from '../common/RoleSwitcher'

interface AppLayoutProps {
  children: React.ReactNode
}

const navItems = [
  { path: '/import', label: 'Admin Import' },
  { path: '/operations', label: 'Operations Dashboard' },
  { path: '/executive', label: 'Executive Dashboard' },
  { path: '/reports/operational-performance', label: 'Operational Performance Report' },
  { path: '/reports/program-impact', label: 'Program Impact Report' },
  { path: '/reports/executive-summary', label: 'Executive Summary Report' },
  { path: '/reports/board-governance', label: 'Board Governance Report' },
]

export const AppLayout = ({ children }: AppLayoutProps) => {
  const { role, setRole, loadDemoData, resetDemoData } = useAppData()
  const location = useLocation()

  const visibleNav = navItems.filter((item) => canAccessPath(role, item.path))

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="border-b border-slate-200 bg-white px-4 py-5 lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="mb-6">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
            CI
          </div>
          <h1 className="text-lg font-bold text-slate-900">Community Impact Reporting Hub</h1>
          <p className="mt-1 text-sm text-slate-600">Not-for-profit reporting demo</p>
        </div>

        <nav aria-label="Primary" className="space-y-1">
          {visibleNav.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      <div>
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
          <div className="flex flex-wrap items-center gap-3">
            <RoleSwitcher role={role} onChangeRole={setRole} />
            <button type="button" className="btn-secondary" onClick={() => void loadDemoData()}>
              Load demo dataset
            </button>
            <button type="button" className="btn-secondary" onClick={() => void resetDemoData()}>
              Reset demo data
            </button>
          </div>
        </header>

        <main className="space-y-5 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
