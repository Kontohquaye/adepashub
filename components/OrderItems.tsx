"use client";

import Image from "next/image";

import { urlFor } from "@/sanity/lib/image";

import type { CartItem } from "@/lib/types/cart";

interface Props {
  items: CartItem[];
}

export default function OrderItems({ items }: Props) {
  return (
    <section className="rounded-3xl border p-8">
      <h2 className="text-2xl font-bold">Products</h2>

      <div className="mt-6 space-y-5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-5">
            <div className="relative h-20 w-20 overflow-hidden rounded-xl">
              <Image
                fill
                src={urlFor(item.image).width(300).url()}
                alt={item.name}
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>

              <p className="text-sm text-gray-500">Qty {item.quantity}</p>
            </div>

            <p className="font-semibold">
              GH₵ {(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
