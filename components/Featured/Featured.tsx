import { sanityFetch } from "@/sanity/lib/live";
import { FEATURED_PRODUCTS_QUERY } from "@/sanity/lib/queries/productQueries";

import FeaturedProductsClient from "./FeaturedProductsClient";

import type { Product } from "@/lib/types/product";
import EmptyProducts from "../EmptyProducts";

export default async function FeaturedProducts() {
  const { data } = await sanityFetch({
    query: FEATURED_PRODUCTS_QUERY,
  });

  const products = data as Product[];
  // console.log("Featured products:", products);

  if (!products.length) {
    // null page
    return <EmptyProducts />;
  }

  return <FeaturedProductsClient products={products} />;
}
