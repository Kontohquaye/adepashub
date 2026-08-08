import Link from "next/link";

export default function StoreHeader() {
  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold text-slate-900">
          Adepa's <span className="text-pink-500">Hub</span>
        </Link>

        <nav className="flex items-center gap-7 text-sm font-medium text-slate-600">
          <Link href="/shop">Products</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/cart" className="text-pink-500">
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
