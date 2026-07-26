import { defineQuery } from "next-sanity";

export const PRODUCT_QUERY = defineQuery(`
  *[
    _type == "product" &&
    slug.current == $slug
  ][0] {
    _id,
    name,
    slug,
    shortDescription,
    description,
    price,
    compareAtPrice,
    images[] {
      asset,
      alt,
      crop,
      hotspot
    },
    category-> {
      _id,
      name,
      slug
    },
    variants[] {
      _key,
      size,
      color,
      colorHex,
      sku,
      stock,
      image
    },
    sku,
    stock,
    isFlashSale,
    flashSaleEndsAt,
    isTrending,
    isFeatured,
    status,
    publishedAt
  }
`);

export const FLASH_SALE_PRODUCTS_QUERY = defineQuery(`
  *[
    _type == "product" &&
    status == "active" &&
    isFlashSale == true &&
    flashSaleEndsAt > now()
  ] | order(flashSaleEndsAt asc) [0...6] {
    _id,
    name,
    slug,
    shortDescription,
    price,
    compareAtPrice,
    images[] {
      asset,
      alt,
      crop,
      hotspot
    },
    stock,
    variants[] {
      _key,
      stock
    },
    isFlashSale,
    flashSaleEndsAt
  }
`);

export const NEW_ARRIVALS_QUERY = defineQuery(`
  *[
    _type == "product" &&
    status == "active"
  ] | order(publishedAt desc) [0...8] {
    _id,
    name,
    slug,
    shortDescription,
    price,
    compareAtPrice,
    images[] {
      asset,
      alt,
      crop,
      hotspot
    },
    stock,
    variants[] {
      _key,
      stock
    },
    publishedAt
  }
`);

export const TRENDING_PRODUCTS_QUERY = defineQuery(`
  *[
    _type == "product" &&
    isTrending == true &&
    status == "active"
  ] | order(publishedAt desc) [0...6] {
    _id,
    name,
    slug,
    shortDescription,
    price,
    compareAtPrice,
    images[] {
      asset,
      alt,
      crop,
      hotspot
    },
    stock,
    variants[] {
      _key,
      stock
    },
    isTrending
  }
`);
export const FEATURED_PRODUCTS_QUERY = defineQuery(`
  *[
    _type == "product" &&
    status == "active" &&
    isFeatured == true
  ] | order(publishedAt desc) [0...6] {
    _id,
    name,
    slug,
    price,
    compareAtPrice,
    images[] {
      asset,
      alt,
      crop,
      hotspot
    },
    stock,
    variants[] {
      _key,
      size,
      color,
      colorHex,
      sku,
      stock,
      image
    }
  }
`);
