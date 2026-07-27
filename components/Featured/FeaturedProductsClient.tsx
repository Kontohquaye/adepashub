"use client";

import Image from "next/image";
import Link from "next/link";

import AddToCartBtn from "../AddToCart";

import { urlFor } from "@/sanity/lib/image";

import type { Product } from "@/lib/types/product";

interface FeaturedProductsClientProps {
  products: Product[];
}

export default function FeaturedProductsClient({
  products,
}: FeaturedProductsClientProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-600">
          Featured
        </span>

        <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
          Featured Products
        </h2>

        <p className="mt-2 text-gray-600">
          Explore some of our most loved products across every category.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const image = product.images?.[0];

          const imageUrl = image
            ? urlFor(image).width(700).height(700).url()
            : null;

          const href = `/products/product/${product.slug.current}`;

          return (
            <article
              key={product._id}
              className="group overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden">
                <Link
                  href={href}
                  className="absolute inset-0 z-10"
                  aria-label={`View ${product.name}`}
                >
                  {imageUrl && (
                    <Image
                      src={imageUrl}
                      alt={image!.alt ?? product.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  )}
                </Link>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <Link href={href}>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-1 flex items-center gap-3">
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
    </section>
  );
}
