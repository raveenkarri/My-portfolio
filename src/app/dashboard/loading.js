import Skeleton from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[linear-gradient(150deg,#f8fafc,#ecfeff_40%,#f8fafc)] p-5">
      <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-[240px_1fr]">
        <Skeleton className="h-64" />
        <div className="space-y-4">
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
        </div>
      </div>
    </div>
  );
}

