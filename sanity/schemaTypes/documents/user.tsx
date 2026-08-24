import React from "react";
import { defineField, defineType } from "sanity";

// export const user = defineType({
//   name: "user",
//   title: "Users",
//   type: "document",

//   fields: [
//     defineField({
//       name: "name",
//       title: "Full Name",
//       type: "string",
//       validation: (Rule) => Rule.required(),
//     }),

//     defineField({
//       name: "email",
//       title: "Email",
//       type: "string",
//       validation: (Rule) => Rule.required().email(),
//     }),

//     defineField({
//       name: "image",
//       title: "Profile Image",
//       type: "url",
//     }),

//     defineField({
//       name: "provider",
//       title: "Authentication Provider",
//       type: "string",
//       initialValue: "google",
//       readOnly: true,
//     }),

//     defineField({
//       name: "providerId",
//       title: "Provider ID",
//       type: "string",
//       readOnly: true,
//     }),

//     defineField({
//       name: "role",
//       title: "Role",
//       type: "string",
//       options: {
//         list: [
//           { title: "Customer", value: "customer" },
//           { title: "Admin", value: "admin" },
//           { title: "Staff", value: "staff" },
//         ],
//       },
//       initialValue: "customer",
//     }),

//     defineField({
//       name: "phone",
//       title: "Phone Number",
//       type: "string",
//     }),

//     defineField({
//       name: "addresses",
//       title: "Addresses",
//       type: "array",
//       of: [
//         {
//           type: "object",
//           fields: [
//             defineField({
//               name: "label",
//               title: "Label",
//               type: "string",
//             }),
//             defineField({
//               name: "street",
//               title: "Street",
//               type: "string",
//             }),
//             defineField({
//               name: "city",
//               title: "City",
//               type: "string",
//             }),
//             defineField({
//               name: "region",
//               title: "Region",
//               type: "string",
//             }),
//             defineField({
//               name: "country",
//               title: "Country",
//               type: "string",
//             }),
//             defineField({
//               name: "postalCode",
//               title: "Postal Code",
//               type: "string",
//             }),
//           ],
//         },
//       ],
//     }),

//     defineField({
//       name: "createdAt",
//       title: "Joined",
//       type: "datetime",
//       initialValue: () => new Date().toISOString(),
//       readOnly: true,
//     }),

//     defineField({
//       name: "lastLogin",
//       title: "Last Login",
//       type: "datetime",
//     }),
//   ],

//   preview: {
//     select: {
//       title: "name",
//       subtitle: "email",
//       image: "image",
//     },

//     prepare({ title, subtitle, image }) {
//       return {
//         title,
//         subtitle,
//         media: image
//           ? () => (
//               <img
//                 src={image}
//                 alt={title}
//                 referrerPolicy="no-referrer"
//                 style={{
//                   width: 40,
//                   height: 40,
//                   borderRadius: "9999px",
//                   objectFit: "cover",
//                   background: "#f3f4f6",
//                 }}
//               />
//             )
//           : undefined,
//       };
//     },
//   },
// });

// import React from "react";
// import { defineField, defineType } from "sanity";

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
      title: "Profile Image URL",
      type: "url",
    }),

    //auth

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

    // User Role

    defineField({
      name: "role",
      title: "Role",
      type: "string",
      options: {
        list: [
          {
            title: "Customer",
            value: "customer",
          },
          {
            title: "Staff",
            value: "staff",
          },
          {
            title: "Admin",
            value: "admin",
          },
        ],
        layout: "radio",
      },
      initialValue: "customer",
      validation: (Rule) => Rule.required(),
    }),

    // Contact

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),

    // Addresses

    defineField({
      name: "addresses",
      title: "Addresses",
      type: "array",
      of: [
        {
          type: "object",
          name: "address",
          title: "Address",

          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              description: "e.g. Home, Work, Office",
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

          preview: {
            select: {
              title: "label",
              subtitle: "city",
            },

            prepare({ title, subtitle }) {
              return {
                title: title || "Address",
                subtitle: subtitle || "",
              };
            },
          },
        },
      ],
    }),

    // Account Dates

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
        title: title || "Unnamed User",
        subtitle: subtitle || "No email",

        media: image
          ? React.createElement("img", {
              src: image,
              alt: title || "User",
              referrerPolicy: "no-referrer",
              style: {
                width: 40,
                height: 40,
                borderRadius: "9999px",
                objectFit: "cover",
                background: "#f3f4f6",
              },
            })
          : undefined,
      };
    },
  },
});
