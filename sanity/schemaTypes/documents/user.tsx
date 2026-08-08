import React from "react";
import { defineField, defineType } from "sanity";

export const user = defineType({
  name: "user",
  title: "Users",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: "image",
      title: "Profile Image",
      type: "url",
    }),

    defineField({
      name: "provider",
      title: "Authentication Provider",
      type: "string",
      initialValue: "google",
      readOnly: true,
    }),

    defineField({
      name: "providerId",
      title: "Provider ID",
      type: "string",
      readOnly: true,
    }),

    defineField({
      name: "role",
      title: "Role",
      type: "string",
      options: {
        list: [
          { title: "Customer", value: "customer" },
          { title: "Admin", value: "admin" },
          { title: "Staff", value: "staff" },
        ],
      },
      initialValue: "customer",
    }),

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),

    defineField({
      name: "addresses",
      title: "Addresses",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
            }),
            defineField({
              name: "street",
              title: "Street",
              type: "string",
            }),
            defineField({
              name: "city",
              title: "City",
              type: "string",
            }),
            defineField({
              name: "region",
              title: "Region",
              type: "string",
            }),
            defineField({
              name: "country",
              title: "Country",
              type: "string",
            }),
            defineField({
              name: "postalCode",
              title: "Postal Code",
              type: "string",
            }),
          ],
        },
      ],
    }),

    defineField({
      name: "createdAt",
      title: "Joined",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),

    defineField({
      name: "lastLogin",
      title: "Last Login",
      type: "datetime",
    }),
  ],

  preview: {
    select: {
      title: "name",
      subtitle: "email",
      image: "image",
    },

    prepare({ title, subtitle, image }) {
      return {
        title,
        subtitle,
        media: image
          ? () => (
              <img
                src={image}
                alt={title}
                referrerPolicy="no-referrer"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "9999px",
                  objectFit: "cover",
                  background: "#f3f4f6",
                }}
              />
            )
          : undefined,
      };
    },
  },
});
