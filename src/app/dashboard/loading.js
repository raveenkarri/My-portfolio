export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-slate-50 p-5">
      <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-[240px_1fr]">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-56 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

