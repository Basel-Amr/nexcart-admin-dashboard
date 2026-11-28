function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-(--nc-border-color)/70 ${className}`}
    />
  );
}

function OrdersSkeleton() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
        <Skeleton className="h-12 w-36 rounded-xl" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5"
          >
            <div className="flex justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>
            <Skeleton className="mt-6 h-8 w-32" />
            <Skeleton className="mt-3 h-3 w-36" />
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5">
        <Skeleton className="h-5 w-40" />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-11 w-full rounded-xl" />
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-(--nc-border-color) bg-(--nc-surface)">
        <div className="border-b border-(--nc-border-color) p-5">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-3 w-52" />
        </div>

        <div className="space-y-0">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-4 gap-4 border-b border-(--nc-border-color) p-5 sm:grid-cols-7"
            >
              {Array.from({ length: 7 }).map((__, cellIndex) => (
                <Skeleton
                  key={cellIndex}
                  className={`h-8 ${cellIndex === 1 ? "w-full" : "w-4/5"}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrdersSkeleton;
