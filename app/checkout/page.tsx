"use client";

import StoreHeader from "@/components/StoreHeader";

const inputStyle =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100";

export default function CheckoutPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <>
      <StoreHeader />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Checkout
        </span>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Complete Your Order
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Enter your details to complete your purchase.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]"
        >
          <div className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Shipping Information
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <input
                  className={inputStyle}
                  placeholder="First name"
                  required
                />
                <input
                  className={inputStyle}
                  placeholder="Last name"
                  required
                />
                <input
                  className={`${inputStyle} sm:col-span-2`}
                  type="email"
                  placeholder="Email address"
                  required
                />
                <input
                  className={`${inputStyle} sm:col-span-2`}
                  placeholder="Street address"
                  required
                />
                <input className={inputStyle} placeholder="City" required />
                <input
                  className={inputStyle}
                  placeholder="Postal code"
                  required
                />
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">Payment</h2>

              <div className="mt-6 space-y-4">
                <input
                  className={inputStyle}
                  placeholder="Cardholder name"
                  required
                />

                <input
                  className={inputStyle}
                  placeholder="Card number"
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    className={inputStyle}
                    placeholder="MM / YY"
                    required
                  />
                  <input className={inputStyle} placeholder="CVV" required />
                </div>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Luxury Wig × 1</span>
                <span className="font-semibold">$120</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Women's Handbag × 1</span>
                <span className="font-semibold">$65</span>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-pink-500">$185</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-pink-500 px-5 py-4 text-sm font-semibold text-white transition hover:bg-pink-600"
            >
              Place Order
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
              Your payment information is securely processed.
            </p>
          </aside>
        </form>
      </main>
    </>
  );
}
