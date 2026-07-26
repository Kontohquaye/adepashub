"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import StoreHeader from "@/components/StoreHeader";
import { urlFor } from "@/sanity/lib/image";
import { useCartStore } from "../store/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeItem);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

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

        {items.length === 0 ? (
          <div className="mt-16 flex flex-col items-center rounded-3xl border border-dashed py-24">
            <div className="rounded-full bg-pink-100 p-5">
              <ShoppingBag className="h-12 w-12 text-pink-600" />
            </div>

            <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>

            <p className="mt-3 max-w-md text-center text-gray-500">
              Looks like you haven't added any products yet.
            </p>

            <Link
              href="/"
              className="mt-8 rounded-xl bg-pink-500 px-6 py-3 font-semibold text-white transition hover:bg-pink-600"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="relative h-32 w-full overflow-hidden rounded-xl sm:w-36">
                    <Image
                      src={urlFor(item.image).width(500).height(500).url()}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 justify-between gap-4">
                    <div>
                      <h2 className="font-semibold text-slate-900">
                        {item.name}
                      </h2>

                      <p className="mt-2 font-bold text-pink-500">
                        GH₵ {item.price.toFixed(2)}
                      </p>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mt-4 text-xs font-medium text-slate-400 transition hover:text-pink-500"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex h-fit items-center rounded-xl border border-gray-200">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-4 py-2 text-lg"
                      >
                        −
                      </button>

                      <span className="min-w-10 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="px-4 py-2 text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>GH₵ {subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>GH₵ {subtotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block rounded-xl bg-black px-5 py-4 text-center font-semibold text-white transition hover:bg-gray-950"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}
