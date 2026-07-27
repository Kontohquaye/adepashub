import { defineQuery } from "next-sanity";

export const TESTIMONIALS_QUERY = defineQuery(`
*[
  _type == "testimonial" &&
  featured == true
]
| order(displayOrder asc) {
  _id,
  name,
  role,
  review,
  rating,
  image,
  featured,
  displayOrder
}
`);
