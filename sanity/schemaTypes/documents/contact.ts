import { defineField, defineType } from "sanity";

export const contact = defineType({
  name: "contact",
  title: "Contact Information",
  type: "document",

  fields: [
    defineField({
      name: "address",
      type: "string",
      title: "Address",
    }),

    defineField({
      name: "phone",
      type: "string",
      title: "Phone",
    }),

    defineField({
      name: "email",
      type: "string",
      title: "Email",
    }),

    defineField({
      name: "facebook",
      type: "url",
      title: "Facebook",
    }),

    defineField({
      name: "instagram",
      type: "url",
      title: "Instagram",
    }),

    defineField({
      name: "x",
      type: "url",
      title: "X (Twitter)",
    }),

    defineField({
      name: "youtube",
      type: "url",
      title: "YouTube",
    }),
  ],
});
