"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";

import type { Feed } from "@/lib/types/feed";
import Navbar from "../Navbar";

interface Props {
  feeds: Feed[];
}

export default function FeedPageClient({ feeds }: Props) {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-pink-600">
            Community
          </span>

          <h1 className="mt-5 text-5xl font-bold">Latest Feeds</h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Discover beauty tips, fashion inspiration, product updates, and
            stories from Adepa's Hub.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {feeds.map((feed) => (
            <Link
              key={feed._id}
              href={`/feed/${feed.slug.current}`}
              className="group overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                {feed.coverImage && (
                  <Image
                    fill
                    src={urlFor(feed.coverImage).width(900).height(600).url()}
                    alt={feed.coverImage.alt ?? feed.title}
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                )}

                {feed.featured && (
                  <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-pink-500 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles size={14} />
                    Featured
                  </span>
                )}
              </div>

              <div className="space-y-4 p-6">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar size={15} />

                  {new Date(feed.publishedAt).toLocaleDateString()}
                </div>

                <h2 className="line-clamp-2 text-2xl font-bold group-hover:text-pink-500">
                  {feed.title}
                </h2>

                <p className="line-clamp-3 text-gray-500">{feed.excerpt}</p>

                <span className="inline-flex font-semibold text-pink-500">
                  Read More →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {feeds.length === 0 && (
          <div className="mt-24 rounded-3xl border border-dashed py-24 text-center">
            <h2 className="text-3xl font-bold">No posts yet</h2>

            <p className="mt-3 text-gray-500">
              Our latest stories and updates will appear here.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
