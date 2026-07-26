"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";

import AddToCartBtn from "./AddToCart";

import { urlFor } from "@/sanity/lib/image";

import type { Product } from "@/lib/types/product";

interface TrendingProductsClientProps {
  products: Product[];
}

export default function TrendingProductsClient({
  products,
}: TrendingProductsClientProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-600">
            <Flame className="h-4 w-4" />
            Trending
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Trending right now
          </h2>

          <p className="mt-2 max-w-xl text-gray-600">
            Discover what everyone is loving right now.
          </p>
        </div>

        <Link
          href="/products"
          className="hidden items-center gap-2 text-sm font-semibold text-pink-600 transition hover:text-pink-700 sm:flex"
        >
          View all
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => {
          const image = product.images?.[0];

          const imageUrl = image
            ? urlFor(image).width(800).height(800).url()
            : null;

          const href = `/products/product/${product.slug.current}`;

          return (
            <article
              key={product._id}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={image?.alt ?? product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}

                <Link
                  href={href}
                  aria-label={`View ${product.name}`}
                  className="absolute inset-0 z-10"
                />

                <div className="absolute left-4 top-4 z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur">
                  #{index + 1} Trending
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <Link href={href}>
                    <h3 className="text-lg font-semibold text-gray-900 transition hover:text-pink-600">
                      {product.name}
                    </h3>
                  </Link>

                  {product.shortDescription && (
                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                      {product.shortDescription}
                    </p>
                  )}

                  <div className="mt-3 flex items-center gap-3">
                    <p className="text-xl font-bold text-pink-600">
                      GH₵ {product.price.toFixed(2)}
                    </p>

                    {product.compareAtPrice &&
                      product.compareAtPrice > product.price && (
                        <p className="text-sm text-gray-400 line-through">
                          GH₵ {product.compareAtPrice.toFixed(2)}
                        </p>
                      )}
                  </div>
                </div>

                <AddToCartBtn product={product} />
              </div>
            </article>
          );
        })}
      </div>

      <Link
        href="/products"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-pink-600 sm:hidden"
      >
        View all products
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
