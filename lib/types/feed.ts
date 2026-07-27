// lib/types/feed.ts
import { SanityImage } from "./product";

import { PortableTextBlock } from "next-sanity";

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

  content: PortableTextBlock[];
}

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
