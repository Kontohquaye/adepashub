// lib/types/product.ts

import type { PortableTextBlock } from "sanity";

import type { Category } from "./category";

export interface SanityImage {
  asset: {
    _ref: string;
  };
  alt?: string;
  crop?: unknown;
  hotspot?: unknown;
}

export interface ProductVariant {
  _key: string;
  size?: string;
  color?: string;
  colorHex?: string;
  sku?: string;
  stock?: number;
  image?: SanityImage;
}

export interface ProductSlug {
  current: string;
}

export type ProductStatus = "draft" | "active" | "out_of_stock" | "archived";

export interface Product {
  _id: string;

  name: string;

  slug: ProductSlug;

  shortDescription?: string;

  description?: PortableTextBlock[];

  price: number;

  compareAtPrice?: number;

  images: SanityImage[];

  category: Category;

  sku?: string;

  stock: number;

  variants?: ProductVariant[];

  isFlashSale: boolean;

  flashSaleEndsAt?: string;

  isTrending: boolean;

  isFeatured: boolean;

  status: ProductStatus;

  publishedAt?: string;
}

export interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}
