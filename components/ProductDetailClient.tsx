"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import AddToCartBtn from "@/components/AddToCart";
import { CarouselOrientation } from "@/components/Carousel";

import { urlFor } from "@/sanity/lib/image";

import type { Product, SanityImage } from "@/lib/types/product";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = React.useState<SanityImage | undefined>(
    product.images?.[0],
  );

  const variantStock =
    product.variants?.reduce(
      (total, variant) => total + (variant.stock ?? 0),
      0,
    ) ?? 0;

  const stock = product.variants?.length ? variantStock : (product.stock ?? 0);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-pink-600"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN */}

        <div className="flex h-125 flex-col-reverse gap-4 sm:flex-row lg:col-span-7">
          <div className="relative mt-8 flex w-full shrink-0 items-center justify-center sm:mt-0 sm:w-36">
            <CarouselOrientation
              align="start"
              product={product}
              activeImage={activeImage}
              onSelectImage={setActiveImage}
            />
          </div>

          <div className="relative mb-3 h-full w-full flex-1 overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 shadow-sm sm:mb-0">
            {activeImage && (
              <Image
                src={urlFor(activeImage).width(1200).url()}
                alt={activeImage.alt ?? product.name}
                fill
                priority
                className="object-cover transition-all duration-300"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            )}
          </div>
        </div>

        {/* RIGHT COLUMN */}

        <div className="flex flex-col justify-center space-y-6 lg:col-span-5">
          <div>
            <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-600">
              {stock > 0 ? "In Stock" : "Out of Stock"}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-2 flex items-center gap-3">
              <p className="text-2xl font-bold text-pink-600">
                GH₵ {product.price.toFixed(2)}
              </p>

              {product.compareAtPrice &&
                product.compareAtPrice > product.price && (
                  <p className="text-lg text-gray-400 line-through">
                    GH₵ {product.compareAtPrice.toFixed(2)}
                  </p>
                )}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-900">Description</h3>

            <p className="mt-2 text-base leading-relaxed text-gray-600">
              {product.shortDescription}
            </p>
          </div>

          <div className="max-w-md pt-4">
            <AddToCartBtn product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
