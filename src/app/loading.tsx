export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-bg pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-16">
        {/* Header skeleton */}
        <div className="text-center mb-16">
          <div className="h-3 w-24 skeleton rounded-full mx-auto mb-4" />
          <div className="h-10 w-64 skeleton rounded-xl mx-auto mb-4" />
          <div className="h-4 w-96 skeleton rounded-lg mx-auto" />
        </div>

        {/* Cards skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden glass-card">
              <div className="h-52 skeleton" />
              <div className="p-5 space-y-3">
                <div className="flex justify-between">
                  <div className="h-5 w-32 skeleton rounded-lg" />
                  <div className="h-5 w-16 skeleton rounded-lg" />
                </div>
                <div className="h-3 w-full skeleton rounded" />
                <div className="h-3 w-4/5 skeleton rounded" />
                <div className="flex gap-2 mt-2">
                  <div className="h-6 w-16 skeleton rounded-full" />
                  <div className="h-6 w-20 skeleton rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
