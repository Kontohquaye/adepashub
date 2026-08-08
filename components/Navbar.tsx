import Link from "next/link";

import { auth } from "@/auth";

import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          Adepa's <span className="text-pink-500">Hub</span>
        </Link>

        <div className="flex items-center gap-10">
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/feed"
              className="font-medium transition hover:text-pink-500"
            >
              Feed
            </Link>

            <Link
              href="/shop"
              className="font-medium transition hover:text-pink-500"
            >
              Shop
            </Link>

            <Link
              href="/about"
              className="font-medium transition hover:text-pink-500"
            >
              About
            </Link>
          </nav>

          <NavbarClient session={session} />
        </div>
      </div>
    </header>
  );
}
