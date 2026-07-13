// app/products/[id]/page.tsx
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import AddToCartBtn from "@/components/AddToCart";
import { CarouselOrientation } from "@/components/Carousel";

const products = [
  {
    id: 1,
    name: "Luxury Wig",
    price: "$120",
    images: ["/bag.jpg", "/ear.jpg", "/car.jpg", "/bag.jpg"],
    description:
      "Premium quality luxury wig styled to perfection with a natural-looking hairline.",
  },
  {
    id: 2,
    name: "Women's Handbag",
    price: "$65",
    images: ["/bag.jpg", "/ear.jpg", "/car.jpg", "/bag.jpg"],
    description:
      "Elegant and spacious handbag designed for the modern woman. Perfect for work, travel, and casual outings.",
  },
  {
    id: 3,
    name: "Fashion Sneakers",
    price: "$95",
    images: [
      "/bag.jpg",
      "/ear.jpg",
      "/car.jpg",
      "/bag.jpg",
      "/bag.jpg",
      "/ear.jpg",
      "/car.jpg",
      "/bag.jpg",
    ],
    description:
      "Comfortable and ultra-stylish sneakers built for long walks and daily fashion statements.",
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const unwrappedParams = React.use(params);
  const id = unwrappedParams.id;

  const product = products.find((p) => p.id === parseInt(id, 10));

  if (!product) {
    notFound();
  }

  const [activeImage, setActiveImage] = React.useState(product.images[0]);

  React.useEffect(() => {
    setActiveImage(product.images[0]);
  }, [id, product.images]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-pink-600 transition-colors mb-8"
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN: Media Gallery Area */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 h-125">
          {/* Vertical Thumbnail Carousel Area - CHANGED w-24 to w-36 */}
          <div className="w-full sm:w-36 shrink-0 relative flex items-center justify-center sm:mt-0 mt-8">
            <CarouselOrientation
              align="start"
              product={product}
              activeImage={activeImage}
              onSelectImage={setActiveImage}
            />
          </div>

          {/* Large Main Feature Display Image Container */}
          <div className="relative flex-1 w-full h-full overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 shadow-sm mb-3 sm:mb-0">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              className="object-cover transition-all duration-300"
              sizes="(max-w-lg) 100vw, 600px"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Product Details Area */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div>
            <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-600">
              In Stock
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-2xl font-bold text-pink-600">
              {product.price}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-900">Description</h3>
            <p className="mt-2 text-base text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-4 max-w-md">
            <AddToCartBtn />
          </div>
        </div>
      </div>
    </section>
  );
}
