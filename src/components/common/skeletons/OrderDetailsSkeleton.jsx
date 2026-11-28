function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-(--nc-border-color)/70 ${className}`}
    />
  );
}

function OrderDetailsSkeleton() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="space-y-3">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-6">
        <Skeleton className="h-5 w-40" />
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-6">
            <Skeleton className="h-5 w-40" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="mt-6 flex items-center gap-4">
                <Skeleton className="h-16 w-16 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-6">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-6 h-24 w-full" />
          </div>
        </div>

        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-6"
            >
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-6 h-4 w-full" />
              <Skeleton className="mt-4 h-4 w-4/5" />
              <Skeleton className="mt-4 h-4 w-3/5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsSkeleton;
