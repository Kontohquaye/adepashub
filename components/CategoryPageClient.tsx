"use client";

import Image from "next/image";
import Link from "next/link";

import { ChevronLeft, Package2 } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";

import type { Category } from "@/lib/types/category";
import type { Product } from "@/lib/types/product";

interface Props {
  category: Category & {
    products: Product[];
  };
}

export default function CategoryPageClient({ category }: Props) {
  const products = category.products ?? [];
  return (
    <div>
      {/* HERO */}
      <section className="relative h-105 overflow-hidden">
        {category.image && (
          <Image
            src={urlFor(category.image).width(1800).height(900).url()}
            alt={category.image.alt ?? category.name}
            fill
            priority
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6">
          <Link
            href="/"
            className="mb-6 flex items-center gap-2 text-white/80 transition hover:text-white"
          >
            <ChevronLeft size={18} />
            Back
          </Link>

          <h1 className="max-w-3xl text-5xl font-bold text-white">
            {category.name}
          </h1>

          {category.description && (
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              {category.description}
            </p>
          )}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-pink-500">
              Collection
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {category.name} Products
            </h2>

            <p className="mt-2 text-gray-500">
              {products.length} product{products.length !== 1 && "s"} available
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed py-28">
            <div className="rounded-full bg-pink-100 p-6">
              <Package2 className="h-12 w-12 text-pink-600" />
            </div>

            <h2 className="mt-8 text-3xl font-bold">No Products Yet</h2>

            <p className="mt-4 max-w-lg text-center text-gray-500">
              We're currently adding products to the{" "}
              <span className="font-semibold">{category.name}</span> category.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const image = product.images?.[0];

              return (
                <Link
                  key={product._id}
                  href={`/products/product/${product.slug.current}`}
                  className="group overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    {image && (
                      <Image
                        src={urlFor(image).width(700).height(700).url()}
                        alt={image.alt ?? product.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="space-y-2 p-5">
                    <h3 className="line-clamp-1 text-lg font-semibold">
                      {product.name}
                    </h3>

                    {product.shortDescription && (
                      <p className="line-clamp-2 text-sm text-gray-500">
                        {product.shortDescription}
                      </p>
                    )}

                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-pink-600">
                        GH₵ {product.price.toFixed(2)}
                      </span>

                      {product.compareAtPrice &&
                        product.compareAtPrice > product.price && (
                          <span className="text-sm text-gray-400 line-through">
                            GH₵ {product.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                    </div>

                    <div className="pt-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          (product.stock ?? 0) > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {(product.stock ?? 0) > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
