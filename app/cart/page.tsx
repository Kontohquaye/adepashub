"use client";

import { useState } from "react";
import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";

const initialItems = [
  {
    id: 1,
    name: "Luxury Wig",
    price: 120,
    image: "https://picsum.photos/seed/wig/500/500",
    quantity: 1,
  },
  {
    id: 2,
    name: "Women's Handbag",
    price: 65,
    image: "https://picsum.photos/seed/handbag/500/500",
    quantity: 1,
  },
];

export default function CartPage() {
  const [items, setItems] = useState(initialItems);

  const updateQuantity = (id: number, amount: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <>
      <StoreHeader />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Your Cart
        </span>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Shopping Cart
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review your products before checkout.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-32 w-full rounded-xl object-cover sm:w-36"
                />

                <div className="flex flex-1 justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      {item.name}
                    </h2>

                    <p className="mt-2 font-bold text-pink-500">
                      ${item.price}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="mt-4 text-xs font-medium text-slate-400 hover:text-pink-500"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex h-fit items-center rounded-xl border border-gray-200">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-4 py-2"
                    >
                      −
                    </button>

                    <span className="min-w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-4 py-2"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-500">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-lg font-bold text-slate-900">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 block rounded-xl bg-pink-500 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-pink-600"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
}
