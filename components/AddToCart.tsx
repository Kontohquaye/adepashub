"use client";

import { ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/app/store/cartStore";

import type { Product } from "@/lib/types/product";

interface Props {
  product: Product;
}

export default function AddToCartBtn({ product }: Props) {
  const addItem = useCartStore((state) => state.addItem);

  const outOfStock = (product.stock ?? 0) <= 0;

  return (
    <Button
      disabled={outOfStock}
      className="h-12 w-full disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
      onClick={() =>
        addItem({
          id: product._id,
          slug: product.slug.current,
          name: product.name,
          image: product.images?.[0]!,
          price: product.price,
          quantity: 1,
        })
      }
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      {outOfStock ? "Out of Stock" : "Add to Cart"}
    </Button>
  );
}
