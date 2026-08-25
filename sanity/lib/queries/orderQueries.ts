import { groq } from "next-sanity";

export const ORDERS_QUERY_BY_USER = groq`
  *[
    _type == "order" &&
    user._ref == $userId
  ] | order(createdAt desc) {
    _id,
    orderNumber,
    createdAt,
    subtotal,
    status,
    paymentStatus,

    items[] {
      id,
      name,
      price,
      quantity,

      "image": image.asset->url
    },

    shipping {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      region,
      country
    }
  }
`;

export const ORDER_BY_ID_QUERY = groq`
  *[
    _type == "order" &&
    _id == $id
  ][0]{
    _id,
    orderNumber,
    createdAt,
    subtotal,
    total,
    paymentStatus,
    orderStatus,

    user->{
      _id,
      name,
      email
    },

    items[]{
      productId,
      name,
      image,
      price,
      quantity
    },

    shipping{
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      region,
      country
    }
  }
`;
