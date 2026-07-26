import { SanityImage } from "./product";

export interface Feed {
  _id: string;

  title: string;

  slug: {
    current: string;
  };

  excerpt?: string;

  featured?: boolean;

  publishedAt: string;

  coverImage?: SanityImage;
}
