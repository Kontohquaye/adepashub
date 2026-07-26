import { sanityFetch } from "@/sanity/lib/live";
import { NEW_ARRIVALS_QUERY } from "@/sanity/lib/queries/productQueries";

import NewArrivalsClient from "./NewArrivalsClient";

import type { Product } from "@/lib/types/product";

export default async function NewArrivals() {
  const { data } = await sanityFetch({
    query: NEW_ARRIVALS_QUERY,
  });

  const products = Array.isArray(data) ? (data as Product[]) : [];

  return <NewArrivalsClient products={products} />;
}
