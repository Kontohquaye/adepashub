import { defineQuery } from "next-sanity";

export const ABOUT_STATS_QUERY = defineQuery(`
*[_type == "stat"] | order(order asc){
  _id,
  value,
  label
}
`);
