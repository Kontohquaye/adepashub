import type { SanityImage } from "./product";

export interface Testimonial {
  _id: string;

  name: string;

  role?: string;

  review: string;

  rating: number;

  image?: SanityImage;

  featured: boolean;

  displayOrder: number;
}
