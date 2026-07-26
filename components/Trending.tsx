import { sanityFetch } from "@/sanity/lib/live";
import { TRENDING_PRODUCTS_QUERY } from "@/sanity/lib/queries/productQueries";

import TrendingProductsClient from "./TrendingProductsClient";

import type { Product } from "@/lib/types/product";

export default async function TrendingProducts() {
  const { data } = await sanityFetch({
    query: TRENDING_PRODUCTS_QUERY,
  });

  const products = Array.isArray(data) ? (data as Product[]) : [];

  if (products.length === 0) {
    return null;
  }

  return <TrendingProductsClient products={products} />;
}
