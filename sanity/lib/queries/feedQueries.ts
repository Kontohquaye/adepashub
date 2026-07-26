import { defineQuery } from "next-sanity";

export const FEEDS_QUERY = defineQuery(`
*[
  _type == "feed"
] | order(featured desc, publishedAt desc){
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  featured,
  coverImage{
    asset,
    alt,
    crop,
    hotspot
  }
}
`);
