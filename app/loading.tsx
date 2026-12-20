export default function Loading() {
  return (
    <div className="flex flex-col gap-gutter-lg" role="status" aria-label="Carregando">
      <div className="h-9 w-64 animate-pulse rounded-md bg-surface-container" />
      <div className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-lg md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex flex-col gap-gutter-sm">
            <div className="aspect-[3/4] animate-pulse rounded-lg bg-surface-container" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-surface-container" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-surface-container" />
          </div>
        ))}
      </div>
    </div>
  )
}
