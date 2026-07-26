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
  console.log(product);

  return (
    <Button
      className="w-full  h-12  "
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
      Add to Cart
    </Button>
  );
}
