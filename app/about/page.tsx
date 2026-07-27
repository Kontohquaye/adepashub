// app/about/page.tsx

import { sanityFetch } from "@/sanity/lib/live";
import { ABOUT_STATS_QUERY } from "@/sanity/lib/queries/statQueries";

import AboutPageClient from "@/components/About/AboutPageClient";

import type { Stat } from "@/lib/types/stat";

export default async function AboutPage() {
  const { data } = await sanityFetch({
    query: ABOUT_STATS_QUERY,
  });

  const stats = (data ?? []) as Stat[];

  return <AboutPageClient stats={stats} />;
}
