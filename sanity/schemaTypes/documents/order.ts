import { defineField, defineType } from "sanity";

export const order = defineType({
  name: "order",
  title: "Orders",
  type: "document",

  fields: [
    defineField({
      name: "orderNumber",
      title: "Order Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "user",
      title: "Customer",
      type: "reference",
      to: [{ type: "user" }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "productId",
              title: "Product ID",
              type: "string",
            }),
            defineField({
              name: "name",
              title: "Product Name",
              type: "string",
            }),
            defineField({
              name: "image",
              title: "Product Image",
              type: "image",
              options: {
                hotspot: true,
              },
            }),

            defineField({
              name: "price",
              title: "Price",
              type: "number",
            }),
            defineField({
              name: "quantity",
              title: "Quantity",
              type: "number",
            }),
          ],
        },
      ],
    }),

    defineField({
      name: "shipping",
      title: "Shipping Details",
      type: "object",
      fields: [
        { name: "firstName", type: "string" },
        { name: "lastName", type: "string" },
        { name: "email", type: "string" },
        { name: "phone", type: "string" },
        { name: "address", type: "string" },
        { name: "city", type: "string" },
        { name: "region", type: "string" },
        { name: "country", type: "string" },
      ],
    }),

    defineField({
      name: "subtotal",
      title: "Subtotal",
      type: "number",
    }),

    defineField({
      name: "total",
      title: "Total",
      type: "number",
    }),

    defineField({
      name: "paymentStatus",
      title: "Payment Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Paid", value: "paid" },
          { title: "Failed", value: "failed" },
        ],
      },
      initialValue: "pending",
    }),

    defineField({
      name: "orderStatus",
      title: "Order Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Processing", value: "processing" },
          { title: "Shipped", value: "shipped" },
          { title: "Delivered", value: "delivered" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
      initialValue: "pending",
    }),

    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  preview: {
    select: {
      title: "orderNumber",
      subtitle: "user.name",
    },
  },
});
