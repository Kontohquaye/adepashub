// import type { SanityImage } from "./product";
// import { Product } from "./product";

// export interface Category {
//   _id: string;

//   name: string;

//   slug: {
//     current: string;
//   };
//   description?: string;

//   image?: SanityImage;

//   products?: Product[];

//   featured?: boolean;

//   displayOrder?: number;
// }

// export interface CategoryPageInterface extends Category {
//   products: Product[];
// }

import type { Product, SanityImage } from "./product";

export interface Category {
  _id: string;

  name: string;

  slug: {
    current: string;
  };

  description?: string;

  image?: SanityImage;

  featured?: boolean;

  displayOrder?: number;

  products?: Product[];
}

export interface CategoryPageInterface extends Category {
  products: Product[];
}
