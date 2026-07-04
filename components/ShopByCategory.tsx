import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";

export default function ShopByCategory() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-pink-500">
          Browse
        </p>

        <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Shop by Category
        </h2>

        <p className="mt-3 max-w-2xl text-gray-600">
          Find exactly what you're looking for by exploring our carefully
          curated categories.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.name}
              href={category.href}
              className="group rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg"
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${category.color}`}
              >
                <Icon className="h-7 w-7" />
              </div>

              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{category.name}</h3>

                <ArrowRight className="h-5 w-5 text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-pink-500" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
