import { Link } from 'react-router-dom'

export const NotFoundPage = () => (
  <main className="flex min-h-screen items-center justify-center p-4">
    <section className="panel max-w-md p-6 text-center">
      <h1 className="text-xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">The page you requested does not exist in this demo.</p>
      <Link to="/operations" className="btn-primary mt-5 inline-flex">
        Return to dashboard
      </Link>
    </section>
  </main>
)
