import { type SchemaTypeDefinition } from "sanity";
import { product } from "./documents/product";
import { category } from "./documents/category";
import { coupon } from "./documents/coupon";
import { post } from "./documents/post";
import { story } from "./documents/story";
import { heroBanner } from "./documents/heroBanner";
import {feed} from "./documents/feed"

import { productVariant } from "./objects/productVariant";
import { blockContent } from "./objects/blockContent";
import { storySlide } from "./documents/storySlide";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Objects
    productVariant,
    blockContent,
    storySlide,
    // Documents
    product,
    feed,
    category,
    coupon,
    post,
    story,
    heroBanner,
  ],
};
