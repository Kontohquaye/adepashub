"use client";

import Image from "next/image";
import Link from "next/link";

import { CalendarDays, ChevronRight, Package, ShoppingBag } from "lucide-react";

type OrderItem = {
  id: string;
  name: string;
  image?: string;
  price: number;
  quantity: number;
};

type Order = {
  _id: string;
  orderNumber: string;
  createdAt: string;
  subtotal: number;
  status?: string;
  paymentStatus?: string;

  items: OrderItem[];

  shipping: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    region: string;
    country: string;
  };
};

interface OrdersClientProps {
  orders: Order[];
}

export default function OrdersPageClient({ orders }: OrdersClientProps) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
            My Orders
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Your Orders
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            View your orders, payment status and order details.
          </p>
        </div>

        {/* Empty state */}
        {orders.length === 0 ? (
          <EmptyOrders />
        ) : (
          <div className="mt-10 space-y-5">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function EmptyOrders() {
  return (
    <div className="mt-12 flex flex-col items-center rounded-3xl border border-gray-100 bg-white px-6 py-20 text-center shadow-sm">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-100">
        <ShoppingBag className="h-9 w-9 text-pink-500" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-900">No orders yet</h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        You haven't placed an order yet. Start shopping and your orders will
        appear here.
      </p>

      <Link
        href="/shop"
        className="mt-7 rounded-xl bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
      >
        Start Shopping
      </Link>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
      {/* Order Header */}
      <div className="flex flex-col gap-5 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100">
            <Package className="h-5 w-5 text-pink-500" />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Order
            </p>

            <p className="mt-1 font-bold text-slate-900">
              #{order.orderNumber}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={order.status} />

          <PaymentBadge status={order.paymentStatus} />
        </div>
      </div>

      {/* Order Info */}
      <div className="grid gap-4 border-b border-gray-100 px-5 py-5 sm:grid-cols-3 sm:px-6">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-slate-400" />

          <div>
            <p className="text-xs text-slate-400">Date</p>

            <p className="text-sm font-medium text-slate-700">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs text-slate-400">Items</p>

          <p className="mt-1 text-sm font-medium text-slate-700">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Total</p>

          <p className="mt-1 text-sm font-bold text-pink-500">
            GH₵ {order.subtotal.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-4 p-5 sm:p-6">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            {/* Product image */}
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-slate-400" />
                </div>
              )}
            </div>

            {/* Product info */}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-900">{item.name}</p>

              <p className="mt-1 text-sm text-slate-500">
                Qty: {item.quantity}
              </p>
            </div>

            <p className="shrink-0 text-sm font-semibold text-slate-900">
              GH₵ {(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-3 border-t border-gray-100 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-slate-500">
          Delivering to{" "}
          <span className="font-medium text-slate-700">
            {order.shipping.city}, {order.shipping.country}
          </span>
        </p>

        <Link
          href={`orders/order/${order._id}`}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200  bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:border-pink-300 hover:text-pink-500"
        >
          View Order
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

function StatusBadge({ status }: { status?: string }) {
  const value = status?.toLowerCase() ?? "pending";

  const styles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-600",
    processing: "bg-blue-50 text-blue-600",
    shipped: "bg-purple-50 text-purple-600",
    delivered: "bg-green-50 text-green-600",
    cancelled: "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[value] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {value}
    </span>
  );
}

function PaymentBadge({ status }: { status?: string }) {
  const value = status?.toLowerCase() ?? "unpaid";

  const styles: Record<string, string> = {
    paid: "bg-green-50 text-green-600",
    unpaid: "bg-red-50 text-red-600",
    pending: "bg-amber-50 text-amber-600",
    failed: "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[value] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      Payment: {value}
    </span>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}
