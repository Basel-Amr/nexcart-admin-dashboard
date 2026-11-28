function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-(--nc-hover-bg) ${className}`}
    />
  );
}

function CartsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <SkeletonBlock className="h-3 w-28" />
          <SkeletonBlock className="h-8 w-48" />
          <SkeletonBlock className="h-4 w-64 max-w-full" />
        </div>

        <SkeletonBlock className="h-11 w-36" />
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5"
          >
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-10 w-10 rounded-xl" />
              <SkeletonBlock className="h-5 w-16" />
            </div>
            <SkeletonBlock className="mt-5 h-3 w-28" />
            <SkeletonBlock className="mt-3 h-8 w-24" />
            <SkeletonBlock className="mt-3 h-3 w-36" />
          </div>
        ))}
      </div>

      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-36" />
          <SkeletonBlock className="h-3 w-56" />
        </div>
        <SkeletonBlock className="h-10 w-40" />
      </div>

      {/* Cart cards */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5"
          >
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-12 w-12 rounded-xl" />
              <div className="flex-1 space-y-2">
                <SkeletonBlock className="h-4 w-32" />
                <SkeletonBlock className="h-3 w-44" />
              </div>
              <SkeletonBlock className="h-8 w-20" />
            </div>

            <div className="my-5 border-t border-(--nc-border-color)" />

            <div className="space-y-4">
              {Array.from({ length: 2 }).map((_, itemIndex) => (
                <div key={itemIndex} className="flex items-center gap-3">
                  <SkeletonBlock className="h-14 w-14 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <SkeletonBlock className="h-3 w-36" />
                    <SkeletonBlock className="h-3 w-20" />
                  </div>
                  <SkeletonBlock className="h-4 w-16" />
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-(--nc-border-color) pt-4">
              <SkeletonBlock className="h-5 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartsSkeleton;
