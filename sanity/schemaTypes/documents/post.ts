import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",

  fields: [
    defineField({
      name: "postType",
      title: "Post Type",
      type: "string",

      options: {
        list: [
          { title: "Update", value: "update" },
          { title: "Promotion", value: "promotion" },
          { title: "Announcement", value: "announcement" },
        ],
      },

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",

      options: {
        source: "title",
      },
    }),

    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "content",
      title: "Content",
      type: "blockContent",
    }),

    defineField({
      name: "images",
      title: "Images",
      type: "array",

      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
    }),

    defineField({
      name: "linkedProduct",
      title: "Linked Product",
      type: "reference",
      to: [{ type: "product" }],
    }),

    defineField({
      name: "linkedCoupon",
      title: "Linked Coupon",
      type: "reference",
      to: [{ type: "coupon" }],
    }),

    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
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
      title: "title",
      subtitle: "postType",
      media: "images.0",
    },
  },
});
