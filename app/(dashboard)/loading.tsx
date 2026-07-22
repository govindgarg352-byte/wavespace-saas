export default function DashboardLoading() {
  return (
    <div className="flex flex-col flex-1 w-full h-full p-8 animate-in fade-in duration-500">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-stone-200 rounded-lg animate-pulse" />
          <div className="h-4 w-64 bg-stone-100 rounded-md animate-pulse" />
        </div>
        <div className="h-10 w-32 bg-stone-200 rounded-lg animate-pulse" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 bg-white border border-stone-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="h-4 w-24 bg-stone-100 rounded animate-pulse" />
              <div className="h-8 w-8 bg-stone-100 rounded-full animate-pulse" />
            </div>
            <div className="h-8 w-32 bg-stone-200 rounded-lg mb-2 animate-pulse" />
            <div className="h-3 w-40 bg-stone-100 rounded animate-pulse" />
          </div>
        ))}
      </div>

      {/* Main Content Area Skeleton */}
      <div className="flex-1 bg-white border border-stone-200 rounded-2xl shadow-sm p-8">
        <div className="h-6 w-48 bg-stone-200 rounded-lg mb-6 animate-pulse" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-12 w-12 bg-stone-100 rounded-xl animate-pulse shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-1/3 bg-stone-200 rounded animate-pulse" />
                <div className="h-3 w-1/4 bg-stone-100 rounded animate-pulse" />
              </div>
              <div className="h-8 w-24 bg-stone-100 rounded-lg animate-pulse shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
