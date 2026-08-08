"use client";

import Image from "next/image";
import Link from "next/link";

import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

import { Bell, Heart, LogOut, Search, ShoppingBag, User } from "lucide-react";

import { useCartStore } from "@/app/store/cartStore";

interface Props {
  session: Session | null;
}

export default function NavbarClient({ session }: Props) {
  const uniqueItems = useCartStore((state) => state.items.length);

  return (
    <div className="flex items-center gap-3">
      {/* Search */}
      <Link
        href="/shop"
        className="rounded-full p-2 transition hover:bg-pink-50 hover:text-pink-500"
      >
        <Search size={22} />
      </Link>

      {/* Wishlist */}
      {/* <Link
        href="/wishlist"
        className="rounded-full p-2 transition hover:bg-pink-50 hover:text-pink-500"
      >
        <Heart size={22} />
      </Link> */}

      {/* Notifications */}
      {/* <Link
        href="/notifications"
        className="rounded-full p-2 transition hover:bg-pink-50 hover:text-pink-500"
      >
        <Bell size={22} />
      </Link> */}

      {/* Cart */}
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

      {/* User */}
      {!session ? (
        <Link
          href="/signin"
          className="rounded-xl border px-4 py-2 text-sm font-medium transition hover:border-pink-500 hover:text-pink-500"
        >
          Sign In
        </Link>
      ) : (
        <details className="relative">
          <summary className="list-none cursor-pointer">
            {session.user?.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name ?? "User"}
                width={40}
                height={40}
                className="rounded-full border object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border">
                <User size={20} />
              </div>
            )}
          </summary>

          <div className="absolute right-0 mt-3 w-64 rounded-2xl border bg-white p-3 shadow-xl">
            <div className="border-b pb-3">
              <p className="font-semibold">{session.user?.name}</p>

              <p className="text-sm text-gray-500">{session.user?.email}</p>
            </div>

            <div className="mt-3 flex flex-col">
              {/* <Link
                href="/profile"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Profile
              </Link> */}

              <Link
                href="/orders"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Orders
              </Link>
              <Link
                href="/feed"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Feeds
              </Link>

              <Link
                href="/cart"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Cart
              </Link>

              {/* <Link
                href="/settings"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                Settings
              </Link> */}

              <button
                onClick={() => signOut()}
                className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </details>
      )}
    </div>
  );
}
