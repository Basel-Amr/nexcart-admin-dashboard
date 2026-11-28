function SkeletonBlock({ className = "", style }) {
  return (
    <div
      style={style}
      className={`animate-pulse rounded-lg bg-(--nc-border-color)/70 ${className}`}
    />
  );
}

function SkeletonField({ width = "w-full" }) {
  return (
    <div className="space-y-2">
      <SkeletonBlock className="h-3.5 w-24" />
      <SkeletonBlock className={`h-11 ${width} w-full rounded-xl`} />
    </div>
  );
}

function SkeletonSection({ titleWidth = "w-36", children }) {
  return (
    <section className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <SkeletonBlock className="h-10 w-10 shrink-0 rounded-xl" />
        <div className="flex-1 space-y-2">
          <SkeletonBlock className={`h-4 ${titleWidth}`} />
          <SkeletonBlock className="h-3 w-48 max-w-full" />
        </div>
      </div>

      {children}
    </section>
  );
}

function ProductFormSkeleton() {
  return (
    <div className="min-h-screen space-y-6 bg-(--nc-page-bg) p-4 text-(--nc-text-primary) sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-3">
          <SkeletonBlock className="h-3 w-28" />
          <SkeletonBlock className="h-8 w-52" />
          <SkeletonBlock className="h-4 w-64 max-w-full" />
        </div>

        <SkeletonBlock className="h-10 w-32 rounded-xl" />
      </div>

      {/* Main form and sidebar */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Main form */}
        <div className="min-w-0 space-y-6">
          {/* Basic Information */}
          <SkeletonSection titleWidth="w-36">
            <div className="space-y-5">
              <SkeletonField />

              <SkeletonField />

              <div className="space-y-2">
                <SkeletonBlock className="h-3.5 w-28" />
                <SkeletonBlock className="h-32 w-full rounded-xl" />
              </div>
            </div>
          </SkeletonSection>

          {/* Product Organization */}
          <SkeletonSection titleWidth="w-40">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <SkeletonField />
              <SkeletonField />
              <SkeletonField />
              <SkeletonField />

              <div className="space-y-2 sm:col-span-2">
                <SkeletonBlock className="h-3.5 w-16" />
                <SkeletonBlock className="h-11 w-full rounded-xl" />
                <SkeletonBlock className="h-3 w-36" />
              </div>
            </div>
          </SkeletonSection>

          {/* Pricing and Inventory */}
          <SkeletonSection titleWidth="w-44">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <SkeletonField />
              <SkeletonField />
              <SkeletonField />
            </div>
          </SkeletonSection>

          {/* Product Images */}
          <SkeletonSection titleWidth="w-32">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-(--nc-border-color) p-2"
                >
                  <SkeletonBlock className="aspect-square w-full rounded-lg" />
                  <SkeletonBlock className="mt-3 h-3 w-3/4" />
                </div>
              ))}
            </div>

            <SkeletonBlock className="mt-5 h-32 w-full rounded-xl" />
          </SkeletonSection>

          {/* Form actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <SkeletonBlock className="h-12 w-full rounded-xl sm:w-32" />
            <SkeletonBlock className="h-12 w-full rounded-xl sm:w-40" />
          </div>
        </div>

        {/* Right sidebar */}
        <aside className="space-y-6 xl:sticky xl:top-24">
          {/* Product settings */}
          <SkeletonSection titleWidth="w-36">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-2">
                  <SkeletonBlock className="h-3.5 w-28" />
                  <SkeletonBlock className="h-3 w-36" />
                </div>
                <SkeletonBlock className="h-6 w-11 rounded-full" />
              </div>

              <div className="border-t border-(--nc-border-color)" />

              <div className="flex items-center justify-between gap-3">
                <div className="space-y-2">
                  <SkeletonBlock className="h-3.5 w-32" />
                  <SkeletonBlock className="h-3 w-36" />
                </div>
                <SkeletonBlock className="h-6 w-11 rounded-full" />
              </div>
            </div>
          </SkeletonSection>

          {/* Product preview */}
          <SkeletonSection titleWidth="w-32">
            <SkeletonBlock className="aspect-square w-full rounded-xl" />

            <div className="mt-5 space-y-3">
              <SkeletonBlock className="h-3 w-24" />
              <SkeletonBlock className="h-5 w-4/5" />
              <SkeletonBlock className="h-3 w-full" />
              <SkeletonBlock className="h-3 w-2/3" />
              <SkeletonBlock className="mt-5 h-7 w-24" />
            </div>
          </SkeletonSection>

          {/* Helpful information */}
          <div className="rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="mt-4 h-3 w-full" />
            <SkeletonBlock className="mt-2 h-3 w-4/5" />
            <SkeletonBlock className="mt-2 h-3 w-3/4" />
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ProductFormSkeleton;
