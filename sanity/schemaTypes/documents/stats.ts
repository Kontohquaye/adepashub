// sanity/schemaTypes/stat.ts

import { defineField, defineType } from "sanity";

export const stats = defineType({
  name: "stat",
  title: "Statistics",
  type: "document",

  fields: [
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
});
