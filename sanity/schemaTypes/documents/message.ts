import { defineField, defineType } from "sanity";

export const contactMessage = defineType({
  name: "contactMessage",
  title: "Customer Messages",
  type: "document",

  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "email",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "subject",
      type: "string",
    }),

    defineField({
      name: "message",
      type: "text",
      rows: 8,
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "read",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "submittedAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  orderings: [
    {
      title: "Newest",
      name: "newest",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
});
