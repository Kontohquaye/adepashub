"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useCartStore } from "@/app/store/cartStore";

export default function NavbarClient() {
  const uniqueItems = useCartStore((state) => state.items.length);

  return (
    <Link
      href="/cart"
      className="relative rounded-full p-2 transition hover:bg-pink-50 hover:text-pink-500"
    >
      <ShoppingBag size={22} />

      {uniqueItems > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-semibold text-white">
          {uniqueItems > 99 ? "99+" : uniqueItems}
        </span>
      )}
    </Link>
  );
}
