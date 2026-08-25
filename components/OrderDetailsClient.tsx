"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, CreditCard, MapPin, Package } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";

interface OrderItem {
  id: string;
  name: string;
  image?: any;
  price: number;
  quantity: number;
}

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  country: string;
}

interface Order {
  _id: string;
  orderNumber: string;
  createdAt: string;
  status?: string;
  paymentStatus?: string;
  subtotal: number;
  total: number;
  items: OrderItem[];
  shipping: ShippingInfo;
  user?: {
    _id: string;
    name?: string;
    email?: string;
  };
}

interface OrderDetailsClientProps {
  order: Order;
}

export default function OrderDetailsClient({ order }: OrderDetailsClientProps) {
  const isPaid = order.paymentStatus === "paid";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Back */}
      <Link
        href="/orders"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-pink-500"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Orders
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Package className="h-4 w-4" />
            Order Details
          </div>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            #{order.orderNumber}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Placed{" "}
            {new Date(order.createdAt).toLocaleDateString("en-GH", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <OrderStatus status={order.status} />
      </div>

      {/* Payment Banner */}
      {!isPaid && (
        <div className="mt-8 rounded-2xl border border-pink-100 bg-pink-50 p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-pink-500" />

                <h2 className="font-bold text-slate-900">Payment Pending</h2>
              </div>

              <p className="mt-1 text-sm text-slate-600">
                Your order has been created. Complete payment to continue
                processing your order.
              </p>
            </div>

            {/* Payment functionality will be added later */}
            <button
              type="button"
              className="w-full rounded-xl bg-pink-500 px-6 py-3.5 font-semibold text-white transition hover:bg-pink-600 sm:w-auto"
            >
              Continue to Payment
            </button>
          </div>
        </div>
      )}

      {/* Main */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* LEFT */}
        <div className="space-y-8">
          {/* Items */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-pink-500" />

              <h2 className="text-lg font-bold text-slate-900">Order Items</h2>
            </div>

            <div className="mt-6 divide-y divide-gray-100">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-5 first:pt-0 last:pb-0"
                >
                  {/* Image */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-24 sm:w-24">
                    {item.image && (
                      <Image
                        src={urlFor(item.image).width(300).height(300).url()}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 80px, 96px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-2 font-semibold text-pink-500">
                      GH₵ {item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Item total */}
                  <div className="hidden text-right sm:block">
                    <p className="text-xs text-gray-400">
                      {item.quantity} × GH₵ {item.price.toFixed(2)}
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      GH₵ {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Shipping */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-pink-500" />

              <h2 className="text-lg font-bold text-slate-900">
                Shipping Information
              </h2>
            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4">
              <p className="font-semibold text-slate-900">
                {order.shipping.firstName} {order.shipping.lastName}
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {order.shipping.address}
                <br />
                {order.shipping.city}, {order.shipping.region}
                <br />
                {order.shipping.country}
              </p>

              <div className="mt-3 border-t border-gray-200 pt-3 text-sm text-gray-500">
                <p>{order.shipping.phone}</p>
                <p>{order.shipping.email}</p>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>

              <span>GH₵ {order.subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>

              <span>Free</span>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-slate-900">
                  Total
                </span>

                <span className="text-xl font-bold text-pink-500">
                  GH₵ {order.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment */}
          {!isPaid ? (
            <button
              type="button"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-4 font-semibold text-white transition hover:bg-pink-600"
            >
              <CreditCard className="h-5 w-5" />
              Pay GH₵ {order.total.toFixed(2)}
            </button>
          ) : (
            <div className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700">
              Payment completed
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

function OrderStatus({ status }: { status?: string }) {
  const statusStyles: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const currentStatus = status ?? "pending";

  const label = currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1);

  return (
    <span
      className={`w-fit rounded-full px-3 py-1.5 text-sm font-semibold ${
        statusStyles[currentStatus] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {label}
    </span>
  );
}
