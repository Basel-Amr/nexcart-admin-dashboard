function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-(--nc-hover-bg) ${className}`}
    />
  );
}

function AnalyticsSkeleton() {
  return (
    <div className="space-y-7 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <SkeletonBlock className="h-3 w-36" />
          <SkeletonBlock className="h-9 w-56" />
          <SkeletonBlock className="h-4 w-72 max-w-full" />
        </div>

        <SkeletonBlock className="h-11 w-36" />
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5"
          >
            <div className="flex justify-between">
              <div className="space-y-3">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-8 w-32" />
                <SkeletonBlock className="h-3 w-36" />
              </div>
              <SkeletonBlock className="h-12 w-12 rounded-xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 sm:p-6">
        <div className="space-y-3">
          <SkeletonBlock className="h-5 w-44" />
          <SkeletonBlock className="h-3 w-64" />
        </div>

        <SkeletonBlock className="mt-6 h-[300px] w-full rounded-xl" />
      </div>

      {/* Bottom charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 sm:p-6"
          >
            <div className="space-y-3">
              <SkeletonBlock className="h-5 w-40" />
              <SkeletonBlock className="h-3 w-56" />
            </div>

            <SkeletonBlock className="mt-6 h-[230px] w-full rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnalyticsSkeleton;
    