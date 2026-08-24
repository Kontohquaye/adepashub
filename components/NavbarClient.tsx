"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

import { useCartStore } from "@/app/store/cartStore";

interface NavbarClientProps {
  session: Session | null;
}

const navigationLinks = [
  {
    name: "Feed",
    href: "/feed",
  },
  {
    name: "Shop",
    href: "/shop",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Orders",
    href: "/orders",
  },
  {
    name: "Cart",
    href: "/cart",
  },
];

export default function NavbarClient({ session }: NavbarClientProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const uniqueItems = useCartStore((state) => state.items.length);

  const closeAllMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setMenuOpen((open) => !open);
            setProfileOpen(false);
          }}
          className="flex items-center gap-2 rounded-full px-3 py-2 font-medium text-slate-700 transition hover:bg-pink-50 hover:text-pink-500"
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}

          <span className="hidden sm:inline">Menu</span>

          <ChevronDown
            size={16}
            className={`hidden transition-transform sm:block ${
              menuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-[calc(100%+10px)] z-[100] w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl">
            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Navigation
            </div>

            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAllMenus}
                className="block rounded-xl px-4 py-3 font-medium text-slate-700 transition hover:bg-pink-50 hover:text-pink-500"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <Link
        href="/cart"
        aria-label="Shopping cart"
        className="relative rounded-full p-2 text-slate-700 transition hover:bg-pink-50 hover:text-pink-500"
      >
        <ShoppingBag size={21} />

        {uniqueItems > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-semibold text-white">
            {uniqueItems > 99 ? "99+" : uniqueItems}
          </span>
        )}
      </Link>

      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setProfileOpen((open) => !open);
            setMenuOpen(false);
          }}
          className="rounded-full p-1 transition hover:bg-pink-50"
          aria-expanded={profileOpen}
          aria-label="Open profile menu"
        >
          {session?.user?.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name ?? "User"}
              width={40}
              height={40}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              // className="object-cover"
              className=" rounded-full object-cover sm:h-10 sm:w-10"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-100 text-pink-500 sm:h-10 sm:w-10">
              <User size={19} />
            </div>
          )}
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-[calc(100%+10px)] z-[100] w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
            {session?.user ? (
              <>
                {/* User information */}
                <div className="border-b border-gray-100 px-4 py-4">
                  <p className="truncate font-semibold text-slate-900">
                    {session.user.name ?? "User"}
                  </p>

                  <p className="mt-1 truncate text-sm text-gray-500">
                    {session.user.email}
                  </p>
                </div>

                <div className="p-2">
                  {/* Profile */}
                  <Link
                    href="/profile"
                    onClick={closeAllMenus}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-700 transition hover:bg-pink-50 hover:text-pink-500"
                  >
                    <User size={18} />
                    Profile
                  </Link>

                  {/* Dashboard - Admin Only */}
                  {session.user.role === "admin" && (
                    <Link
                      href="/dashboard"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-pink-500 transition hover:bg-pink-50"
                    >
                      <User size={18} />
                      Dashboard
                    </Link>
                  )}

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={() =>
                      signOut({
                        callbackUrl: "/",
                      })
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-500 transition hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="p-3">
                <Link
                  href="/signin"
                  onClick={closeAllMenus}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-pink-500 font-semibold text-white transition hover:bg-pink-600"
                >
                  <User size={18} />
                  Sign in
                </Link>

                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="mt-2 h-12 w-full rounded-xl border border-gray-200 bg-white font-medium text-gray-600 transition hover:bg-gray-50 hover:text-slate-900"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
