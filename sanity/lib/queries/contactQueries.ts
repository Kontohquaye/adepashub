import { defineQuery } from "next-sanity";

export const CONTACT_QUERY = defineQuery(`
*[_type=="contact"][0]{
  address,
  phone,
  email,
  facebook,
  instagram,
  x,
  youtube
}
`);
