import { sanityFetch } from "@/sanity/lib/live";
import { FLASH_SALE_PRODUCTS_QUERY } from "@/sanity/lib/queries/productQueries";

import FlashSaleClient from "./FlashSaleClient";

import type { Product } from "@/lib/types/product";

export default async function FlashSale() {
  const { data } = await sanityFetch({
    query: FLASH_SALE_PRODUCTS_QUERY,
  });

  const products = Array.isArray(data) ? (data as Product[]) : [];
  // console.log(products);

  return <FlashSaleClient products={products} />;
}
