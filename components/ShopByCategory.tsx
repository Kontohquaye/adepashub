import { sanityFetch } from "@/sanity/lib/live";
import { CATEGORY_QUERY } from "@/sanity/lib/queries/categoryQueries";

import ShopByCategoryClient from "./ShopByCategoryClient";

import type { Category } from "@/lib/types/category";

export default async function ShopByCategory() {
  const { data } = await sanityFetch({
    query: CATEGORY_QUERY,
  });

  const categories = (data ?? []) as Category[];
  // console.log(categories);

  return <ShopByCategoryClient categories={categories} />;
}
