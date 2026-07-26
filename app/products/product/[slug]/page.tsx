import { notFound } from "next/navigation";

import { sanityFetch } from "@/sanity/lib/live";
import { PRODUCT_QUERY } from "@/sanity/lib/queries/productQueries";

import ProductDetailClient from "@/components/ProductDetailClient";

import type { Product } from "@/lib/types/product";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  // console.log(slug);
  const { data } = await sanityFetch({
    query: PRODUCT_QUERY,
    params: {
      slug,
    },
  });

  // console.log("Product detail data:", data);

  const product = data as Product | null;

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
