"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Images } from "lucide-react";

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
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      {/* Back */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-pink-600 sm:mb-8"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          {/* Desktop image layout */}
          <div className="hidden gap-5 sm:grid sm:grid-cols-[120px_minmax(0,1fr)] lg:grid">
            {/* Desktop thumbnails */}
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2">
                <Images className="h-4 w-4 text-pink-500" />

                <span className="text-sm font-semibold text-gray-900">
                  Photos
                </span>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
                <CarouselOrientation
                  align="start"
                  product={product}
                  activeImage={activeImage}
                  onSelectImage={setActiveImage}
                />
              </div>
            </div>

            {/* Main desktop image */}
            <div className="relative h-[520px] overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 shadow-sm">
              {activeImage && (
                <Image
                  src={urlFor(activeImage).width(1200).height(1200).url()}
                  alt={activeImage.alt ?? product.name}
                  fill
                  priority
                  className="object-cover transition-all duration-300"
                  sizes="(max-width: 1280px) 55vw, 700px"
                />
              )}
            </div>
          </div>

          <div className="sm:hidden">
            {/* Main image */}
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 shadow-sm">
              {activeImage && (
                <Image
                  src={urlFor(activeImage).width(1000).height(1000).url()}
                  alt={activeImage.alt ?? product.name}
                  fill
                  priority
                  className="object-cover transition-all duration-300"
                  sizes="100vw"
                />
              )}
            </div>

            {/* Mobile carousel */}
            <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Images className="h-4 w-4 text-pink-500" />

                  <span className="text-sm font-semibold text-gray-900">
                    More photos
                  </span>
                </div>

                <span className="text-xs font-medium text-gray-400">
                  Swipe for more ↓+
                </span>
              </div>

              <CarouselOrientation
                align="start"
                product={product}
                activeImage={activeImage}
                onSelectImage={setActiveImage}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-6 lg:col-span-5">
          {/* Product heading */}
          <div>
            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                stock > 0
                  ? "bg-pink-100 text-pink-600"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {stock > 0 ? "In Stock" : "Out of Stock"}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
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

          {/* Description */}
          <div className="border-t border-gray-200 pt-5">
            <h3 className="text-sm font-semibold text-gray-900">Description</h3>

            <p className="mt-2 text-base leading-relaxed text-gray-600">
              {product.shortDescription}
            </p>
          </div>

          {/* Add to cart */}
          <div className="max-w-md pt-2">
            <AddToCartBtn product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
