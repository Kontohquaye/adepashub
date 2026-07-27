// app/feeds/[slug]/page.tsx

// import { notFound } from "next/navigation";

import { sanityFetch } from "@/sanity/lib/live";
import { FEED_QUERY } from "@/sanity/lib/queries/feedQueries";

import FeedDetailClient from "@/components/Feed/FeedDetailClient";

import type { Feed } from "@/lib/types/feed";
import EmptyProducts from "@/components/EmptyProducts";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function FeedDetailPage({ params }: Props) {
  const { slug } = await params;

  const { data } = await sanityFetch({
    query: FEED_QUERY,
    params: { slug },
  });

  const feed = data as Feed | null;

  if (!feed) {
    // notFound();
    <EmptyProducts
      title="No Feeds yet"
      description="We couldn't find any posts. Check back soon for something new."
    />;
  }

  return <FeedDetailClient feed={feed!} />;
}
