// sanity/lib/queries/siteSettingsQueries.ts

import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  address,
  phone,
  email,
  facebook,
  instagram,
  twitter,
  youtube
}
`);
