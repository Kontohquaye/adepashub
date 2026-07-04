import { Flame } from "lucide-react";

export default function TrendingProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex items-center gap-3">
        <Flame className="text-orange-500" />
        <div>
          <h2 className="text-3xl font-bold">Trending Now</h2>
          <p className="text-gray-600">
            Get your hands on one of these products.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {["Adepa 1", "Adepa 2", "Adepa 3", "Adepa 4"].map((item) => (
          <div
            key={item}
            className="rounded-3xl border p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
          >
            🔥 Trending Product {item}
          </div>
        ))}
      </div>
    </section>
  );
}
