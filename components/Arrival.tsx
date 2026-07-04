import { Sparkles } from "lucide-react";

export default function NewArrivals() {
  return (
    <section className="bg-pink-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center gap-3">
          <Sparkles className="text-pink-500" />
          <div>
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <p className="text-gray-600">New products added every week.</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              ✨ New Product {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
