import { SanityImage } from "./product";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: SanityImage;

  quantity: number;

  size?: string;
  color?: string;
}
