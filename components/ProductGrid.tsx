"use client";

import ProductCard from "./ProductCard";

import type { Product } from "@/lib/types/product";

interface Props {
  products: Product[];
}

export default function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed py-20 text-center">
        <h2 className="text-2xl font-bold">No Products Available</h2>

        <p className="mt-2 text-gray-500">Check back soon for new arrivals.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
