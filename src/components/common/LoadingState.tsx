export const LoadingState = ({ message = 'Loading data...' }: { message?: string }) => (
  <div className="panel p-8 text-center" role="status" aria-live="polite">
    <p className="text-sm font-semibold text-slate-700">{message}</p>
  </div>
)
