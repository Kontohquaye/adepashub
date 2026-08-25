"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useCartStore } from "@/app/store/cartStore";
import { useCheckoutStore } from "@/app/store/checkoutStore";
import { createOrder } from "@/app/actions/orders";

import ShippingDetails from "./ShippingDetails";
import OrderItems from "./OrderItems";
import OrderSummary from "./OrderSummary";
import PaymentMethods from "./PaymentMethods";

export default function ReviewPageClient() {
  const router = useRouter();

  // Cart
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  // Checkout
  const shipping = useCheckoutStore((state) => state.shipping);

  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [error, setError] = useState("");

  // Prevent users from accessing /review directly
  if (!shipping.firstName) {
    router.replace("/checkout");
    return null;
  }

  // Calculate subtotal
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  async function handleCreateOrder() {
    try {
      setIsCreatingOrder(true);
      setError("");

      const order = await createOrder({
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),

        shipping,

        subtotal,
      });

      clearCart();

      router.push(`/orders?created=${order.orderNumber}`);
    } catch (error) {
      console.error("Order creation failed:", error);

      setError(
        "We couldn't create your order. Please check your details and try again.",
      );

      setIsCreatingOrder(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div>
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Review
        </span>

        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          Review Your Order
        </h1>

        <p className="mt-2 text-gray-500">
          Verify your order before placing it.
        </p>
      </div>

      {/* Content */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
        {/* Left */}
        <div className="space-y-8">
          <ShippingDetails shipping={shipping} />

          <OrderItems items={items} />

          <PaymentMethods />
        </div>

        {/* Right */}
        <OrderSummary items={items} subtotal={subtotal}>
          <div className="space-y-3">
            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Place Order */}
            <button
              type="button"
              onClick={handleCreateOrder}
              disabled={isCreatingOrder || items.length === 0}
              className="w-full rounded-xl bg-pink-500 px-5 py-4 font-semibold text-white transition hover:bg-pink-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCreatingOrder ? "Creating Order..." : "Place Order"}
            </button>
          </div>
        </OrderSummary>
      </div>
    </main>
  );
}
