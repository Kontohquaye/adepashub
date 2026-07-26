import { defineField, defineType } from "sanity";

export const coupon = defineType({
  name: "coupon",
  title: "Coupon",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Coupon Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "code",
      title: "Coupon Code",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "discountType",
      title: "Discount Type",
      type: "string",

      options: {
        list: [
          { title: "Percentage", value: "percentage" },
          { title: "Fixed Amount", value: "fixed" },
        ],
        layout: "radio",
      },

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "discountValue",
      title: "Discount Value",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),

    defineField({
      name: "minimumOrder",
      title: "Minimum Order Amount",
      type: "number",
    }),

    defineField({
      name: "maximumDiscount",
      title: "Maximum Discount",
      type: "number",
    }),

    defineField({
      name: "products",
      title: "Applicable Products",
      type: "array",

      of: [
        {
          type: "reference",
          to: [{ type: "product" }],
        },
      ],
    }),

    defineField({
      name: "categories",
      title: "Applicable Categories",
      type: "array",

      of: [
        {
          type: "reference",
          to: [{ type: "category" }],
        },
      ],
    }),

    defineField({
      name: "usageLimit",
      title: "Usage Limit",
      type: "number",
    }),

    defineField({
      name: "startsAt",
      title: "Starts At",
      type: "datetime",
    }),

    defineField({
      name: "expiresAt",
      title: "Expires At",
      type: "datetime",
    }),

    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      title: "code",
      discount: "discountValue",
      type: "discountType",
    },

    prepare({ title, discount, type }) {
      return {
        title,
        subtitle:
          type === "percentage" ? `${discount}% off` : `GH₵ ${discount} off`,
      };
    },
  },
});
