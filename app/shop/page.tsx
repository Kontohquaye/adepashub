// app/shop/page.tsx

import { sanityFetch } from "@/sanity/lib/live";
import { ALL_PRODUCTS_QUERY } from "@/sanity/lib/queries/productQueries";

import ShopPageClient from "@/components/ShopPageClient";

import type { Product } from "@/lib/types/product";

export default async function ShopPage() {
  const { data } = await sanityFetch({
    query: ALL_PRODUCTS_QUERY,
  });

  const products = (data ?? []) as Product[];

  return <ShopPageClient products={products} />;
}
