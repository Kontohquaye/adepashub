"use server";

import { auth } from "@/auth";
import { client } from "@/sanity/lib/client";
import { writeClient } from "@/lib/write-client";
import { USER_QUERY_BY_EMAIL } from "@/sanity/lib/queries/userQueries";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: any;
};

type ShippingInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  country?: string;
};

export async function createOrder({
  items,
  shipping,
  subtotal,
}: {
  items: OrderItem[];
  shipping: ShippingInfo;
  subtotal: number;
}) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be signed in to create an order.");
  }

  const email = session.user.email.toLowerCase();

  const user = await client
    .withConfig({ useCdn: false })
    .fetch(USER_QUERY_BY_EMAIL, {
      email,
    });

  if (!user?._id) {
    throw new Error("User account was not found.");
  }

  const orderNumber = `ADP-${Date.now()}`;

  const order = await writeClient.withConfig({ useCdn: false }).create({
    _type: "order",

    orderNumber,

    user: {
      _type: "reference",
      _ref: user._id,
    },

    items: items.map((item) => ({
      _key: crypto.randomUUID(),

      productId: item.id,

      name: item.name,

      price: item.price,

      quantity: item.quantity,

      ...(item.image
        ? {
            image: item.image,
          }
        : {}),
    })),

    shipping: {
      firstName: shipping.firstName,
      lastName: shipping.lastName,
      email: shipping.email,
      phone: shipping.phone,
      address: shipping.address,
      city: shipping.city,
      region: shipping.region,
      country: shipping.country ?? "Ghana",
    },

    subtotal,

    total: subtotal,

    paymentStatus: "pending",

    orderStatus: "pending",

    createdAt: new Date().toISOString(),
  });

  return {
    success: true,
    orderId: order._id,
    orderNumber,
  };
}
