"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import Navbar from "../Navbar";

import type { FAQ } from "@/lib/types/faq";

interface Props {
  faqs: FAQ[];
}

export default function FAQPageClient({ faqs }: Props) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-500">
          Support
        </span>

        <h1 className="mt-3 text-4xl font-bold">Frequently Asked Questions</h1>

        <p className="mt-2 max-w-2xl text-gray-500">
          Find answers to the most common questions about orders, shipping,
          returns and our products.
        </p>

        <div className="mt-12 space-y-4">
          {faqs.length > 0 ? (
            faqs.map((faq) => {
              const isOpen = open === faq._id;

              return (
                <div
                  key={faq._id}
                  className="overflow-hidden rounded-2xl border bg-white"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : faq._id)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="font-semibold">{faq.question}</span>

                    <ChevronDown
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t px-6 py-5 text-gray-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl  bg-white p-10 text-center text-gray-500">
              No FAQs available yet.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
