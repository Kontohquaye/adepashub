import { defineField, defineType } from "sanity";
// FlashSale
// TrendingProducts
// NewArrivals
// FeaturedProducts
export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",

      options: {
        source: "name",
        maxLength: 96,
      },

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),

    defineField({
      name: "images",
      title: "Product Images",
      type: "array",

      of: [
        {
          type: "image",

          options: {
            hotspot: true,
          },

          fields: [
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string",
            }),
          ],
        },
      ],

      validation: (Rule) => Rule.min(1),
    }),

    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),

    defineField({
      name: "compareAtPrice",
      title: "Original Price",
      type: "number",
      description: "Price before discount",
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "reference",

      to: [
        {
          type: "category",
        },
      ],

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "variants",
      title: "Product Variants",
      type: "array",

      of: [
        {
          type: "productVariant",
        },
      ],
    }),

    defineField({
      name: "sku",
      title: "Base SKU",
      type: "string",
    }),

    defineField({
      name: "stock",
      title: "Base Stock",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),

    defineField({
      name: "isFlashSale",
      title: "Flash Sale",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "flashSaleEndsAt",
      title: "Flash Sale Ends At",
      type: "datetime",

      hidden: ({ parent }) => !parent?.isFlashSale,
    }),

    defineField({
      name: "isTrending",
      title: "Trending Product",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "isFeatured",
      title: "Featured Product",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "status",
      title: "Product Status",
      type: "string",

      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "Active", value: "active" },
          { title: "Out of Stock", value: "out_of_stock" },
          { title: "Archived", value: "archived" },
        ],
      },

      initialValue: "active",
    }),

    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  preview: {
    select: {
      title: "name",
      price: "price",
      media: "images.0",
      status: "status",
    },

    prepare({ title, price, media, status }) {
      return {
        title,
        subtitle: `GH₵ ${price ?? 0} • ${status ?? "Unknown"}`,
        media,
      };
    },
  },
});
