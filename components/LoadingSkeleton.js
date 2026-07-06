export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-8 p-4 sm:p-6">
      <div className="space-y-3">
        <div className="h-8 w-2/5 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700"></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-3 h-5 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="mb-2 h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="mb-2 h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700"></div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700"></div>
              <div className="space-y-2">
                <div className="h-5 w-40 rounded bg-gray-200 dark:bg-gray-700"></div>
                <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700"></div>
              </div>
            </div>
            <div className="space-y-2 pl-13">
              <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
              <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700"></div>
              <div className="h-4 w-3/5 rounded bg-gray-200 dark:bg-gray-700"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 h-6 w-1/3 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-64 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
      </div>
    </div>
  );
}
