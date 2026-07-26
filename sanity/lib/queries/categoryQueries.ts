import { defineQuery } from "next-sanity";

export const CATEGORY_QUERY = defineQuery(`
  *[
    _type == "category" 
  ] | order(displayOrder asc) {
    _id,
    name,
    slug,
    image,
    description
  }
`);

// export const CATEGORY_PAGE_QUERY = defineQuery(`
// *[
//   _type == "category" &&
//   slug.current == $slug
// ][0]{
//   _id,
//   name,
//   slug,
//   description,
//   image{
//     asset,
//     alt,
//     crop,
//     hotspot
//   }
// }
// `);

export const CATEGORY_PAGE_QUERY = defineQuery(`
*[
  _type == "category" &&
  slug.current == $slug
][0]{
  _id,
  name,
  slug,
  description,
  image{
    asset,
    alt,
    crop,
    hotspot
  },

  "products": *[
    _type == "product" &&
    category._ref == ^._id &&
    status == "active"
  ] | order(publishedAt desc){
    _id,
    name,
    slug,
    price,
    compareAtPrice,
    shortDescription,
    images[]{
      asset,
      alt,
      crop,
      hotspot
    }
  }
}
`);
