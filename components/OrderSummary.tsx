"use client";

import { ReactNode } from "react";

import type { CartItem } from "@/lib/types/cart";

interface Props {
  items: CartItem[];
  subtotal: number;
  children: ReactNode;
}

export default function OrderSummary({ items, subtotal, children }: Props) {
  return (
    <aside className="sticky top-24 h-fit rounded-3xl border p-8">
      <h2 className="text-2xl font-bold">Order Summary</h2>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between">
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>GH₵ {(item.price * item.quantity).toFixed(2)}</span>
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
      </div>

      <div className="mt-8">{children}</div>
    </aside>
  );
}
