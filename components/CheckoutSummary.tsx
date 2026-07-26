"use client";

import Link from "next/link";

import type { CartItem } from "@/lib/types/cart";

interface Props {
  items: CartItem[];
  subtotal: number;
}

export default function CheckoutSummary({ items, subtotal }: Props) {
  return (
    <aside className="sticky top-24 h-fit rounded-3xl border bg-white p-8">
      <h2 className="text-2xl font-bold">Order Summary</h2>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between">
            <div>
              <p>{item.name}</p>

              <p className="text-sm text-gray-500">Qty {item.quantity}</p>
            </div>

            <p className="font-semibold">
              GH₵ {(item.quantity * item.price).toFixed(2)}
            </p>
          </div>
        ))}

        <div className="border-t pt-5">
          <div className="flex justify-between">
            <span>Subtotal</span>

            <span>GH₵ {subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between">
            <span>Shipping</span>

            <span>Free</span>
          </div>

          <div className="mt-6 flex justify-between text-2xl font-bold">
            <span>Total</span>

            <span>GH₵ {subtotal.toFixed(2)}</span>
          </div>
        </div>

        {/* <Link
          href="/review"
          className="mt-8 block rounded-xl bg-black py-4 text-center font-semibold text-white transition hover:bg-neutral-800"
        >
          Continue
        </Link> */}
      </div>
    </aside>
  );
}
