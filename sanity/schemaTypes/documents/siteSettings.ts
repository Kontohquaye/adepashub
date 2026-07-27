// schemas/siteSettings.ts

import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",

  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      initialValue: "Adepa'sHub",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "tagline",
      title: "Footer Description",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "address",
      title: "Business Address",
      type: "string",
    }),

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),

    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.email(),
    }),

    defineField({
      name: "copyright",
      title: "Copyright Text",
      type: "string",
      initialValue: "All rights reserved.",
    }),

    defineField({
      name: "footerNote",
      title: "Footer Note",
      description: "Optional text shown below the footer.",
      type: "text",
      rows: 2,
    }),

    defineField({
      name: "facebook",
      title: "Facebook URL",
      type: "url",
    }),

    defineField({
      name: "instagram",
      title: "Instagram URL",
      type: "url",
    }),

    defineField({
      name: "twitter",
      title: "X (Twitter) URL",
      type: "url",
    }),

    defineField({
      name: "youtube",
      title: "YouTube URL",
      type: "url",
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Site Settings",
      };
    },
  },
});
