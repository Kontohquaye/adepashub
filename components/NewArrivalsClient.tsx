"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageOpen, Sparkles } from "lucide-react";

import AddToCartBtn from "./AddToCart";

import { urlFor } from "@/sanity/lib/image";

import type { Product } from "@/lib/types/product";

interface NewArrivalsClientProps {
  products: Product[];
}

export default function NewArrivalsClient({
  products,
}: NewArrivalsClientProps) {
  if (!products.length) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-gray-50 px-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-100">
            <PackageOpen className="h-7 w-7 text-pink-600" />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-gray-900">
            New goodies are on the way
          </h2>

          <p className="mt-2 max-w-md text-gray-500">
            Fresh products will appear here as soon as they arrive. Check back
            soon.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
          >
            Explore products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-600">
            <Sparkles className="h-4 w-4" />
            Just dropped
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            New Arrivals
          </h2>

          <p className="mt-2 max-w-xl text-gray-600">
            Fresh finds, new styles, and the latest additions to Adepa&apos;s
            Hub.
          </p>
        </div>

        <Link
          href="/products"
          className="hidden items-center gap-2 text-sm font-semibold text-pink-600 sm:flex"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const image = product.images?.[0];

          const imageUrl = image
            ? urlFor(image).width(700).height(850).url()
            : null;

          const href = `/products/product/${product.slug.current}`;

          return (
            <article key={product._id} className="group">
              <Link href={href}>
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-gray-100">
                  {imageUrl && (
                    <Image
                      src={imageUrl}
                      alt={image?.alt ?? product.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-900 shadow-sm backdrop-blur">
                    New
                  </span>
                </div>
              </Link>

              <div className="space-y-3 pt-4">
                <div>
                  <Link href={href}>
                    <h3 className="font-semibold text-gray-900 transition hover:text-pink-600">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-bold text-pink-600">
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
    </section>
  );
}
