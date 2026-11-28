function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-(--nc-border-color)/70 ${className}`}
    />
  );
}

function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) shadow-sm">
      <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />

      <div className="space-y-3 p-4">
        <div className="flex justify-between gap-3">
          <SkeletonBlock className="h-4 w-2/3" />
          <SkeletonBlock className="h-4 w-12" />
        </div>

        <SkeletonBlock className="h-3 w-full" />
        <SkeletonBlock className="h-3 w-4/5" />

        <div className="flex items-center justify-between pt-2">
          <SkeletonBlock className="h-5 w-20" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

function ProductsSkeleton({ gridOnly = false }) {
  if (gridOnly) {
    return <ProductGridSkeleton />;
  }

  return (
    <div className="min-h-screen space-y-6 bg-(--nc-page-bg) p-4 text-(--nc-text-primary) sm:p-6 lg:p-8">
      {/* Page Header */}
      <section className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="w-full space-y-3">
            <SkeletonBlock className="h-3 w-32" />
            <SkeletonBlock className="h-9 w-40" />
            <SkeletonBlock className="h-4 w-full max-w-xl" />
            <SkeletonBlock className="h-4 w-2/3 max-w-md" />
          </div>

          <SkeletonBlock className="h-12 w-full rounded-xl sm:w-44" />
        </div>
      </section>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-4 w-24" />
              <SkeletonBlock className="h-10 w-10 rounded-xl" />
            </div>
            <SkeletonBlock className="mt-5 h-8 w-20" />
            <SkeletonBlock className="mt-3 h-3 w-32" />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <section className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">
          <SkeletonBlock className="h-11 w-full lg:flex-1" />
          <SkeletonBlock className="h-11 w-full lg:w-44" />
          <SkeletonBlock className="h-11 w-full lg:w-44" />
          <SkeletonBlock className="h-11 w-full lg:w-36" />
        </div>
      </section>

      {/* Catalog Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-44" />
          <SkeletonBlock className="h-3 w-36" />
        </div>
        <SkeletonBlock className="h-4 w-24" />
      </div>

      {/* Product Cards */}
      <ProductGridSkeleton />

      {/* Pagination */}
      <div className="flex justify-center gap-2 pt-3">
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
        <SkeletonBlock className="h-9 w-9 rounded-lg" />
      </div>
    </div>
  );
}

export default ProductsSkeleton;
