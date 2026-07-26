"use client";

import Link from "next/link";
import { PackageSearch, ArrowLeft } from "lucide-react";

interface EmptyProductsProps {
  title?: string;
  description?: string;
}

export default function EmptyProducts({
  title = "Nothing here yet",
  description = "We couldn't find any products here right now. Check back soon for something new.",
}: EmptyProductsProps) {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-6 py-20">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-50">
          <PackageSearch className="h-9 w-9 text-pink-600" />
        </div>

        <h2 className="mt-6 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
          {description}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to shopping
        </Link>
      </div>
    </section>
  );
}
