"use client";

import { useCartStore } from "@/app/store/cartStore";

import CheckoutForm from "./CheckoutForm";
import CheckoutSummary from "./CheckoutSummary";

export default function CheckoutClient() {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
        Checkout
      </span>

      <h1 className="mt-3 text-4xl font-bold">Complete Your Order</h1>

      <p className="mt-2 text-gray-500">
        Enter your delivery details to continue.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <CheckoutForm />

        <CheckoutSummary items={items} subtotal={subtotal} />
      </div>
    </main>
  );
}
