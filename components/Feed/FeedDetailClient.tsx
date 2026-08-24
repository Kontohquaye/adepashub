"use client";

import Image from "next/image";
import Link from "next/link";
import { PortableText } from "next-sanity";
import { Calendar, ChevronLeft } from "lucide-react";

import { urlFor } from "@/sanity/lib/image";

import type { Feed } from "@/lib/types/feed";

import type { PortableTextComponents } from "next-sanity";
// import Navbar from "../Navbar";

const components: PortableTextComponents = {
  block: {
    h1: ({ children }) => (
      <h1 className="mb-6 mt-10 text-5xl font-bold">{children}</h1>
    ),

    h2: ({ children }) => (
      <h2 className="mb-4 mt-8 text-3xl font-bold">{children}</h2>
    ),

    normal: ({ children }) => (
      <p className="mb-6 leading-8 text-gray-700">{children}</p>
    ),
  },

  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-pink-500 underline"
      >
        {children}
      </a>
    ),
  },
};

interface Props {
  feed: Feed;
}

export default function FeedDetailClient({ feed }: Props) {
  return (
    <main>
      {/* <Navbar /> */}
      <section className="relative h-125 overflow-hidden">
        {feed.coverImage && (
          <Image
            fill
            priority
            src={urlFor(feed.coverImage).width(1800).height(900).url()}
            alt={feed.coverImage.alt ?? feed.title}
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 mx-auto flex max-w-5xl flex-col justify-center px-6">
          <Link
            href="/feeds"
            className="mb-8 flex items-center gap-2 text-white/80 hover:text-white"
          >
            <ChevronLeft size={18} />
            Back to Feeds
          </Link>

          <div className="flex items-center gap-2 text-white/80">
            <Calendar size={16} />
            {new Date(feed.publishedAt).toLocaleDateString()}
          </div>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold text-white">
            {feed.title}
          </h1>

          {feed.excerpt && (
            <p className="mt-6 max-w-3xl text-lg text-white/90">
              {feed.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Article */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <article className="prose prose-lg max-w-none">
          <PortableText value={feed.content} components={components} />
        </article>
      </section>
    </main>
  );
}
