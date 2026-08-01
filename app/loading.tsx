export default function Loading() {
  return (
    <div className="container-bela py-24">
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-48 rounded-full bg-[var(--color-blanched)]" />
        <div className="h-16 w-3/4 rounded-2xl bg-[var(--color-blanched)]" />
        <div className="h-8 w-2/3 rounded-full bg-[var(--color-blanched)]" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[16/10] w-full rounded-2xl bg-[var(--color-blanched)]" />
              <div className="h-4 w-24 rounded-full bg-[var(--color-blanched)]" />
              <div className="h-6 w-full rounded-full bg-[var(--color-blanched)]" />
              <div className="h-4 w-2/3 rounded-full bg-[var(--color-blanched)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
