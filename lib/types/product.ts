// types/product.ts

export interface SanityImage {
  asset?: {
    _ref?: string;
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

// export interface Product {
//   _id: string;
//   name: string;
//   shortDescription?: string;
//   price: number;
//   compareAtPrice?: number;
//   images?: SanityImage[];
//   variants?: ProductVariant[];
//   stock?: number;
// }
export interface ProductSlug {
  current: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: ProductSlug;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  images?: SanityImage[];
  variants?: ProductVariant[];
  stock?: number;
  flashSaleEndsAt?: string;
  isFlashSale?: boolean;
}

export interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}
