import { defineField, defineType } from "sanity";

export const productVariant = defineType({
  name: "productVariant",
  title: "Product Variant",
  type: "object",

  fields: [
    defineField({
      name: "size",
      title: "Size",
      type: "string",
    }),

    defineField({
      name: "color",
      title: "Color",
      type: "string",
    }),

    defineField({
      name: "colorHex",
      title: "Color Hex",
      type: "string",
      description: "Example: #000000",
    }),

    defineField({
      name: "sku",
      title: "SKU",
      type: "string",
    }),

    defineField({
      name: "stock",
      title: "Stock",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),

    defineField({
      name: "image",
      title: "Variant Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],

  preview: {
    select: {
      size: "size",
      color: "color",
      stock: "stock",
      media: "image",
    },

    prepare({ size, color, stock, media }) {
      return {
        title: `${color || "No color"} / ${size || "No size"}`,
        subtitle: `${stock ?? 0} in stock`,
        media,
      };
    },
  },
});
