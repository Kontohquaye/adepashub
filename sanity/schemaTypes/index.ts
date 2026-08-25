import { type SchemaTypeDefinition } from "sanity";
import { product } from "./documents/product";
import { category } from "./documents/category";
import { coupon } from "./documents/coupon";
import { post } from "./documents/post";
import { story } from "./documents/story";
import { heroBanner } from "./documents/heroBanner";
import { feed } from "./documents/feed";
import { stats } from "./documents/stats";
import { testimonial } from "./documents/testimonials";

import { productVariant } from "./objects/productVariant";
import { blockContent } from "./objects/blockContent";
import { storySlide } from "./documents/storySlide";
import { faq } from "./documents/faq";
import { contact } from "./documents/contact";
import { contactMessage } from "./documents/message";
import { siteSettings } from "./documents/siteSettings";
import { user } from "./documents/user";
import { order } from "./documents/order";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Objects
    productVariant,
    blockContent,
    storySlide,
    // Documents
    user,
    order
    ,
    testimonial,
    faq,
    contact,
    product,
    stats,
    siteSettings,
    contactMessage,
    feed,
    category,
    coupon,
    post,
    story,
    heroBanner,
  ],
};
