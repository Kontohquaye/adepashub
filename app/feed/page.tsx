// app/feeds/page.tsx

import { sanityFetch } from "@/sanity/lib/live";
import { FEEDS_QUERY } from "@/sanity/lib/queries/feedQueries";

import FeedPageClient from "@/components/Feed/FeedPageClient";
import { Feed } from "@/lib/types/feed";
// import Navbar from "@/components/Navbar";

export default async function FeedPage() {
  const { data } = await sanityFetch({
    query: FEEDS_QUERY,
  });
  const feeds = (data ?? []) as Feed[];
  return (
    <div>
      {/* <Navbar /> */}
      <FeedPageClient feeds={feeds} />
    </div>
  );
}
