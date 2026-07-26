// app/categories/[slug]/page.tsx

import { notFound } from "next/navigation";

import { sanityFetch } from "@/sanity/lib/live";
import { CATEGORY_PAGE_QUERY } from "@/sanity/lib/queries/categoryQueries";

import CategoryPageClient from "@/components/CategoryPageClient";

import type { Category } from "@/lib/types/category";
import type { CategoryPageInterface } from "@/lib/types/category";
interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const { data } = await sanityFetch({
    query: CATEGORY_PAGE_QUERY,
    params: {
      slug,
    },
  });

  const category = data as CategoryPageInterface | null;

  if (!category) {
    notFound();
  }

  return <CategoryPageClient category={category} />;
}
