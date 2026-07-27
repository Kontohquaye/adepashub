"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Clock3, Flame, ShoppingBag, Zap } from "lucide-react";

import AddToCartBtn from "../AddToCart";

import { urlFor } from "@/sanity/lib/image";

import type { Product } from "@/lib/types/product";
import { FlashCountdown } from "../Helper";

interface FlashSaleClientProps {
  products: Product[];
}

export default function FlashSaleClient({ products }: FlashSaleClientProps) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
            <Zap className="h-4 w-4 fill-current" />
            Flash Sale
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Deals won&apos;t wait
          </h2>

          <p className="mt-2 max-w-xl text-gray-600">
            Limited-time prices on products you&apos;ll love. Grab them before
            the clock runs out.
          </p>
        </div>

        <Link
          href="/products"
          className="hidden items-center gap-2 text-sm font-semibold text-red-600 sm:flex"
        >
          View all deals
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const image = product.images?.[0];

          const imageUrl = image
            ? urlFor(image).width(800).height(800).url()
            : null;

          const href = `/products/product/${product.slug.current}`;

          const discount =
            product.compareAtPrice && product.compareAtPrice > product.price
              ? Math.round(
                  ((product.compareAtPrice - product.price) /
                    product.compareAtPrice) *
                    100,
                )
              : null;

          return (
            <article
              key={product._id}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link href={href}>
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

                  {discount && (
                    <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow">
                      -{discount}%
                    </span>
                  )}

                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur">
                    <Flame className="h-4 w-4 text-red-500" />
                  </span>
                </div>
              </Link>

              <div className="space-y-4 p-5">
                <FlashCountdown endDate={product.flashSaleEndsAt} />

                <div>
                  <Link href={href}>
                    <h3 className="text-lg font-semibold text-gray-900 transition hover:text-red-600">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-3">
                    <p className="text-xl font-bold text-red-600">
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
