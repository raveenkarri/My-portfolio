export default function PortfolioLoading() {
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="h-48 animate-pulse rounded-3xl bg-slate-800" />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl bg-slate-800" />
          <div className="h-80 animate-pulse rounded-2xl bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

