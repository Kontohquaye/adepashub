"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";

import type { Category } from "@/lib/types/category";

interface Props {
  categories: Category[];
}

export default function ShopByCategoryClient({ categories }: Props) {
  // console.log(categories);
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
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category.slug.current}`}
            className="group overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-square">
              {category.image && (
                <Image
                  src={urlFor(category.image).width(600).height(600).url()}
                  alt={category.image.alt ?? category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
            </div>

            <div className="flex items-center justify-between p-5">
              <div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>

                {category.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                    {category.description}
                  </p>
                )}
              </div>

              <ArrowRight className="h-5 w-5 text-gray-400 transition group-hover:translate-x-1 group-hover:text-pink-600" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
