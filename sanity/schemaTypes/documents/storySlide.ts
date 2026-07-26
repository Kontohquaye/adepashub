import { defineField, defineType } from "sanity";

export const storySlide = defineType({
  name: "storySlide",
  title: "Story Slide",
  type: "object",

  fields: [
    defineField({
      name: "mediaType",
      title: "Media Type",
      type: "string",

      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
        layout: "radio",
      },

      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Image",
      type: "image",

      options: {
        hotspot: true,
      },

      hidden: ({ parent }) => parent?.mediaType !== "image",

      validation: (Rule) =>
        Rule.custom((image, context) => {
          const parent = context.parent as {
            mediaType?: string;
          };

          if (parent?.mediaType === "image" && !image) {
            return "An image is required";
          }

          return true;
        }),
    }),

    defineField({
      name: "video",
      title: "Video",
      type: "file",

      options: {
        accept: "video/*",
      },

      hidden: ({ parent }) => parent?.mediaType !== "video",

      validation: (Rule) =>
        Rule.custom((video, context) => {
          const parent = context.parent as {
            mediaType?: string;
          };

          if (parent?.mediaType === "video" && !video) {
            return "A video is required";
          }

          return true;
        }),
    }),

    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),

    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
      description: "Example: Shop Now",
    }),

    defineField({
      name: "buttonLink",
      title: "Button Link",
      type: "string",
      description: "Example: /shop",
    }),

    defineField({
      name: "duration",
      title: "Image Duration",
      type: "number",
      description: "How many seconds an image is displayed",

      initialValue: 5,

      hidden: ({ parent }) => parent?.mediaType !== "image",

      validation: (Rule) => Rule.min(1).max(30),
    }),
  ],

  preview: {
    select: {
      mediaType: "mediaType",
      caption: "caption",
      media: "image",
    },

    prepare({ mediaType, caption, media }) {
      return {
        title: caption || "Story Slide",
        subtitle: mediaType === "video" ? "Video" : "Image",
        media,
      };
    },
  },
});
