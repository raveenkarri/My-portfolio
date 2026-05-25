import Skeleton from "@/components/ui/Skeleton";

export default function PortfolioLoading() {
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto max-w-5xl space-y-4">
        <Skeleton className="h-48 bg-slate-800" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-80 bg-slate-800" />
          <Skeleton className="h-80 bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

