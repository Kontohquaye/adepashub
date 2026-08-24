// import StoreHeader from "@/components/StoreHeader";

const orders = [
  {
    id: "#ORD-1024",
    date: "June 20, 2026",
    total: 185,
    status: "Delivered",
    items: ["Luxury Wig", "Women's Handbag"],
  },
  {
    id: "#ORD-1018",
    date: "June 12, 2026",
    total: 95,
    status: "Processing",
    items: ["Fashion Sneakers"],
  },
  {
    id: "#ORD-1009",
    date: "May 28, 2026",
    total: 120,
    status: "Delivered",
    items: ["Luxury Wig"],
  },
  {
    id: "#ORD-1002",
    date: "May 16, 2026",
    total: 160,
    status: "Processing",
    items: ["Women's Handbag", "Fashion Sneakers"],
  },
  {
    id: "#ORD-0998",
    date: "May 8, 2026",
    total: 95,
    status: "Delivered",
    items: ["Fashion Sneakers"],
  },
  {
    id: "#ORD-0985",
    date: "April 22, 2026",
    total: 240,
    status: "Delivered",
    items: ["Luxury Wig", "Luxury Wig"],
  },
];

export default function OrdersPage() {
  return (
    <>
      {/* <StoreHeader /> */}

      <main className="mx-auto max-w-7xl px-6 py-10">
        <span className="inline-flex rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Orders
        </span>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">Your Orders</h1>

        <p className="mt-1 text-sm text-slate-500">
          Track and review your previous purchases.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((order) => (
            <article
              key={order.id}
              className="flex min-h-70 flex-col rounded-2xl border border-gray-200 bg-white p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-bold text-slate-900">{order.id}</h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-600"
                          : "bg-pink-100 text-pink-500"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-400">
                    Ordered on {order.date}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs text-slate-400">Order Total</p>

                  <p className="mt-1 text-xl font-bold text-pink-500">
                    ${order.total}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Products
                </p>

                <p className="mt-3 text-sm font-medium text-slate-700">
                  {order.items.join(" • ")}
                </p>
              </div>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  className="rounded-xl border border-pink-500 px-5 py-3 text-sm font-semibold text-pink-500 transition hover:bg-pink-50"
                >
                  View Order Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
