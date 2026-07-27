"use client";

import Image from "next/image";
import Link from "next/link";

import { urlFor } from "@/sanity/lib/image";

import type { Product } from "@/lib/types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const image = product.images?.[0];

  return (
    <Link
      href={`/products/product/${product.slug.current}`}
      className="group overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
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
        <h3 className="line-clamp-1 text-lg font-semibold">{product.name}</h3>

        {product.shortDescription && (
          <p className="line-clamp-2 text-sm text-gray-500">
            {product.shortDescription}
          </p>
        )}

        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-pink-600">
            GH₵ {product.price.toFixed(2)}
          </span>

          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              GH₵ {product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>

        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
            (product.stock ?? 0) > 0
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {(product.stock ?? 0) > 0 ? "In Stock" : "Out of Stock"}
        </span>
      </div>
    </Link>
  );
}
