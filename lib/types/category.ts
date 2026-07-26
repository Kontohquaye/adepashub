import type { SanityImage } from "./product";
import { Product } from "./product";

export interface Category {
  _id: string;

  name: string;

  slug: {
    current: string;
  };
  description?: string;

  image?: SanityImage;

  products?: Product[];

  featured?: boolean;

  displayOrder?: number;
}

export interface CategoryPageInterface extends Category {
  products: Product[];
}
