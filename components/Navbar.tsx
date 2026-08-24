import Link from "next/link";
import { auth } from "@/auth";

import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-[9999] w-full border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 text-xl font-bold sm:text-2xl text-black"
        >
          Adepa's <span className="text-pink-500">Hub</span>
        </Link>

        {/* All navigation/actions */}
        <NavbarClient session={session} />
      </div>
    </header>
  );
}
