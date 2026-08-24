"use client";

import { useRouter } from "next/navigation";

import { useCartStore } from "@/app/store/cartStore";
import { useCheckoutStore } from "@/app/store/checkoutStore";

import ShippingDetails from "./ShippingDetails";
import OrderItems from "./OrderItems";
import OrderSummary from "./OrderSummary";
import PaymentMethods from "./PaymentMethods";
import PaymentButton from "./PaymentButton";
// import Navbar from "./Navbar";

export default function ReviewPageClient() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const shipping = useCheckoutStore((state) => state.shipping);

  // Prevent visiting /review directly
  if (!shipping.firstName) {
    router.replace("/checkout");
    return null;
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div>
      {/* <Navbar /> */}

      <main className="mx-auto max-w-7xl px-6 py-12">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Review
        </span>

        <h1 className="mt-3 text-4xl font-bold">Review Your Order</h1>

        <p className="mt-2 text-gray-500">
          Verify your order before continuing to payment.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div className="space-y-8">
            <ShippingDetails shipping={shipping} />

            <OrderItems items={items} />

            <PaymentMethods />
          </div>

          <OrderSummary items={items} subtotal={subtotal}>
            <PaymentButton />
          </OrderSummary>
        </div>
      </main>
    </div>
  );
}
