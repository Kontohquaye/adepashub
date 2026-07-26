import { defineField, defineType } from "sanity";

export const heroBanner = defineType({
  name: "heroBanner",
  title: "Hero Banner",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "image",
      title: "Banner Image",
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

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
    }),

    defineField({
      name: "buttonLink",
      title: "Button Link",
      type: "string",
      description: "Example: /shop",
    }),

    defineField({
      name: "linkedProduct",
      title: "Linked Product",
      type: "reference",
      to: [{ type: "product" }],
    }),

    defineField({
      name: "linkedCategory",
      title: "Linked Category",
      type: "reference",
      to: [{ type: "category" }],
    }),

    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),

    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "image",
      active: "active",
    },

    prepare({ title, media, active }) {
      return {
        title,
        subtitle: active ? "Active Banner" : "Inactive Banner",
        media,
      };
    },
  },
});
