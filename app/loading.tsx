export default function Loading() {
  return (
    <main className="min-h-screen bg-[#09090B] p-6">
      <div className="grid gap-4 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-40 animate-pulse rounded-3xl bg-zinc-900"
          />
        ))}
      </div>
    </main>
  );
}