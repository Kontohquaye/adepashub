import { defineField, defineType } from "sanity";

export const story = defineType({
  name: "story",
  title: "Story",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Story Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "cover",
      title: "Story Cover",
      type: "image",

      options: {
        hotspot: true,
      },

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slides",
      title: "Story Slides",
      type: "array",

      of: [
        {
          type: "storySlide",
        },
      ],

      validation: (Rule) => Rule.required().min(1),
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
      name: "startsAt",
      title: "Starts At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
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
      title: "title",
      media: "cover",
      slides: "slides",
    },

    prepare({ title, media, slides }) {
      return {
        title,
        subtitle: `${slides?.length ?? 0} slides`,
        media,
      };
    },
  },
});
