export const EmptyState = ({ title, message }: { title: string; message: string }) => (
  <div className="panel p-8 text-center">
    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
    <p className="mt-2 text-sm text-slate-600">{message}</p>
  </div>
)
