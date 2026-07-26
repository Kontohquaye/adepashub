export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="animate-pulse space-y-8">
        <div className="h-8 w-56 rounded bg-gray-200" />

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="h-[650px] rounded-3xl bg-gray-100" />
          <div className="h-[450px] rounded-3xl bg-gray-100" />
        </div>
      </div>
    </main>
  );
}
