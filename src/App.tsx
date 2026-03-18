import type { ReactElement } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ImportPage } from './pages/import/ImportPage'
import { OperationsDashboardPage } from './pages/dashboards/OperationsDashboardPage'
import { ExecutiveDashboardPage } from './pages/dashboards/ExecutiveDashboardPage'
import { OperationalPerformanceReportPage } from './pages/reports/OperationalPerformanceReportPage'
import { ProgramImpactReportPage } from './pages/reports/ProgramImpactReportPage'
import { ExecutiveSummaryReportPage } from './pages/reports/ExecutiveSummaryReportPage'
import { BoardGovernanceReportPage } from './pages/reports/BoardGovernanceReportPage'
import { LoginPage } from './pages/auth/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { canAccessPath, defaultPathForRole } from './services/permissions'
import { useAppData } from './context/useAppData'

const GuardedRoute = ({ children }: { children: ReactElement }) => {
  const { role } = useAppData()
  const location = useLocation()

  if (!canAccessPath(role, location.pathname)) {
    return <Navigate to={defaultPathForRole(role)} replace />
  }

  return children
}

function App() {
  const { role } = useAppData()

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <AppLayout>
            <Navigate to={defaultPathForRole(role)} replace />
          </AppLayout>
        }
      />

      <Route
        path="/import"
        element={
          <GuardedRoute>
            <AppLayout>
              <ImportPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/operations"
        element={
          <GuardedRoute>
            <AppLayout>
              <OperationsDashboardPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/executive"
        element={
          <GuardedRoute>
            <AppLayout>
              <ExecutiveDashboardPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/reports/operational-performance"
        element={
          <GuardedRoute>
            <AppLayout>
              <OperationalPerformanceReportPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/reports/program-impact"
        element={
          <GuardedRoute>
            <AppLayout>
              <ProgramImpactReportPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/reports/executive-summary"
        element={
          <GuardedRoute>
            <AppLayout>
              <ExecutiveSummaryReportPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route
        path="/reports/board-governance"
        element={
          <GuardedRoute>
            <AppLayout>
              <BoardGovernanceReportPage />
            </AppLayout>
          </GuardedRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
