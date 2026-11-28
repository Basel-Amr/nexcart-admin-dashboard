function SkeletonBlock({ className = "", style }) {
  return (
    <div
      style={style}
      className={`animate-pulse rounded-lg bg-(--nc-border-color)/70 ${className}`}
    />
  );
}

function StatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-4 w-28" />
        <SkeletonBlock className="h-11 w-11 rounded-xl" />
      </div>

      <SkeletonBlock className="mt-5 h-8 w-24" />
      <SkeletonBlock className="mt-3 h-3 w-32" />
    </div>
  );
}

function RevenueChartSkeleton() {
  return (
    <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-36" />
          <SkeletonBlock className="h-3 w-48" />
        </div>

        <SkeletonBlock className="h-9 w-28 rounded-lg" />
      </div>

      {/* Chart area */}
      <div className="mt-8 flex h-64 items-end gap-3 sm:gap-5">
        {[45, 70, 55, 85, 62, 95, 72, 80, 58, 90, 68, 100].map(
          (height, index) => (
            <div key={index} className="flex flex-1 flex-col justify-end">
              <SkeletonBlock
                className="w-full rounded-t-md rounded-b-none"
                style={{ height: `${height}%` }}
              />
            </div>
          ),
        )}
      </div>

      <div className="mt-4 flex justify-between gap-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonBlock key={index} className="h-3 w-8" />
        ))}
      </div>
    </div>
  );
}

function ChartCardSkeleton() {
  return (
    <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm">
      <div className="space-y-2">
        <SkeletonBlock className="h-5 w-36" />
        <SkeletonBlock className="h-3 w-48" />
      </div>

      <div className="flex min-h-64 items-center justify-center">
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[18px] border-(--nc-border-color)/70">
          <div className="h-24 w-24 rounded-full bg-(--nc-surface)" />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex items-center gap-2">
            <SkeletonBlock className="h-3 w-3 rounded-full" />
            <SkeletonBlock className="h-3 w-14" />
          </div>
        ))}
      </div>
    </div>
  );
}

function TopProductsSkeleton() {
  return (
    <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm">
      <div className="space-y-2">
        <SkeletonBlock className="h-5 w-36" />
        <SkeletonBlock className="h-3 w-44" />
      </div>

      <div className="mt-6 space-y-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-3">
            <SkeletonBlock className="h-12 w-12 shrink-0 rounded-xl" />

            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-3/4" />
              <SkeletonBlock className="h-3 w-1/2" />
            </div>

            <SkeletonBlock className="h-4 w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentOrdersSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-(--nc-border-color) p-5">
        <div className="space-y-2">
          <SkeletonBlock className="h-5 w-32" />
          <SkeletonBlock className="h-3 w-48" />
        </div>

        <SkeletonBlock className="h-9 w-24 rounded-lg" />
      </div>

      <div className="space-y-5 p-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-4">
            <SkeletonBlock className="h-10 w-10 shrink-0 rounded-full" />

            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="h-3 w-40" />
            </div>

            <SkeletonBlock className="hidden h-4 w-20 sm:block" />
            <SkeletonBlock className="h-7 w-20 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Dashboard Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-3">
          <SkeletonBlock className="h-8 w-52" />
          <SkeletonBlock className="h-4 w-64 max-w-full" />
        </div>

        <div className="flex gap-3">
          <SkeletonBlock className="h-10 w-28 rounded-xl" />
          <SkeletonBlock className="h-10 w-28 rounded-xl" />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <StatCardSkeleton key={index} />
        ))}
      </div>

      {/* Revenue Overview */}
      <RevenueChartSkeleton />

      {/* Orders and Top Products */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartCardSkeleton />
        <TopProductsSkeleton />
      </div>

      {/* Recent Orders */}
      <RecentOrdersSkeleton />
    </div>
  );
}

export default DashboardSkeleton;
